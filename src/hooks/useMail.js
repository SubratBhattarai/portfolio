import { createContext, useContext } from 'react';
import { EMAIL } from '../data/portfolio';

export const MailContext = createContext({ openMail: () => {} });

export function useMail() {
  return useContext(MailContext);
}

export function buildMailLinks({ subject = '', body = '' } = {}) {
  const to = encodeURIComponent(EMAIL);
  const su = encodeURIComponent(subject);
  const bo = encodeURIComponent(body);
  return [
    {
      id: 'outlook-work',
      label: 'Outlook',
      hint: 'Work or school account',
      href: `https://outlook.office.com/mail/deeplink/compose?to=${to}&subject=${su}&body=${bo}`,
    },
    {
      id: 'outlook-personal',
      label: 'Outlook.com',
      hint: 'Personal Outlook, Hotmail or Live',
      href: `https://outlook.live.com/mail/0/deeplink/compose?to=${to}&subject=${su}&body=${bo}`,
    },
    {
      id: 'gmail',
      label: 'Gmail',
      hint: 'Opens Gmail in the browser',
      href: `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${su}&body=${bo}`,
    },
    {
      id: 'mail-app',
      label: 'Mail app',
      hint: 'Your default app, such as Outlook desktop or Apple Mail',
      href: `mailto:${EMAIL}?subject=${su}&body=${bo}`,
    },
  ];
}
