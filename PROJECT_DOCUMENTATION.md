# InteractUp Digital Experience — Project Documentation

**Version:** 1.2.0  
**Project type:** Frontend-only interactive prototype  
**Primary creative direction:** Swiss International × Editorial Magazine × Swiss Brutalism, with Museum & Cultural Institution restraint and controlled Swiss Punk accents  
**Source of functional requirements:** *InteractUp.in — Website Analysis & Functional Requirement Specification* (33 pages, features F01–F41)

---

## 1. Project overview

InteractUp is presented as a student-led community for communication, peer connection and leadership development. The project reimagines the public website and adds three connected frontend experiences: University Immersion, Member Portal and Master Admin Console.

The experience is designed to communicate confidence, youth, ambition, community and professional development without defaulting to a conventional SaaS landing page.

This delivery is a **frontend-only prototype**. All member records, access control, activity logs, task claims, peer reviews, events, points, certificates and form confirmations are simulated in the browser. There is no backend, database, server-side authentication or production data connection.

## 2. Creative concept

The design system combines three visual philosophies:

- **Swiss International:** disciplined grids, clear information hierarchy, strong typographic alignment and generous whitespace.
- **Editorial Magazine:** expressive display typography, asymmetric compositions, full-bleed photography, section-specific pacing and narrative transitions.
- **Swiss Brutalism:** high-contrast colour fields, sharp borders, oversized numerals, geometric layouts and direct interaction states, balanced by a strict grid.
- **Museum & Cultural Institution:** considered pacing, generous negative space, restrained captions and a curated, image-led narrative.
- **Swiss Punk / Anti-Design:** selective tilted elements, unexpected scale shifts and expressive motion used as accents rather than as a replacement for structure.

The visual rhythm intentionally varies by section. The homepage moves between editorial hero, manifesto, numerical impact band, programme teaser, speaking tool, archive, utility panels, roster and community calls to action.

## 3. Brand and visual direction

### Brand personality

- Confident, ambitious and youth-oriented.
- Community-first rather than product-sales-first.
- Energetic but legible.
- Institutional enough for university partnerships.
- Direct and optimistic without unsupported claims.

### Design principles

1. Typography is the primary visual system.
2. Every section has a distinct composition but shares the same grid and tokens.
3. Colour is used as a navigation and emphasis tool.
4. Motion supports hierarchy and storytelling; it does not replace usability.
5. Sample data is visibly identified as sample data.
6. Institutional and public-facing claims require organisation approval before production.

## 4. Colour and typography system

The base palette uses warm paper, ink, muted editorial grey and a restrained set of electric accent colours.

| Token | Use |
|---|---|
| Paper / warm off-white | Primary reading surfaces |
| Ink / near-black | Typography, navigation and high-contrast panels |
| Lime | Action emphasis, selected states and progression |
| Soft pink | Immersion and editorial programme moments |
| Muted blue | Community and portal invitation moments |
| Editorial grey | Metadata, labels and supporting copy |

Typography combines a bold display sans-serif, a readable sans-serif for body copy, and a monospaced label style for metadata. A serif italic is used selectively for contrast in display headlines. Exact font availability depends on the external font request; system fallbacks remain defined.

## 5. Information architecture

The application is organised into four primary experiences:

1. Public website (`/`)
2. University Immersion (`/universities`, `/immersion`)
3. Member Portal (`/portal`)
4. Master Admin Console (`/admin`)

Supporting routes provide programme discovery, organisation information, contact, certificate lookup and prototype legal notices.

## 6. Website sitemap

```text
/
├── Initiatives
├── Speaker Booth
├── Experience Gallery
├── Certificate Streak
├── LinkedIn Portfolio Builder
├── Find Your Perfect Circle
├── Announcements
├── National Core Committee
├── Startup Launchpad
├── Mind Nutrients
├── Public Appreciation Leaderboard
├── Member Portal CTA
├── /universities
│   └── University Immersion
├── /portal
│   ├── Team Leaderboard
│   ├── Appreciation Tasks
│   ├── Peer Appreciation & Ratings
│   ├── My Claimed Tasks
│   ├── Accountability & Demerits
│   ├── Logs Bin & History
│   └── Career Vault
└── /admin
    ├── Leaderboard & Points
    ├── Tenures & Committee
    ├── Tasks & Claims
    ├── Member Ratings Feed
    ├── Live Competitions
    ├── Career Vault Settings
    ├── Demo Passwords
    └── Save & Export
```

## 7. F01–F41 functional traceability

The following table maps the supplied functional inventory to the frontend implementation. “Implemented” means the interaction exists in this prototype; it does not mean that it is connected to an official service or production data.

