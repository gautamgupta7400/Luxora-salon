# LUXORA — Unisex Salon & Studio (Frontend Demo)

A premium, responsive React website concept for a unisex salon. It uses hardcoded JavaScript data and frontend-only interactions.

## Requirements
- Node.js 18 or newer
- npm

## Run locally
1. Extract `luxora-salon.zip`.
2. Open the extracted `luxora-salon` folder in VS Code.
3. Open the VS Code terminal in that folder.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local URL shown by Vite, usually `http://localhost:5173`.

## Production build
```bash
npm run build
npm run preview
```

## Included
- Cinematic video hero with poster image fallback
- Responsive navigation
- Animated entrance and scroll-reveal effects (Framer Motion)
- Service filters using hardcoded data
- Before/after comparison slider
- Stylist profiles
- Gallery, offer, testimonial and contact sections
- Frontend-only appointment request modal

## Important notes
- This is a frontend-only demo. Appointment requests are not saved or sent anywhere.
- Images and the hero video are loaded from remote Unsplash and Pexels URLs, so internet access is required for those media assets.
- Replace the demo phone number, address, prices, staff names and service details with the salon's real information.
- The video is muted and set to loop/autoplay. Some browsers may show the poster until the video loads.
- For a real production site, use licensed salon photography/video and add a backend before accepting live bookings.

## Demo login credentials
Open **Login** from the top navigation. Use the one-click autofill buttons, or enter:

- Customer: `guest@luxora.com` / `LuxoraGuest123`
- Admin: `admin@luxora.com` / `LuxoraAdmin123`

The login, signup and dashboard are frontend demonstrations only. There is no backend authentication, password storage, or real customer data.
\n\n## Lookbook update\n- The gallery now reveals each editorial image one after another as the user scrolls to it, with a subtle 3D page-turn entrance.\n- The third lookbook image URL was replaced and a fallback image is configured if any gallery image fails to load.\n

## Final login design update
- Reworked sign-in/create-account into a premium editorial split layout.
- Increased heading, labels, inputs, tabs, demo-access buttons and spacing for better readability.
- Preserved customer/admin one-click demo autofill credentials and original login behavior.
- Responsive layout stacks the visual panel above the form on mobile.
