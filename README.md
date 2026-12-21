# Vaave Events — Corporate Events & Workshop Booking Platform

A responsive corporate event discovery and booking platform built with **React**, **Vite**, and **React Router**.

## Live Demo
- **Deployed Site:** https://vaave-events.vercel.app/
- **GitHub Repository:** https://github.com/Saleem-Kauser/vaave-events.git

## Features
- **Home Page:** Hero banner, popular categories, featured events, highlights, and participant testimonials.
- **Events Listing & Filtering:** Live search and multi-criteria filtering by keyword, category, location, date, and ticket price, with sorting (date / price), removable filter chips, and filters stored in the URL so filtered views can be shared.
- **Event Details:** Dynamic route (`/events/:id`) displaying event description, schedule timeline, speakers, venue map, and seat availability.
- **Booking & Confirmation:** Client-side validated registration form with scroll-to-error focus and `crypto.randomUUID()` enquiry ID generation. On submit, WhatsApp opens automatically with the participant and event details pre-filled, and a confirmation screen with a fallback WhatsApp button is shown.
- **WhatsApp Integration:** Pre-filled click-to-chat links for general enquiries and booking enquiries, routed to each event's own organizer, plus a floating WhatsApp button on every page.
- **Google Maps Integration:** Embedded venue maps and direct **Get Directions** links. Online events show session access details instead of a map.
- **Host an Event:** Anyone can submit an event through a validated form (`/host-event`). The event is saved in the browser with a "Pending review" label (booking stays closed until approved) and the details are sent to the organizer team on WhatsApp for approval.
- **Contact Page:** Organizer details, office map, and an enquiry form that continues on WhatsApp.
- **Event Status & Extras:** Seats-left and sold-out badges, completed-event labels (booking closes automatically), live countdown timers, Add to Google Calendar / `.ics` download, native Share button, and a back-to-top button.
- **Responsive & Accessible:** Mobile-first layout, scroll-triggered fade-in animations, scroll-to-top on navigation, 404 page, image fallbacks, keyboard focus styles, and reduced-motion support.

## Note on Demo Data
Event listings, speaker profiles, and organizer contact details (phone number, email, and office address) use placeholder/mock data stored in `src/data/events.js` and `src/data/config.js` for demonstration purposes.

- This is a frontend-only project with no backend or database. Booking and contact enquiries are delivered to the organizer through WhatsApp.
- Seat availability updates are stored locally in the browser using `localStorage`, so each visitor sees their own browser state. Participant details are not stored.

## Adding a Backend Later
All event data goes through one file, `src/services/eventsService.js` (used by the pages via `src/hooks/useEvents.js`). Today it reads the seed events plus events submitted in the browser (`localStorage`). To connect a real backend, replace the bodies of its four functions, for example with `fetch('/api/events')`:

| Function | Suggested endpoint |
|---|---|
| `getEvents()` | `GET /api/events` (approved events only) |
| `getEventById(id)` | `GET /api/events/:id` |
| `createEvent(form)` | `POST /api/events` (server validates, generates `id`, sets `status: 'pending'`) |
| `deleteEvent(id)` | `DELETE /api/events/:id` |

The validation rules in `src/utils/eventForm.js` should be repeated on the server. Event objects already carry `status` (`pending` / `approved`), `source` and `createdAt`, so they map directly onto a database table.

## Tech Stack
- React & Vite
- React Router DOM
- CSS3 (custom design tokens using Deep Navy, Royal Purple, White, and Light Grey)
- Deployed on Vercel

## Running Locally
```bash
npm install
npm run dev
```

## Build & Lint
```bash
npm run build
npm run lint
```