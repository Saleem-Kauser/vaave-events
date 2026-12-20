import { safeParse } from './storage';

// Seats left for an event, after subtracting bookings made in this browser.
export function getAvailableSeats(event) {
  const bookedMap = safeParse('vaave_booked_seats', {});
  return Math.max(event.availableSeats - (bookedMap[event.id] || 0), 0);
}