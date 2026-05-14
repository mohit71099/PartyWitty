# PartyWitty Web App

Production-ready React web app built with Vite, React Router, Tailwind CSS, Framer Motion, Lucide React icons, route-level code splitting, Context API, and reusable UI components.

## Tech Stack

- React JS
- Vite
- React Router DOM
- Tailwind CSS
- Framer Motion
- Lucide React
- Context API
- JavaScript only, no TypeScript

## Setup

Install dependencies:

```bash
npm install
```

Start the local development server:

```bash
npm run dev
```

Open the app:

```text
http://127.0.0.1:5173/
```

## Available Scripts

```bash
npm run dev
```

Runs the Vite development server.

```bash
npm run build
```

Creates a production build in `dist/`.

```bash
npm run preview
```

Serves the production build locally.

```bash
npm run lint
```

Runs ESLint across the project.

## Tailwind Setup

Tailwind is already configured through:

- `tailwind.config.js`
- `postcss.config.js`
- `src/index.css`

Custom theme utilities include:

- PartyWitty gradient colors
- Glassmorphism card styling
- Custom shadows
- Verification scan animation
- Soft radial page background
- Responsive breakpoints

## Routes

| Route | Page |
| --- | --- |
| `/` | Feed Bids Page |
| `/events` | Event Listing Page |
| `/drinks` | Buy Drinks Page |
| `/order-summary` | Order Summary Page |
| `/verification` | Verification Intro Page |
| `/verification/scan` | Face Verification Page |
| `/verification/success` | Verification Success Page |

All route pages are lazy loaded with `React.lazy()` and rendered through `Suspense`.

## Project Structure

```text
src/
├── assets/
├── components/
│   ├── buttons/
│   ├── cards/
│   ├── common/
│   ├── drinks/
│   ├── layout/
│   ├── modals/
│   └── verification/
├── context/
├── data/
├── hooks/
├── pages/
├── routes/
├── utils/
├── App.jsx
├── index.css
└── main.jsx
```

## Main Flow

1. Feed Bids Page
2. Event Listing Page
3. Buy Drinks Page
4. Order Summary Page
5. Verification Intro Page
6. Face Verification Camera UI
7. Verification Success Page

## Verification

Before handoff, the app was checked with:

```bash
npm run lint
npm run build
```
