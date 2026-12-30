# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

## Design guidelines

Reusable principles for Note-IT UI work. Tokens live in `src/index.css`.

- **Direction:** calm, academic, Swiss and editorial. Confident type, clear hierarchy, generous whitespace, restrained detail. Distinctly blue.
- **Palette:** Twilight Blue `#0C3854` (navy), Mediterranean Blue `#186A9E` (blue), Deep Sky Blue `#38BDF8` (sky), Kihada Yellow `#FDE047` (accent), white. `--ice` `#E0F2FE` and `--paper` `#F5FBFE` are light tints of the sky blue. Yellow is the accent and the colour of primary buttons, always with navy text. Blue is for outline buttons, links and selected states. No purple or unrelated accents, no decorative gradients.
- **Course colours:** no colour blocks. A short marker bar carries the course colour: Mediterranean Blue for BCSIT, Deep Sky Blue for BBA. Names stay navy for contrast. Footer is navy with light text.
- **Content honesty:** show only real Note-IT content (course and subject data in `src/data/courses.js`). No invented stats, counts, testimonials or features.
- **Hero:** no eyebrow label. A yellow underline sits under "better organised." and nowhere else.
- **Type:** one system font stack. Use tabular numerals (`.num`) for codes and numbers. No monospace or random italics outside code.
- **Radius:** inner radius = outer radius − padding, never below 0 (see the semester panel in `Home.css`).
- **Accessibility:** semantic HTML, descriptive link names, visible `:focus-visible` rings, 44px+ touch targets, body text contrast of at least 4.5:1.
- **Motion:** brief and tied to feedback (hover, press, open). Respect `prefers-reduced-motion`.
- **States:** async content needs loading (matching skeletons) and error states with a recovery action. Never show raw errors. Do not add loading states to static content.
- **Links:** every link must resolve to a real route or home-page section. No placeholders.

## Backend integration (frontend/backend boundary)

All backend calls go through `src/api/`. UI components never call `fetch` directly.
`src/api/endpoints.js` lists every endpoint the UI needs. Each is `null` until the
backend team provides it. While `null`, forms validate, then show "not available
yet" and send nothing. They never show success for something that was not saved.

Set `VITE_API_BASE_URL` in `frontend/.env.local` (see `.env.example`).

### Needed from the backend team

The backend has no API routes yet (only `/admin/`). We need:

1. **Sign in**: path, method, request fields, success response, and how the session is kept (cookie, CSRF header or bearer token). Do not store tokens in `localStorage`.
2. **Sign up**: path, method, request fields (UI sends `name`, `email`, `password`), and whether email verification is required.
3. **Current user**: path, and which field marks an admin. Until this exists, nobody is treated as an admin.
4. **Create note**: path, permission rule, accepted file types and size limit, and field names. The UI currently sends multipart `course`, `semester`, `subject_code`, `resource_type`, `title`, `file`.
5. **Error format**: the UI assumes Django REST Framework style `{ "detail": "..." }` or `{ "field": ["message"] }`.
6. **Course and subject data**: the UI uses `src/data/courses.js`, ported from the draft site. Confirm whether the backend will own this data.
7. **CORS** for the frontend origin, if the API is on a different origin.

## Course pages (issue #3)

- `/courses`: course list. `/courses/:slug`: semester list. `/courses/:slug/semester/:number`: subject list.
- The slug is the course name in lower case (`BCSIT` becomes `bcsit`). Old links like `/courses/bcsit?sem=3` redirect to the new semester path.
- All three pages show loading skeletons, a friendly error with Try again, and "Page not found" for unknown courses or semesters.
- Subject rows are not links yet. Notes belong to issue #9 (resource list).

## Course data source

Pages read through `src/api/catalog.js`, which follows the API contract draft (`docs/api-contract.md`, PR #33):

- `GET /api/courses/`
- `GET /api/courses/{course_id}/semesters/`
- `GET /api/semesters/{semester_id}/subjects/`

`VITE_DATA_SOURCE` picks the source:

- Unset or `local` (default): a stand-in for those three endpoints, built from `src/data/courses.js`. The course, semester and subject names are real, from the draft site. The ids are made up for local use and are not database ids.
- `api`: calls the backend. Set `VITE_API_BASE_URL` (for example `http://localhost:8000`). The backend must also allow this site's origin (CORS, issue #17).

What the pages need that the contract does not give (ask the backend team if wanted):

- Subject counts per semester or course. The pages show none for now.
- A search endpoint. The header subject search only appears with local data, because it searches the local lists.
- The course `name` must match the URL slug people use (`BCSIT`, `BBA`). The home page links to `/courses/bcsit` and `/courses/bba`.

The home page's course cards still use the local lists. They will move to the API when its data is ready.

## Design reference

The UI comes from the team's Pixso file (exported as PDF screens): Landing, Home, Courses, Subject, Sign Up, Login, Submit a Note, Note Viewer, My Notes, Search Results, plus admin and moderator screens (Admin Dashboard, Review Queue, Submission Review, Course Management, Content Editor, Audit Log).

Built so far: home page, course pages, sign in, sign up, admin add-note form.
Not built, because the backend has no matching API yet: popular notes, contributor credits, moderation and review, saving notes, user profile.
Design copy such as "42 subjects" and "BBA coming soon" is placeholder. The site shows real counts from `src/data/courses.js`.
