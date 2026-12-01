'use strict';
// Public endpoint for the site forms: POST /api/woa/forms/:key (form-encoded or JSON).
// Stores the answers in Form submissions; a newsletter consent adds the person to Subscribers.
const FORM = 'api::form.form';
const SUBMISSION = 'api::form-submission.form-submission';
const SUBSCRIBER = 'api::subscriber.subscriber';
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// photo uploads (best-practice submissions): JPEG or PNG, up to 5 MB each, at most 4
const PHOTO_TYPES = ['image/jpeg', 'image/png'];
const PHOTO_MAX = 5 * 1024 * 1024;
const PHOTO_COUNT = 4;

const hits = new Map();
function limited(ip) {
  const now = Date.now(); const h = hits.get(ip) || { n: 0, t: now };
  if (now - h.t > 600000) { h.n = 0; h.t = now; }
  h.n++; hits.set(ip, h);
  if (hits.size > 5000) hits.clear();
  return h.n > 10;
}

const controllers = ({ strapi }, notify) => ({
  async submit(ctx) {
    const body = ctx.request.body || {};
    // the hidden field "_hp" is filled only by bots
    if (body._hp) { ctx.body = { ok: true }; return; }
    if (limited(ctx.ip)) { ctx.status = 429; ctx.body = { ok: false, error: 'Too many submissions, try again later' }; return; }
    const key = String(ctx.params.key || '').slice(0, 120);
    const lang = ['en', 'fr', 'es'].includes(body._lang) ? body._lang : 'en';
    const forms = await strapi.db.query(FORM).findMany({ where: { key }, limit: 10 });
    const form = forms.find(f => f.locale === lang) || forms.find(f => f.locale === 'en') || forms[0];
    if (!form || form.active === false) { ctx.status = 404; ctx.body = { ok: false, error: 'This form is closed' }; return; }
    const data = {};
    for (const [k, v] of Object.entries(body).slice(0, 60)) {
      if (k.startsWith('_')) continue;
      data[k.slice(0, 80)] = Array.isArray(v) ? v.map(x => String(x).slice(0, 2000)) : String(v).slice(0, 5000);
    }
    // the same check as in the browser: fields the form marks as required must not be empty, and an empty form is not stored
    const filled = v => (Array.isArray(v) ? v.some(x => String(x).trim()) : String(v ?? '').trim() !== '');
    const files = Object.entries(ctx.request.files || {}).flatMap(([k, f]) => (Array.isArray(f) ? f : [f]).map(x => [k, x])).filter(([, f]) => f && f.size > 0);
    const required = String(body._required || '').split(',').map(x => x.trim()).filter(Boolean).slice(0, 60);
    const missing = required.filter(k => !filled(data[k]) && !files.some(([fk]) => fk === k));
    if (missing.length) { ctx.status = 400; ctx.body = { ok: false, error: 'Required fields missing', fields: missing }; return; }
    if (!Object.values(data).some(filled) && !files.length) { ctx.status = 400; ctx.body = { ok: false, error: 'The form is empty' }; return; }
    for (const [k, v] of Object.entries(data)) if (/mail/i.test(k) && filled(v) && !EMAIL.test(String(v).trim())) { ctx.status = 400; ctx.body = { ok: false, error: 'Check the email address', fields: [k] }; return; }
    if (files.length > PHOTO_COUNT) { ctx.status = 400; ctx.body = { ok: false, error: `At most ${PHOTO_COUNT} photos` }; return; }
    for (const [k, f] of files) {
      if (!PHOTO_TYPES.includes(f.mimetype || f.type)) { ctx.status = 400; ctx.body = { ok: false, error: 'Photos must be JPEG or PNG', fields: [k] }; return; }
      if (f.size > PHOTO_MAX) { ctx.status = 400; ctx.body = { ok: false, error: 'Each photo must be 5 MB or less', fields: [k] }; return; }
    }
    // photos go to the Media Library; the submission keeps their addresses under the field name
    if (files.length) {
      const up = strapi.plugin('upload').service('upload');
      for (const [k, f] of files) {
        const [saved] = await up.upload({ data: { fileInfo: { alternativeText: `${key} ${k}`, caption: key } }, files: f });
        if (saved) data[k.slice(0, 80)] = saved.url;
      }
    }
    const values = Object.entries(data);
    const email = (values.find(([k, v]) => /mail/i.test(k) && EMAIL.test(String(v))) || values.find(([, v]) => EMAIL.test(String(v))) || [])[1] || null;
    const name = values.filter(([k]) => /name|nom|nombre/i.test(k) && !/user|company|organi/i.test(k)).map(([, v]) => v).join(' ').trim().slice(0, 200) || null;
    const sub = await strapi.documents(SUBMISSION).create({ data: { form: form.documentId, form_key: key, name, email, page: String(body._page || form.page || '').slice(0, 300), lang, data, reply_status: 'new' } });
    if (form.newsletter_optin && email && values.some(([k, v]) => /newsletter|subscribe|consent|optin/i.test(k) && v && !/^(no|false|0)$/i.test(String(v)))) {
      const found = await strapi.db.query(SUBSCRIBER).findOne({ where: { email: email.toLowerCase() } });
      if (!found) await strapi.documents(SUBSCRIBER).create({ data: { email: email.toLowerCase(), name, lang, subscription: 'subscribed', source: form.page, consent_at: new Date().toISOString() } });
      else if (found.subscription !== 'subscribed') await strapi.db.query(SUBSCRIBER).update({ where: { id: found.id }, data: { subscription: 'subscribed', consent_at: new Date() } });
    }
    await notify(strapi, `New form submission: ${form.title}${name ? ` from ${name}` : ''}`, 'info', `/content-manager/collection-types/${SUBMISSION}/${sub.documentId}`);
    ctx.body = { ok: true, message: form.success_message || '' };
  },
});

module.exports = { controllers };