| ID | Requirement area | Frontend implementation |
|---|---|---|
| F01 | Primary navigation | Responsive navigation, section anchors and Explore menu |
| F02 | Theme control | Light/dark theme toggle persisted locally |
| F03 | Team login entry | Team Login routes to the simulated member portal |
| F04 | Mobile navigation and community access | Responsive menu and WhatsApp CTA |
| F05 | Hero | Editorial hero with primary and secondary actions |
| F06 | Active competitions | Sample competition/event detail interactions |
| F07 | Impact | Impact and organisation positioning section; no unsupported performance totals |
| F08 | University Immersion teaser | Dedicated editorial teaser with a rotating "Learn by Doing" stamp, linking to `/universities` |
| F09 | Speaker Booth | 30-second browser microphone and speaking challenge |
| F10 | Experience archive | Category filters, image-led archive and detail modal |
| F11 | Certificate streak | Win, loss, reset, activity feed and sample certificate milestones |
| F12 | LinkedIn portfolio | Achievement selection, post generation, preview and copy |
| F13 | Perfect Circle | Three-step profile/priorities/commitment quiz and recommendation |
| F14 | Announcements | Sample announcement states and detail/CTA interactions |
| F15 | National Core Committee | Ten illustrative profiles, tenure filter and profile reveal |
| F16 | Committee benefits | Six benefit descriptions with qualification notes |
| F17 | Volunteer enquiry | Frontend enquiry interaction and WhatsApp handoff |
| F18 | Startup Launchpad | Simulated pitch application form |
| F19 | Mind Nutrients | Simulated peer-learning enquiry form |
| F20 | Application portal/footer | Member portal CTA and full navigation footer |
| F21 | Team appreciation leaderboard | Public sample leaderboard overlay; citations remain private |
| F22 | Member sign-in | Simulated email/password form and demo credentials |
| F23 | Member workspace | Seven portal tabs and profile summary |
| F24 | Task claims and partner invite | Claim state and WhatsApp teammate handoff where partner work is allowed |
| F25 | Peer appreciation | Star rating and feedback submission stored locally |
| F26 | Accountability and history | Demerit/warning policy display, log filters and history |
| F27 | Career Vault | Privilege states and simulated offer-letter request |
| F28 | Admin workspace | Eight-section admin console, browse-site, fullscreen and logout |
| F29 | Points and accountability administration | Direct point editor, appreciation, multi-member demerits, warnings and record revocation |
| F30 | Tenure and committee management | Add/edit/remove members, profile metadata, member ordering and tenure ordering |
| F31 | Task administration | Create tasks, partner flag and claim review actions |
| F32 | Competition administration | Create sample competitions, update status and remove records |
| F33 | Career Vault settings | Lock mode, threshold and grandfathering controls |
| F34 | Passcode management | Browser-local demo passcodes only; no real credential handling |
| F35 | Save/export | JSON export/import and reset of local demo state |
| F36 | Immersion page structure | Dedicated institutional programme page |
| F37 | Mind Games | Category filters for Strategy & Logic, Technical & Market, Leadership & Ethics |
| F38 | Destinations | Expandable destination details |
| F39 | Itinerary | Day tabs with extendable schedule content |
| F40 | Cohort estimator | 2/4/7-day choices and ₹3,000 × cohort × duration arithmetic |
| F41 | University proposal | Validated proposal form with WhatsApp handoff |

## 8. Features and interactions

### Public homepage

- Hero statement with staggered headline reveal, animated voice-signal bars, a floating Speak Up stamp and community access actions.
- Three growth pillars: Speak, Connect and Lead.
- Impact presentation without fabricated organisational totals.
- University Immersion teaser with a continuously rotating "Learn by Doing" stamp.
- Speaker Booth with microphone permission, countdown, waveform and optional browser speech recognition.
- Image-led gallery and event detail modal.
- Streak system with win/loss/reset actions.
- LinkedIn post builder.
- Three-question Perfect Circle quiz.
- Announcements and sample competition states.
- National Core Committee sample roster with ten illustrative profiles and six benefit descriptions.
- Animated committee orbit diagram with Speak, Connect, Lead and Create labels.
- Startup Launchpad demo application.
- Mind Nutrients demo enquiry.
- Public appreciation leaderboard overlay.
- Member portal CTA and footer.

### Speaker Booth scoring

The visual waveform uses browser microphone access. Where the browser supports the Web Speech API, speech transcription can be displayed. Fluency, filler-word and topic relevance feedback are heuristic/demo indicators, not a validated assessment model or AI speech evaluation service. Unsupported browsers receive a manual fallback. Microphone permission is requested only after the user starts the challenge.

