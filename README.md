# InteractUp — Digital Experience

A frontend-only reimagining of InteractUp.in, combining Swiss International structure, editorial magazine storytelling and modern brutalist visual language.

> **Prototype notice:** Portal authentication, admin permissions, points, tasks, events, applications, peer reviews and certificate records are simulated. State is stored in the current browser with `localStorage`; no InteractUp backend is connected.

## Routes

| Route | Experience |
|---|---|
| `/` | Public homepage, initiatives, speaker booth, archive, streaks, LinkedIn builder, circle finder, announcements, committee, launchpad and Mind Nutrients |
| `/universities` | University Immersion programme |
| `/immersion` | Alias for University Immersion |
| `/portal` | Simulated member portal |
| `/admin` | Simulated master admin console |
| `/programs` | Programme directory |
| `/about` | Organisation overview |
| `/contact` | Contact and WhatsApp handoff |
| `/verify-certificate` | Sample certificate lookup |
| `/privacy` | Prototype privacy notice |
| `/terms` | Prototype terms notice |

## Quick start

Requirements: Node.js 22+ and npm.

```bash
npm install
npm run dev
```

Open the local Vite URL printed in the terminal.

Production build:

```bash
npm run build
npm run preview
```

Type check:

```bash
npm run typecheck
```

## Demo credentials

- Member: `member@interactup.demo` / `demo1234`
- Admin: `admin@interactup.demo` / `admin1234`

The admin can change both **demo passcodes** in the Passwords section. These values are stored in browser-local storage and are not secure credentials. Never reuse a real password.

## Core interactions

- Browser-based 30-second Speaker Booth with microphone permission, waveform visualisation, optional browser speech recognition and heuristic/simulated feedback.
- Event archive filters and detail modals.
- Win/loss streak tracker. A loss pauses the streak without resetting the level.
- LinkedIn post builder with copy-to-clipboard.
- Three-step Perfect Circle quiz.
- Ten clearly labelled illustrative committee profiles and six benefit descriptions.
- Local demo pitch and peer-learning enquiry forms.
- University Immersion itinerary tabs, destination expanders, Mind Games filters, cohort estimator and validated proposal handoff.
- Member task claims, teammate WhatsApp handoff, peer reviews, logs, accountability and Career Vault.
- Admin member/tenure/task/competition/points/demerit/review/vault/passcode management, JSON import/export and reset.

## Technology

- React 19 + TypeScript
- Vite 7
- Tailwind CSS 4 foundation with a custom CSS design system
- GSAP 3 + ScrollTrigger
- Lenis
- React Router 7
- Lucide React

No backend, database, server-side authentication, payment provider or production API is included.

## Data and privacy

- Sample records are stored under `iu-*` keys in `localStorage`.
- Admin JSON export excludes demo passcodes.
- The Speaker Booth requests microphone access only after the user starts a challenge. Browser speech recognition, when supported, is provided by the browser platform and may be processed under its own terms.
- Forms show a local confirmation only; they do not transmit or persist submissions to InteractUp.
- WhatsApp links open a pre-filled or general conversation for the user to review.

Use **Admin → Save & Export → Reset demo data** to restore the local sample dataset.

## Deployment

This is a Vite single-page application. `vercel.json` includes an SPA rewrite so nested routes resolve to `index.html`. Before launch, replace sample records and stock imagery, confirm the WhatsApp destination, add organisation-approved legal policies, connect approved backend services, and perform a full browser/device QA pass.

See [`PROJECT_DOCUMENTATION.md`](./PROJECT_DOCUMENTATION.md) for the architecture, feature traceability and known limitations.

See [`TOOLS_AND_AI_DISCLOSURE.docx`](./TOOLS_AND_AI_DISCLOSURE.docx) for the technology, development-tool and AI-assistance disclosure.
