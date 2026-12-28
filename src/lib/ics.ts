import { SITE, WEDDING } from '@/config/site';

function icsUTC(d: Date): string {
  return (
    d.getUTCFullYear().toFixed(0).padStart(4, '0') +
    String(d.getUTCMonth() + 1).padStart(2, '0') +
    String(d.getUTCDate()).padStart(2, '0') +
    'T' +
    String(d.getUTCHours()).padStart(2, '0') +
    String(d.getUTCMinutes()).padStart(2, '0') +
    '00Z'
  );
}

export function downloadIcs(opts: {
  title: string;
  description?: string;
  location?: string;
  start: string;
  end: string;
  uid: string;
}) {
  const start = new Date(opts.start);
  const end = new Date(opts.end);
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    `PRODID:-//${WEDDING.couple.names}//Wedding//EN`,
    'BEGIN:VEVENT',
    `UID:${opts.uid}@${SITE.slug}.wedding`,
    `DTSTAMP:${icsUTC(new Date())}`,
    `DTSTART:${icsUTC(start)}`,
    `DTEND:${icsUTC(end)}`,
    `SUMMARY:${opts.title}`,
    opts.description ? `DESCRIPTION:${opts.description}` : '',
    opts.location ? `LOCATION:${opts.location}` : '',
    'END:VEVENT',
    'END:VCALENDAR',
  ].filter(Boolean);

  const blob = new Blob([lines.join('\r\n')], {
    type: 'text/calendar;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${opts.uid}.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