### Certificate streak rule

A win increases the current streak count. A loss pauses progression and does **not** reset the level. The user can continue or reset the demo. Sample certificate milestones are illustrative and must not be represented as official credentials.

### University Immersion

The page presents programme facts, learning architecture, a four-stage cycle, workshops and assessments, Delhi Market Challenge, Mind Games, destinations, itinerary, outcomes, estimator and proposal request.

Estimator arithmetic:

`Estimated cohort total = cohort size × selected duration × ₹3,000`

The displayed amount is an indicative estimate, not a binding quotation or payment flow.

### Member Portal

Seven tabs cover leaderboard, tasks, peer reviews, claimed tasks, accountability, history and Career Vault. State changes persist in the current browser. The member identity is a sample profile and the sign-in is not real authentication.

### Master Admin Console

Eight sections cover points, tenure/member data, tasks, ratings, competitions, vault settings, demo passcodes and import/export. Destructive actions use confirmation prompts where implemented. Admin permissions are simulated and must never be relied on for real organisational data.

## 9. Animation system

- GSAP handles page entrance and scroll-triggered reveals.
- ScrollTrigger is registered once in the app and refreshed after route changes.
- Lenis provides smooth scrolling where reduced motion is not requested.
- Lenis scroll events update ScrollTrigger; the GSAP ticker drives Lenis.
- Component-level GSAP contexts are reverted during cleanup.
- CSS transitions provide hover, focus and selected-state feedback.
- Lightweight CSS orbit animations animate the committee labels and university teaser stamp.
- The final "Make Your Voice Matter" call to action uses scroll-triggered kinetic typography, a rotating signal-ring backdrop and a brief glitch accent.
- The browser’s `prefers-reduced-motion` setting disables or shortens motion, including the orbit and stamp animations.

Heavy 3D rendering was intentionally not added. The committee orbit is a lightweight CSS perspective composition to keep the experience responsive.

## 10. Technology stack

| Technology | Purpose | Used |
|---|---|---|
| React 19 | UI composition and state | Yes |
| TypeScript | Application types | Yes |
| Vite 7 | Development server and build tool | Yes |
| Tailwind CSS 4 | CSS processing foundation | Yes; custom CSS carries most of the visual system |
| GSAP 3 | Motion and page transitions | Yes |
| GSAP ScrollTrigger | Scroll-based animation | Yes |
| Lenis | Smooth scrolling | Yes |
| React Router 7 | Client-side routes | Yes |
| Lucide React | Interface icons | Yes |
| Next.js | Framework alternative | No |
| Framer Motion | Animation alternative | No |
| Three.js / React Three Fiber | 3D engine | No |
| Swiper.js | Carousel library | No |
| React Hook Form / Zod | Form state/schema validation | No |
| Zustand | Global state | No |
| Radix UI | Headless UI primitives | No |

## 11. Frontend architecture

```text
src/
├── app/                 # Router and app-level scroll lifecycle
├── animations/          # Reduced-motion and motion helpers
├── assets/              # Asset strategy and local media
├── components/          # SiteNav, Footer, reusable UI
├── data/                # Typed mock datasets
├── features/
│   ├── admin/            # Master Admin Console
│   ├── home/             # Public homepage and Speaker Booth hook
│   ├── immersion/        # University Immersion
│   ├── portal/           # Member Portal
│   └── public/           # About, programmes, contact and utility pages
├── hooks/                # Persistent browser state
├── layouts/              # Layout ownership notes
├── styles/               # Global design system and responsive rules
├── types/                # Shared domain interfaces
└── utils/                # Download and validation helpers
```

The feature folders own their user journeys. Animation lifecycle code remains separate from business rules. Mock datasets are isolated from feature UI so they can be replaced with API adapters in a future backend project.

## 12. Component organisation

- `SiteNav` and `Footer`: public shell.
- `Home`: homepage sections and public interactions.
- `useSpeakerBooth`: microphone, countdown, waveform and speech recognition lifecycle.
- `Immersion`: institutional programme experience and estimator.
- `Portal`: member shell, seven tabs and local actions.
- `Admin`: admin shell, eight sections and data management.
- `Pages`: supporting public routes.
- `usePersistentState`: defensive localStorage wrapper.

## 13. Mock data architecture

The typed data models live in `src/types/models.ts`; initial records live in `src/data/mock.ts`.

Browser storage keys include:

