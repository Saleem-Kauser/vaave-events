// All demo events are scheduled in Indian Standard Time (UTC+5:30).
import { getAvailableSeats } from './seats';

const IST_OFFSET_MINUTES = 330;
const LOW_SEATS_THRESHOLD = 20;

function parseClock(text = '') {
  const match = text.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return null;
  let hours = Number(match[1]) % 12;
  if (match[3].toUpperCase() === 'PM') hours += 12;
  return { hours, minutes: Number(match[2]) };
}

// Turns event.date ("2026-12-28") + event.time ("09:30 AM – 04:30 PM") into real Date objects.
export function getEventRange(event) {
  const [startText, endText] = event.time.split(/\s*[–-]\s*/);
  const start = parseClock(startText) || { hours: 9, minutes: 0 };
  const end = parseClock(endText) || { hours: start.hours + 1, minutes: start.minutes };
  const [year, month, day] = event.date.split('-').map(Number);

  const toDate = ({ hours, minutes }) =>
    new Date(Date.UTC(year, month - 1, day, hours, minutes) - IST_OFFSET_MINUTES * 60000);

  return { start: toDate(start), end: toDate(end) };
}

export function isPastEvent(event, now = new Date()) {
  return getEventRange(event).end < now;
}

// Returns { type, label } for the badge to show, or null when nothing special applies.
export function getEventStatus(event, availableSeats, now = new Date()) {
  if (event.status === 'pending') return { type: 'pending', label: 'Pending review' };
  if (isPastEvent(event, now)) return { type: 'past', label: 'Completed' };
  if (availableSeats <= 0) return { type: 'soldout', label: 'Sold Out' };
  if (availableSeats <= LOW_SEATS_THRESHOLD) {
    return {
      type: 'low',
      label: `Only ${availableSeats} ${availableSeats === 1 ? 'seat' : 'seats'} left`,
    };
  }
  return null;
}

// The soonest event that hasn't finished yet, plus how many other upcoming events
// start at exactly the same moment. Ties are broken by: featured first, then more seats left.
export function getNextEventInfo(events, now = new Date()) {
  const upcoming = events
    .filter((event) => event.status !== 'pending' && !isPastEvent(event, now))
    .sort((a, b) => {
      const byStart = getEventRange(a).start - getEventRange(b).start;
      if (byStart !== 0) return byStart;
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return getAvailableSeats(b) - getAvailableSeats(a);
    });

  const event = upcoming[0] || null;
  if (!event) return { event: null, sameTimeCount: 0 };

  const startTime = getEventRange(event).start.getTime();
  const sameTimeCount = upcoming.filter(
    (other) => other !== event && getEventRange(other).start.getTime() === startTime
  ).length;

  return { event, sameTimeCount };
}