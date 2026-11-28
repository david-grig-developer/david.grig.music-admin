# David Grig Music — Admin Panel

Administrative dashboard for managing media content, live events, audience messages, newsletter subscriptions, social profiles, and real-time platform analytics for **David Grig Music**.

## Tech Stack

- **Core:** React 19, TypeScript, Vite
- **UI & Design System:** Material UI (MUI) & MUI X Data Grid with unified Dark/Light themes (`Plus Jakarta Sans`, `Syne`, and `JetBrains Mono`, sharp `0px` geometry, `#E5482E` accent)
- **Data Fetching & Caching:** TanStack Query (React Query) + Axios (with HTTP-only cookie token refresh interceptor)
- **Forms & Validation:** React Hook Form + Zod
- **State Management:** Zustand
- **Notifications & Maps:** Notistack, interactive Geo-telemetry map (`countries-110m.json`)
- **Testing & Code Quality:** Vitest, React Testing Library, ESLint

## Key Features

- **Single-Admin Authentication:** Secure HTTP-only cookie login, silent token refresh, and logout flow without public self-registration.
- **Real-Time Analytics Dashboard:** Platform KPIs (`TotalsGrid`), time-series activity charts, time-on-page analytics, content engagement comparisons (audio, video, socials, subscriptions), and IP-based geographic telemetry map.
- **Media Library Management:** Full CRUD for audio tracks, videos, and photo galleries with drag-and-drop uploads, real-time upload progress tracking, and a slide-over media preview drawer (`FilePreviewDrawer`).
- **Events & Participants:** Concert and performance schedule management with interactive participant lists and modal editors.
- **Artist Bio & Contacts:** Manage biography sections, contact information, and social profile availability toggles.
- **Audience Inbox:** Read and moderate incoming contact form messages and newsletter subscriptions.
- **Account Settings:** Responsive profile details editor and security/password management modal.

## Project Structure

```text
src/
├── api/             # Axios API modules (account, analytics, audio, auth, bio, contact, event, image, message, social, subscription, video)
├── assets/          # Static brand assets
├── components/      # Feature-grouped UI components, DataGrids, modal forms & unit tests
│   ├── account/     # Admin menu, profile & security settings modal
│   ├── analytics/   # Totals grid, charts, content comparisons & geo map
│   ├── audio/       # Audio DataGrid & modal form
│   ├── auth/        # Login form
│   ├── bio-section/ # Artist biography sections DataGrid & modal form
│   ├── contacts/    # Contact details DataGrid & modal form
│   ├── event/       # Events DataGrid, modal form & participants manager
│   ├── image/       # Image gallery DataGrid & modal form
│   ├── message/     # Fan messages inbox DataGrid (read & delete)
│   ├── root/        # AppBar & collapsible mini sidebar navigation
│   ├── shared/      # Reusable DataGrid toolbar, delete confirmation modal & media preview drawer
│   ├── socials/     # Social profiles DataGrid & modal form
│   ├── subscription/# Newsletter subscriptions DataGrid (read & delete)
│   └── video/       # Video DataGrid & modal form
├── config/          # Axios instance, TanStack Query client & MUI theme configuration
├── hooks/           # Custom hooks (auth, data grid pagination/sorting, mutations, file preview, upload progress)
├── layouts/         # Root application layout
├── mocks/           # Shared test mocks
├── pages/           # Route-level views (Dashboard, Media, Events, Bio, Contacts, Socials, Messages, Subscriptions, Login)
├── store/           # Zustand stores (auth, theme mode, participants)
├── styles/          # Shared MUI DataGrid styles
├── test/            # Vitest setup
├── types/           # TypeScript interfaces & query types
├── utils/           # FormData builders, country lists & constants
└── validation/      # Zod schemas for forms and account settings
```

## Getting Started

### Prerequisites

- **Node.js** >= 20
- Running instance of the backend API (`david.grig.music-backend`)

### Installation

```bash
git clone https://github.com
cd david.grig.music-admin
npm install
```

### Environment Variables

Create a `.env` file in the project root:

```env
VITE_API_URL=http://localhost:5000/api
```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Vite development server (`http://localhost:5173`) |
| `npm run build` | Run TypeScript check (`tsc -b`) and build production bundle |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the codebase |
| `npx vitest run` | Run all 70 unit and integration test suites |
| `npx vitest --coverage` | Generate test coverage report |
