# Vaave Events — Corporate Events & Workshop Booking Platform

A responsive corporate event discovery and booking platform built with **React**, **Vite**, and **React Router**.

## Live Demo
- **Deployed Site:** *(to be added after deployment)*

## Features
- **Home Page:** Hero banner, popular categories, featured events, highlights, and participant testimonials.
- **Events Listing & Filtering:** Live search and multi-criteria filtering by keyword, category, location, date, and ticket price.
- **Event Details:** Dynamic route (`/events/:id`) displaying event description, schedule timeline, speakers, and real-time seat availability.
- **Booking & Confirmation:** Client-side validated registration form with scroll-to-error focus, `crypto.randomUUID()` Booking ID generation, and `localStorage` seat tracking.
- **WhatsApp Integration:** Pre-filled click-to-chat links for general enquiries and instant booking confirmations.
- **Google Maps Integration:** Embedded venue maps and direct **Get Directions** links.
- **Contact Page:** Organizer details, office map, and enquiry form.

## Note on Demo Data
Event listings, speaker profiles, and organizer contact details (phone number, email, and office address) use placeholder/mock data stored in `src/data/events.js` and `src/data/config.js` for demonstration purposes.

- Seat availability updates and submitted booking enquiries are stored locally in the browser using `localStorage`, so each visitor sees their own browser state.

## Tech Stack
- React & Vite
- React Router DOM
- CSS3 (custom design tokens using Deep Navy, Royal Purple, White, and Light Grey)

## Running Locally
```bash
npm install
npm run dev