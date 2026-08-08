# Agile Flow

A responsive task management workspace built with Next.js App Router, TypeScript, and Tailwind CSS. The app is intentionally self-contained for this assessment: it uses guest mode, local mock data, and browser persistence so it runs without integrations, environment variables, or a database.

## Features

- Guest workspace with task list, status cycling, search, filters, and create-task modal
- Light/dark theme toggle persisted with `localStorage`
- Responsive sidebar navigation that adapts to tablet and mobile layouts
- Dashboard summary cards, upcoming deadlines, and project progress
- Part 2 product-understanding walkthrough for the AbleSpace Caseload → Take Data flow
- Reusable status, priority, navigation, and mock-screen patterns

## Run locally

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`.

## Architecture notes

- `app/page.tsx` owns the lightweight view switch between the dashboard and Part 2 walkthrough.
- `components/task-dashboard.tsx` contains the interactive client-side experience and typed task model.
- `app/globals.css` contains the themed design tokens and responsive layout system.
- No backend or external integration was added because the approved scope explicitly excludes integrations and environment variables. A production version would move task persistence and guest/session management into a NestJS API and database.

## Design fidelity note

The supplied Figma URL was not accessible in the build environment, so the implementation follows the assessment requirements and a focused productivity SaaS direction instead of claiming pixel-perfect parity with unavailable Figma frames. The Part 2 screen panels are illustrative, clearly labeled, and intended to explain the workflow rather than represent private AbleSpace screenshots.

## Part 2 submission

The in-app walkthrough is available from the bottom-right `Part 2 · Take Data walkthrough` button. It explains the workflow in three steps—find a client in Caseload, choose a collection path, and capture/confirm an observation—and documents improvements around context preservation, progress visibility, interruption recovery, and confirmation states.

## Validation

- `pnpm build` passes successfully.
- Dashboard interactions were checked in a browser at desktop and the walkthrough was opened and verified visually.
- Theme and task data persist across refreshes through browser storage.
