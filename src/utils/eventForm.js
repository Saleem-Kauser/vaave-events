import { CATEGORIES } from '../data/events';

export const EVENT_CATEGORIES = CATEGORIES.filter((category) => category !== 'All');

export const EMPTY_EVENT_FORM = {
  title: '',
  category: EVENT_CATEGORIES[0],
  isOnline: false,
  date: '',
  startTime: '',
  endTime: '',
  location: '',
  venue: '',
  venueAddress: '',
  price: 0,
  totalSeats: 50,
  description: '',
  speakers: '',
  image: '',
  organizerName: '',
  organizerPhone: '',
  organizerEmail: '',
};

// Order used to scroll to / focus the first invalid field
export const EVENT_FIELD_ORDER = [
  'title', 'category', 'date', 'startTime', 'endTime', 'location', 'venue', 'venueAddress',
  'price', 'totalSeats', 'description', 'speakers', 'image',
  'organizerName', 'organizerPhone', 'organizerEmail',
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Local date as YYYY-MM-DD (what <input type="date"> uses)
export function todayIso() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

// "14:30" -> "02:30 PM"
export function to12Hour(time24) {
  const [hours, minutes] = time24.split(':').map(Number);
  const suffix = hours >= 12 ? 'PM' : 'AM';
  const hours12 = hours % 12 || 12;
  return `${String(hours12).padStart(2, '0')}:${String(minutes).padStart(2, '0')} ${suffix}`;
}

// "Name, Role" per line -> [{ name, role }]
export function parseSpeakers(text) {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [name, ...rest] = line.split(',');
      return { name: name.trim(), role: rest.join(',').trim() || 'Speaker' };
    });
}

export function normalizePhone(phone) {
  const digits = phone.replace(/\D/g, '');
  return digits.length === 10 ? `91${digits}` : digits;
}

function isHttpUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:';
  } catch {
    return false;
  }
}

// Returns an object of { fieldName: 'message' }. Empty object means valid.
// The same rules should be repeated on the server once a backend exists.
export function validateEventForm(form, today = todayIso()) {
  const errors = {};
  const title = form.title.trim();
  const description = form.description.trim();

  if (title.length < 5 || title.length > 100) {
    errors.title = 'Title must be between 5 and 100 characters.';
  }
  if (!EVENT_CATEGORIES.includes(form.category)) {
    errors.category = 'Please choose a category.';
  }

  if (!form.date) {
    errors.date = 'Please choose a date.';
  } else if (form.date < today) {
    errors.date = 'The event date cannot be in the past.';
  }

  if (!form.startTime) errors.startTime = 'Please choose a start time.';
  if (!form.endTime) {
    errors.endTime = 'Please choose an end time.';
  } else if (form.startTime && form.endTime <= form.startTime) {
    errors.endTime = 'End time must be after the start time.';
  }

  if (!form.isOnline) {
    if (form.location.trim().length < 2) errors.location = 'Please enter the city.';
    if (form.venue.trim().length < 3) errors.venue = 'Please enter the venue name.';
    if (form.venueAddress.trim().length < 5) errors.venueAddress = 'Please enter the venue address.';
  }

  const price = Number(form.price);
  if (form.price === '' || !Number.isFinite(price) || price < 0 || price > 1000000) {
    errors.price = 'Enter a ticket price of 0 (free) or more.';
  }

  const seats = Number(form.totalSeats);
  if (!Number.isInteger(seats) || seats < 1 || seats > 5000) {
    errors.totalSeats = 'Seats must be a whole number between 1 and 5000.';
  }

  if (description.length < 30 || description.length > 600) {
    errors.description = 'Description must be between 30 and 600 characters.';
  }

  const speakers = parseSpeakers(form.speakers);
  if (speakers.length > 6) {
    errors.speakers = 'Add at most 6 speakers.';
  } else if (speakers.some((s) => s.name.length > 60 || s.role.length > 80)) {
    errors.speakers = 'Speaker names (60) or roles (80) are too long.';
  }

  if (form.image.trim() && !isHttpUrl(form.image.trim())) {
    errors.image = 'Enter a valid image link starting with https://';
  }

  if (form.organizerName.trim().length < 2) {
    errors.organizerName = 'Please enter the organizer or company name.';
  }
  if (!/^\d{10}$/.test(form.organizerPhone.replace(/[\s-]/g, ''))) {
    errors.organizerPhone = 'Enter a valid 10-digit mobile number.';
  }
  if (!EMAIL_PATTERN.test(form.organizerEmail.trim())) {
    errors.organizerEmail = 'Enter a valid email address.';
  }

  return errors;
}

const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40);

// Turns validated form values into the same event shape as src/data/events.js
export function buildEventFromForm(form, fallbackImage) {
  const title = form.title.trim();
  const phoneDigits = form.organizerPhone.replace(/\D/g, '');
  const totalSeats = Number(form.totalSeats);
  const venue = form.isOnline
    ? 'Live Virtual Session (joining link shared by the organizer)'
    : form.venue.trim();
  const venueAddress = form.isOnline ? 'Online Event' : form.venueAddress.trim();

  return {
    id: `${slugify(title) || 'event'}-${crypto.randomUUID().slice(0, 6)}`,
    title,
    category: form.category,
    date: form.date,
    time: `${to12Hour(form.startTime)} – ${to12Hour(form.endTime)}`,
    location: form.isOnline ? 'Online' : form.location.trim(),
    venue,
    venueAddress,
    price: Number(form.price),
    totalSeats,
    availableSeats: totalSeats,
    featured: false,
    image: form.image.trim() || fallbackImage,
    description: form.description.trim(),
    speakers: parseSpeakers(form.speakers),
    schedule: [],
    mapEmbedUrl: `https://www.google.com/maps?q=${encodeURIComponent(`${venue} ${venueAddress}`)}&output=embed`,
    organizer: {
      name: form.organizerName.trim(),
      whatsappNumber: normalizePhone(form.organizerPhone),
      displayPhone: `+91 ${phoneDigits.slice(0, 5)} ${phoneDigits.slice(5)}`,
      email: form.organizerEmail.trim(),
    },
    // Backend-ready fields: a server would set these
    source: 'user',
    status: 'pending', // pending -> approved (set by an admin once a backend exists)
    createdAt: new Date().toISOString(),
  };
}