- `iu-theme`
- `iu-admin-members`
- `iu-admin-tenures`
- `iu-admin-tasks`
- `iu-admin-events`
- `iu-portal-claimed`
- `iu-admin-logs`
- `iu-portal-review-entries`
- `iu-admin-offer-requests`
- `iu-admin-vault-mode`
- `iu-admin-vault-threshold`
- `iu-admin-vault-grandfather`
- `iu-demo-member-passcode`
- `iu-demo-admin-passcode`
- `iu-streak-wins`
- `iu-streak-level`
- `iu-streak-paused`
- `iu-streak-feed`

Exact keys may be extended as the prototype evolves. JSON exports intentionally omit demo passcodes.

## 14. Responsive strategy

- Desktop uses asymmetric editorial grids and multi-column rosters.
- Tablet collapses large grid compositions and reduces display scale.
- Mobile converts navigation into an accessible menu, stacks split layouts, changes roster density and makes dashboard controls scrollable.
- Image and layout containers use bounded widths to reduce overflow.
- The Speaker Booth and modal forms use stacked controls at narrow widths.

A full real-device QA pass remains a pre-release requirement.

## 15. Accessibility

Implemented practices include semantic landmarks, labelled inputs, visible button labels, keyboard-operable buttons, status messages, dialog roles/labels, descriptive image alt text, responsive controls and reduced-motion handling.

**Known accessibility work remaining:** add a reusable focus trap and focus restoration for every custom modal, complete keyboard escape handling for all dialogs, perform a screen-reader pass, and verify WCAG 2.2 AA contrast/focus criteria with an accessibility audit.

## 16. Performance optimisation

- Smooth scrolling is skipped when reduced motion is enabled.
- Lenis and GSAP are cleaned up on app teardown.
- Gallery and roster images use lazy loading where appropriate.
- Remote images request smaller responsive widths.
- Heavy Three.js scenes are not included.
- No client-side state library is added; local state and the persistence hook are sufficient for this prototype.

Before production, move imagery to an owned CDN or local optimised AVIF/WebP assets, reserve intrinsic image dimensions, and run Lighthouse/Web Vitals on deployed routes.

## 17. Testing approach and current verification

### Performed in this environment

- `npm run typecheck` passed as part of the production build.
- `npm run build` passed; Vite emitted a bundle-size advisory for a JavaScript chunk larger than 500 kB after minification.
- `npm run check:integrity` passed, covering routes, feature markers, portal/admin areas, F01–F41 documentation and the absence of backend dependencies.
- Browser smoke checks confirmed navigation to section anchors, responsive navigation behaviour and the committee/stamp CSS animations.

### Not performed

- No dedicated unit or integration test suite is configured in `package.json`.
- No physical-device, screen-reader, Lighthouse, accessibility certification or production deployment verification was completed.
- Browser viewport checks are not a substitute for testing across real devices and browsers.

Do not treat this frontend prototype as production-QA complete until the outstanding checks have been completed.

## 18. Setup instructions

1. Install Node.js 22 or newer.
2. Run `npm install`.
3. Run `npm run dev`.
4. Use the demo credentials listed in `README.md`.
5. Test all public routes and portal/admin flows.
6. Run `npm run typecheck` and `npm run build`.
7. Use `npm run preview` to verify the production bundle locally.

## 19. Known limitations and policy decisions

- There is no backend, database, API, payment flow or real authentication.
- Demo passcodes are stored in localStorage and are not secure.
- Forms only show local confirmation; they do not send or store leads.
- Sample events, committee profiles, member data, points and certificate records are illustrative.
- Stock photography is illustrative, not official event photography.
- The Speaker Booth scoring is heuristic and not a validated communication assessment.
- The University Immersion estimator is indicative, not a formal quote.
- The WhatsApp destination inherited from the existing prototype must be confirmed by InteractUp before launch.
- The live site could not be independently inspected during this build.
- The source specification contains conflicting demerit/accountability wording. The prototype separates demerit counts from appreciation points and allows record revocation; InteractUp must approve the final policy.
- Some committee benefit wording in the source materials may imply financial entitlements. The prototype avoids presenting such benefits as guaranteed and requires organisational/legal review.
- The privacy and terms pages are prototype notices, not legal advice or approved policies.

## 20. Future backend integration possibilities

A future production system could introduce:

- A documented API and database schema for users, roles, tenures, tasks, claims, reviews, logs, events, competitions and certificates.
- Server-side authentication, session management, password hashing and role-based authorisation.
- Server-side validation and audit trails for points, warnings, demerits and record revocation.
- File storage for profile photos, certificates and event media.
- Email/WhatsApp integration with explicit consent and delivery tracking.
- University proposal lead management and approval workflows.
- Certificate issuance and verification with signed IDs.
- Observability, rate limiting, backups, data retention and privacy controls.

These are future options only; none are implemented in this frontend prototype.
