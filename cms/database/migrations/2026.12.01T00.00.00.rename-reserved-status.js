'use strict';
// Strapi 5 reserves the attribute name "status" (the draft/published query parameter): the admin dropped these fields
// from its responses, so editors saw an empty Status. The columns are renamed before Strapi syncs the schema, keeping the values.
//   form_submissions.status -> reply_status      subscribers.status -> subscription
const RENAMES = [['form_submissions', 'status', 'reply_status'], ['subscribers', 'status', 'subscription']];
module.exports = {
  async up(knex) {
    for (const [table, from, to] of RENAMES) {
      if (!(await knex.schema.hasTable(table))) continue;
      if (!(await knex.schema.hasColumn(table, from)) || (await knex.schema.hasColumn(table, to))) continue;
      await knex.schema.alterTable(table, (t) => t.renameColumn(from, to));
    }
  },
};
