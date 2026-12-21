// ─────────────────────────────────────────────────────────────────────────────
// Events data layer. Every page gets its events through this file (via the hooks
// in src/hooks/useEvents.js), so this is the ONLY file to change when a backend
// is added.
//
// Today:  seed events from src/data/events.js + events submitted in this browser
//         (stored in localStorage).
// Later:  replace each function body with a request, for example:
//
//   getEvents()      -> fetch('/api/events').then((r) => r.json())      // approved events only
//   getEventById(id) -> fetch(`/api/events/${id}`).then((r) => r.json())
//   createEvent(f)   -> fetch('/api/events', { method: 'POST', body: JSON.stringify(f) })
//   deleteEvent(id)  -> fetch(`/api/events/${id}`, { method: 'DELETE' })
//
// The server should repeat the validation in src/utils/eventForm.js, generate the
// id, and set `status: 'pending'` until an admin approves the event.
// ─────────────────────────────────────────────────────────────────────────────
import { EVENTS as SEED_EVENTS } from '../data/events';
import { buildEventFromForm } from '../utils/eventForm';
import { FALLBACK_IMAGE } from '../utils/images';
import { safeParse } from '../utils/storage';

const USER_EVENTS_KEY = 'vaave_user_events';
const MAPS_PREFIX = 'https://www.google.com/maps';

// Drop anything malformed (for example hand-edited storage) and fill safe defaults,
// so a bad record can never crash a page.
function normalizeStoredEvent(item) {
  if (!item || typeof item !== 'object') return null;
  const requiredText = ['id', 'title', 'category', 'date', 'time', 'location', 'venue', 'venueAddress', 'description'];
  if (requiredText.some((key) => typeof item[key] !== 'string' || !item[key])) return null;
  if (!Number.isFinite(item.price) || !Number.isFinite(item.totalSeats)) return null;

  return {
    ...item,
    availableSeats: Number.isFinite(item.availableSeats) ? item.availableSeats : item.totalSeats,
    featured: false,
    image: typeof item.image === 'string' && item.image ? item.image : FALLBACK_IMAGE,
    speakers: Array.isArray(item.speakers) ? item.speakers : [],
    schedule: Array.isArray(item.schedule) ? item.schedule : [],
    mapEmbedUrl:
      typeof item.mapEmbedUrl === 'string' && item.mapEmbedUrl.startsWith(MAPS_PREFIX)
        ? item.mapEmbedUrl
        : `${MAPS_PREFIX}?q=${encodeURIComponent(item.venueAddress)}&output=embed`,
    organizer: item.organizer && typeof item.organizer === 'object' ? item.organizer : null,
    source: 'user',
    status: item.status === 'approved' ? 'approved' : 'pending',
  };
}

function readUserEvents() {
  const stored = safeParse(USER_EVENTS_KEY, []);
  if (!Array.isArray(stored)) return [];
  return stored.map(normalizeStoredEvent).filter(Boolean);
}

function writeUserEvents(events) {
  try {
    localStorage.setItem(USER_EVENTS_KEY, JSON.stringify(events));
  } catch {
    throw new Error('Could not save the event. Your browser storage may be full or blocked.');
  }
}

export async function getEvents() {
  return [...SEED_EVENTS, ...readUserEvents()];
}

export async function getEventById(id) {
  const events = await getEvents();
  return events.find((event) => event.id === id) || null;
}

export async function createEvent(formValues) {
  const fallbackImage =
    SEED_EVENTS.find((event) => event.category === formValues.category)?.image || FALLBACK_IMAGE;
  const newEvent = buildEventFromForm(formValues, fallbackImage);
  writeUserEvents([...readUserEvents(), newEvent]);
  return newEvent;
}

export async function deleteEvent(id) {
  writeUserEvents(readUserEvents().filter((event) => event.id !== id));
}