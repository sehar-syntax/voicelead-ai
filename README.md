# VoiceLead AI

AI Inbound Voice Receptionist & Lead Qualification Dashboard for agencies and local service businesses.

**Built by Sehar Zanib • Frontend & UI Engineer**
Portfolio: https://sehar-syntax.github.io

## Features

- Workspace switcher with per-business metrics, call logs and transcripts
- 4-second incoming call simulation that adds a qualified lead
- Call inspector with simulated playback, transcript and CRM field extraction
- Missed-call revenue calculator with a copyable proposal summary
- Receptionist script generator for any business niche
- Dark and light themes, responsive from mobile to desktop

## Demo scope

This is a front-end demo. All businesses, callers and metrics are fictional. There is no backend, telephony or live model: playback is simulated and scripts come from built-in templates.

Calculator assumptions (25% recovery rate, $497 monthly fee) are in `src/components/RoiCalculator.tsx`.

## Run locally

Requires Node 20.19+ or 22.12+.

```bash
npm install
npm run dev
npm run build
```

## Deploy to Vercel

Push to a Git repository, import it in Vercel and keep the detected Vite settings (build command `npm run build`, output directory `dist`).

## Stack

React, TypeScript, Tailwind CSS, Vite, lucide-react.
