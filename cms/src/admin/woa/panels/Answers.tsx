import { Box, Flex, Typography, LinkButton } from '@strapi/design-system';
import { Mail } from '@strapi/icons';

// Side panel of a form submission: the answers as a readable list and a button to reply by email
const human = (k: string) => k.replace(/[_-]+/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2').replace(/^\w/, c => c.toUpperCase());
const show = (v: unknown): string => (Array.isArray(v) ? v.map(show).join(', ') : v && typeof v === 'object' ? ((v as any).url || (v as any).name || JSON.stringify(v)) : v === true ? 'Yes' : v === false ? 'No' : String(v ?? ''));

function AnswerList({ doc }: { doc: any }) {
  const data = doc?.data && typeof doc.data === 'object' ? Object.entries(doc.data).filter(([k, v]) => !k.startsWith('_') && show(v).trim()) : [];
  const subject = encodeURIComponent(`Your message to the World Olympians Association${doc?.form?.title ? ` (${doc.form.title})` : ''}`);
  return (
    <Flex direction="column" alignItems="stretch" gap={3} width="100%">
      {data.length ? data.map(([k, v]) => (
        <Box key={k}>
          <Typography variant="pi" textColor="neutral600" tag="p">{human(k)}</Typography>
          <Typography variant="omega" tag="p" style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{show(v)}</Typography>
        </Box>
      )) : <Typography variant="pi" textColor="neutral600">No answers in this submission.</Typography>}
      {doc?.email && <LinkButton href={`mailto:${doc.email}?subject=${subject}`} variant="secondary" startIcon={<Mail />} fullWidth>Reply by email</LinkButton>}
      <Typography variant="pi" textColor="neutral600">After replying, set Status to answered and Save.</Typography>
    </Flex>
  );
}

const AnswersPanel = ({ model, document }: { model: string; document?: any }) => {
  if (model !== 'api::form-submission.form-submission' || !document?.documentId) return null;
  return { title: 'Answers', content: <AnswerList doc={document} /> };
};
export default AnswersPanel;
