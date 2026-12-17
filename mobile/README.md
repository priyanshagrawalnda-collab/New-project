# GO GLOBAL mobile app

Premium iOS and Android app built with Expo Router and React Native. The visual system follows the current GO GLOBAL website: navy, gold, ivory/white surfaces, Manrope headings and DM Sans body text.

## Run locally

```bash
cd mobile
npm install
npx expo start
```

Scan the QR code with Expo Go on a phone, or press `i` for the iOS simulator / `a` for an Android emulator.

## Backend

The enquiry form posts to the existing Cloudflare Worker endpoint:

`POST https://global.priyanshagrawalnda.workers.dev/api/enquiries`

To use a different API origin, create `.env` in this folder:

```env
EXPO_PUBLIC_API_URL=https://your-worker-domain.example
```

## Current starter scope

- Premium GO GLOBAL branded home screen.
- Explore/services screen.
- Enquiry form connected to the existing live enquiry API.
- Link to the full existing website.
- Android/iOS app configuration and bottom-tab navigation.

## Next development steps

1. Add student account registration and sign-in (requires new backend endpoints and database tables).
2. Add student enquiry history and status tracking with access controls.
3. Add consultation availability and booking management.
4. Add server-verified payment integration.
5. Add push notifications, privacy/account deletion flows, and production app icons/splash assets.
6. Test on real iOS and Android devices, then prepare store submissions.

Student accounts, bookings, and payment features are not enabled yet; the current Worker only exposes the public enquiry endpoint and private admin endpoints. The app does not expose admin access.
