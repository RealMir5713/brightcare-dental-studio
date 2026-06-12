# BrightCare Dental Studio

A polished, responsive five-page website for a fictional dental clinic, designed as a professional Fiverr portfolio piece with a strong focus on trust and appointment conversion.

## Features

- Home, Services, Doctors, Appointment, and Contact routes
- Responsive layouts, sticky navigation, and mobile action bar
- Reusable service, doctor, testimonial, FAQ, hours, CTA, and form components
- Interactive appointment form with success feedback
- Route-specific metadata and accessible focus states
- Clean navy, light blue, soft gray, and mint design system

## Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. For a production check, run `npm run build`.

## Customization

Clinic content lives in `lib/data.ts`. Contact details and hours are in the shared footer and clinic-hours components. The appointment form is a front-end demo; connect its submit handler to a booking service, CRM, or API route for production use.

All clinic names, clinicians, reviews, addresses, and contact information are fictional placeholders.
