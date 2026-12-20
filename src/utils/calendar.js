import { getEventRange } from './eventTime';

// 2026-12-28T04:00:00.000Z -> 20261228T040000Z
const formatUtc = (date) =>
  date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

function getLocation(event) {
  return event.location === 'Online'
    ? 'Online (Zoom)'
    : `${event.venue}, ${event.venueAddress}`;
}

function getDetails(event) {
  const organizer = event.organizer ? ` Organizer: ${event.organizer.name}.` : '';
  return `${event.description}${organizer}`;
}

export function googleCalendarUrl(event) {
  const { start, end } = getEventRange(event);
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: event.title,
    dates: `${formatUtc(start)}/${formatUtc(end)}`,
    details: getDetails(event),
    location: getLocation(event),
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

const escapeIcs = (text) =>
  String(text).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');

export function downloadIcs(event) {
  const { start, end } = getEventRange(event);
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Vaave Events//EN',
    'BEGIN:VEVENT',
    `UID:${event.id}@vaave-events`,
    `DTSTAMP:${formatUtc(new Date())}`,
    `DTSTART:${formatUtc(start)}`,
    `DTEND:${formatUtc(end)}`,
    `SUMMARY:${escapeIcs(event.title)}`,
    `DESCRIPTION:${escapeIcs(getDetails(event))}`,
    `LOCATION:${escapeIcs(getLocation(event))}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${event.id}.ics`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}