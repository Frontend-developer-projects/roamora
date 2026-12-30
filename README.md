# Roamora — Travel Website

A responsive React + Vite travel agency website for the Roamora demo brand.

## Stack
- React + Vite
- Tailwind CSS v4 (Vite plugin) plus a small custom design stylesheet
- React Router
- Framer Motion
- React Hook Form + Zod
- Lucide React icons
- Vercel Functions + Resend for enquiry email delivery
- Static JSON/JavaScript trip content (no database initially)

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Email enquiries

The enquiry form posts to `/api/enquiry`. To send real emails after deploying to Vercel, add these Environment Variables in Project Settings → Environment Variables:

- `RESEND_API_KEY` — API key from Resend
- `ENQUIRY_TO_EMAIL` — inbox that should receive trip enquiries
- `ENQUIRY_FROM_EMAIL` — sender address using a domain verified with Resend, e.g. `Roamora <enquiries@yourdomain.com>`

Without these settings, the form validates normally but the API returns a clear configuration message. No enquiry is silently stored because this initial version has no database. Configure the email provider before accepting live enquiries.

Optional:
- `VITE_WHATSAPP_NUMBER` — WhatsApp number with country code, digits only, e.g. `919876543210`

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. In Vercel, choose Add New → Project and import the repository.
3. Keep the detected Vite settings: build command `npm run build`, output directory `dist`.
4. Add the Resend environment variables above.
5. Deploy.

`vercel.json` includes SPA routing so React Router deep links resolve correctly.

## Update trips and rebrand

- Brand name, tagline, contact information and palette: `src/config/brand.js`
- Trip packages and itineraries: `src/data/trips.js`
- Blog demo content: `src/data/trips.js` (`blogs` export)
- Styling and responsive breakpoints: `src/styles.css`

Trip cards and detail pages are generated from the shared trip data. Add a new trip object to `trips` to make it appear in the package listing and its own `/trips/:slug` page.

## Current limitations / launch checklist

- This is a no-database launch: package edits require updating the project data and redeploying.
- Enquiries are delivered by email when Resend is configured; they are not retained in an admin dashboard or enquiry history.
- Prices, departure dates, reviews and testimonial are demo content. Verify and replace them before launch.
- Replace the demo email, phone, WhatsApp number and location in `src/config/brand.js`.
- Replace the placeholder privacy policy and terms with client-approved legal content.
- Destination photography uses remote Unsplash image URLs; replace with licensed client-approved images for production.
- No payment gateway is included, as requested.
