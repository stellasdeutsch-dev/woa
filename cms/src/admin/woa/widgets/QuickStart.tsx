import * as React from 'react';
import { Widget } from '@strapi/strapi/admin';
import { Box, Flex, Typography } from '@strapi/design-system';
import { Plus, Pencil, List, Mail, Upload, Feather } from '@strapi/icons';
import { Link as RouterLink } from 'react-router-dom';
import { useWoa } from '../api';
import { Count, Muted } from '../ui';

// "Quick start": the editor's everyday tasks, each one click away, with a one-line how-to
const CM = '/content-manager/collection-types';
const EN = 'plugins[i18n][locale]=en';
type Task = { icon: React.ComponentType<any>; title: string; hint: string; to: string; count?: number };

export default function QuickStart() {
  const { data, error } = useWoa<{ newSubmissions: number; awaitingReview: number }>('/start');
  const fresh = data?.newSubmissions ?? 0;
  const tasks: Task[] = [
    { icon: Plus, title: 'Add a news story', hint: 'Write the title, date, picture and text. The site address is made for you.', to: `${CM}/api::news-item.news-item/create?${EN}` },
    { icon: Pencil, title: 'Change text on a page', hint: 'Find the page by its title, edit the text, then press Publish.', to: `${CM}/api::page.page?page=1&${EN}` },
    { icon: List, title: 'Change the menu', hint: 'Edit the text or link of a menu item. Its place number sets the order.', to: `${CM}/api::nav-item.nav-item?page=1&${EN}` },
    { icon: Mail, title: 'Read form answers', hint: 'Messages sent through the forms on the site. Set the status to answered when done.', count: fresh,
      to: fresh ? `${CM}/api::form-submission.form-submission?page=1&filters[$and][0][reply_status][$eq]=new` : `${CM}/api::form-submission.form-submission?page=1` },
    { icon: Upload, title: 'Upload a document', hint: 'Add a PDF to the library, or replace a file on every page at once.', to: `${CM}/api::document.document/create` },
    { icon: Feather, title: 'Change a button or label', hint: 'Short texts like Search, Read More or Close, in all three languages.', to: `${CM}/api::ui-string.ui-string?page=1&${EN}` },
  ];
  if (error) return <Widget.Error />;
  return (
    <Box>
      <style>{`
        .woa-tasks { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 12px; }
        .woa-task { display: flex; gap: 12px; align-items: flex-start; padding: 14px; border-radius: 6px; border: 1px solid rgba(128,128,140,.25); color: inherit; text-decoration: none; transition: background-color .15s, border-color .15s; }
        .woa-task:hover { background: rgba(128,128,140,.10); border-color: rgba(128,128,140,.5); }
        .woa-task:focus-visible { outline: 2px solid #b6a67f; outline-offset: 2px; }
        .woa-task-icon { flex: none; display: grid; place-items: center; width: 36px; height: 36px; border-radius: 6px; background: rgba(140,124,85,.14); color: #6f6141; }
        @media (prefers-reduced-motion: reduce) { .woa-task { transition: none; } }
      `}</style>
      <div className="woa-tasks">
        {tasks.map(t => (
          <RouterLink key={t.title} to={t.to} className="woa-task">
            <span className="woa-task-icon" aria-hidden><t.icon width={18} height={18} fill="currentColor" /></span>
            <Box>
              <Flex gap={2} alignItems="center">
                <Typography fontWeight="semiBold" textColor="neutral800">{t.title}</Typography>
                {!!t.count && <Count n={`${t.count} new`} tone="warning" />}
              </Flex>
              <Muted block>{t.hint}</Muted>
            </Box>
          </RouterLink>
        ))}
      </div>
      <Box paddingTop={3}>
        <Muted block>Save keeps a draft: the website changes only when you press Publish. Every edit can be undone in the History panel on the right of the form.</Muted>
      </Box>
    </Box>
  );
}
