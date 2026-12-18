# AI Articulation Coach - Frontend

The frontend web application for **AI Articulation Coach**, a learning platform designed to help people practise spoken English articulation through guided exercises and AI-assisted feedback.

## Table of Contents

- [1. Project Overview](#1-project-overview)
- [2. Key Features](#2-key-features)
- [3. Architecture Overview](#3-architecture-overview)
- [4. Technology Stack](#4-technology-stack)
- [5. Project Structure](#5-project-structure)
- [6. Prerequisites](#6-prerequisites)
- [7. Local Development Setup](#7-local-development-setup)
- [8. Environment Variables](#8-environment-variables)
- [9. Backend Integration](#9-backend-integration)
- [10. Available Scripts](#10-available-scripts)
- [11. Testing Strategy](#11-testing-strategy)
- [12. UI and UX Guidelines](#12-ui-and-ux-guidelines)
- [13. Security Considerations](#13-security-considerations)
- [14. Development Guidelines](#14-development-guidelines)
- [15. Roadmap](#15-roadmap)
- [16. Related Repositories](#16-related-repositories)
- [17. License and Contribution](#17-license-and-contribution)

## 1. Project Overview

AI Articulation Coach helps learners identify and improve areas of spoken English articulation. The product combines structured speech exercises, conversation practice, AI-generated avatar interaction, and transcript-based assessment to give learners actionable feedback.

The target users are learners who need a flexible practice environment, including users who may benefit from repeating targeted exercises and reviewing their progress over time.

The intended learner experience is:

1. Start from a learner-friendly dashboard.
2. Choose a speech exercise or conversation.
3. Practice through an AI avatar conversation or another supported exercise flow.
4. Use the backend to obtain a transcript and assessment.
5. Review strengths, issues, and personalized feedback.
6. Continue with subsequent exercises and track progress.

The AI avatar is a visual conversation interface. Tavus integration is proposed to make practice feel conversational. OpenAI is used by the backend for transcript-based assessment, while the frontend presents the results; private AI credentials remain in the backend.

> **Current repository status:** the Next.js foundation is implemented. A basic App Router landing page is available, but the API client, authentication flow, learner features, and tests have not yet been implemented.

## 2. Key Features

### Implemented

- Repository documentation and repository-level project guidance.
- Next.js App Router with React and TypeScript.
- Strict TypeScript configuration.
- Tailwind CSS and ESLint configuration.
- A basic application layout and landing page.
- npm scripts for development, production build, production start, linting, and type checking.
- Externalised public backend API base URL configuration.
- Git ignore rules for dependencies, build output, coverage, environment secrets, caches, and TypeScript build metadata.

No learner-facing authentication or practice features are implemented beyond the foundation landing page.

### Planned or Under Development

| Capability | Status |
|---|---|
| Learner authentication | Planned |
| Learner dashboard | Planned |
| Speech exercise catalogue | Planned |
| Practice session management | Planned |
| Tavus AI avatar conversation | Planned |
| Device and microphone checks | Planned |
| Transcript capture and retrieval | Planned |
| Transcript-based assessment | Planned |
| Personalized feedback | Planned |
| Assessment history and learner progress | Planned |
| Mobile feasibility evaluation | Planned |

The POC should support transcript assessment independently of audio recording feasibility. Conversation recording is not part of the documented recording policy.

## 3. Architecture Overview

The frontend will use Next.js App Router with React and TypeScript. UI concerns will be separated from feature workflows and API communication. Shared components should provide common layout and accessible controls, while feature modules should own their routes, state, and domain-specific UI.

```mermaid
flowchart LR
    Learner["Learner"]
    Frontend["Next.js Frontend"]
    Backend["Spring Boot Backend"]
    Database["PostgreSQL"]
    Tavus["Tavus"]
    OpenAI["OpenAI"]

    Learner --> Frontend
    Frontend -->|"REST API / JSON"| Backend
    Backend --> Database
    Backend -->|"Conversation integration"| Tavus
    Backend -->|"Transcript assessment"| OpenAI
```

### Frontend responsibilities

- Render accessible, responsive learner experiences.
- Manage route-level and feature-level UI state.
- Call the backend only through REST API abstractions.
- Preserve authentication state once authentication is implemented.
- Render loading, empty, success, and error states.
- Display assessment results and learner progress returned by the backend.

### Backend responsibilities

- Own Spring Boot REST endpoints and business rules.
- Access PostgreSQL and perform database migrations through Flyway.
- Securely manage Tavus and OpenAI credentials.
- Coordinate Tavus conversations and retrieve or process transcripts.
- Invoke OpenAI for transcript-based assessment.
- Return data and join details needed by the frontend.

The browser must not connect directly to PostgreSQL or contain private Tavus or OpenAI credentials.

## 4. Technology Stack

The repository uses the versions declared in `package.json` and `package-lock.json`.

| Technology | Purpose | Version or version policy |
|---|---|---|
| Next.js | React web framework using App Router | 16.5.3 |
| React | Component-based UI | 19.3.1 |
| TypeScript | Typed application and API models | 5.x |
| Node.js | JavaScript runtime for development and builds | Active Node.js LTS; no repository-specific pin yet |
| npm | Package and script management | npm with `package-lock.json` |
| Tailwind CSS | Utility-first styling | 4.3.3 |
| ESLint | Static code quality checks | 10.x with `eslint-config-next` 16.5.3 |
| REST / JSON | Communication with the Spring Boot backend | Implemented through the proposed API abstraction |
| OpenAPI-generated types or client | Optional typed API integration | Use if the selected implementation provides a generated workflow |

Backend dependencies are not owned by this repository. The backend is expected to use Java 25, Spring Boot 4.2.x, PostgreSQL, Flyway, REST APIs, and OpenAPI/Swagger.

## 5. Project Structure

### Actual structure

The repository currently contains the Next.js foundation:

```text
.
├── public/
├── .gitignore
├── .env.example
├── README.md
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── package-lock.json
├── postcss.config.mjs
├── tsconfig.json
└── src/
    ├── app/
    │   ├── favicon.ico
    │   ├── globals.css
    │   ├── layout.tsx
    │   └── page.tsx
    ├── features/
    │   └── landing/
    │       └── components/
    │           └── LandingPage.tsx
    └── lib/
        └── config/
            └── environment.ts
```

### Proposed structure

After the Next.js scaffold is created, prefer a feature-oriented structure similar to the following:

```text
src/
├── app/
│   ├── (auth)/
│   ├── (dashboard)/
│   ├── exercises/
│   ├── sessions/
│   ├── assessments/
│   ├── layout.tsx
│   └── page.tsx
├── features/
│   ├── auth/
│   ├── dashboard/
│   ├── exercises/
│   ├── sessions/
│   ├── conversation/
│   ├── assessments/
│   └── reporting/
├── components/
│   ├── ui/
│   └── layout/
├── lib/
│   ├── api/
│   ├── config/
│   ├── utils/
│   └── validation/
├── hooks/
├── types/
└── styles/
```

The feature directories beyond the landing foundation are a development recommendation, not currently implemented directories.

## 6. Prerequisites

- Git
- An active Node.js LTS release
- npm
- A running or reachable copy of the backend for integrated API development
- Optional: VS Code

Verify local tools:

```powershell
git --version
node --version
npm --version
```

Once the project is scaffolded, recommended VS Code extensions include ESLint and Tailwind CSS IntelliSense. No extension is required by repository configuration yet.

Backend prerequisites are maintained in the [backend repository](https://github.com/deolinjaffens/ai_articulation_coach_backend).

## 7. Local Development Setup

The frontend application is scaffolded and can be started with npm.

1. Clone the repository:

```powershell
git clone https://github.com/deolinjaffens/ai_articulation_coach_frontend.git
```

2. Enter the repository:

```powershell
Set-Location ai_articulation_coach_frontend
```

3. Install dependencies using the existing npm lockfile:

```powershell
npm install
```

4. Create the local environment file:

```powershell
Copy-Item .env.example .env.local
```

5. Start the backend and confirm its API is available.

6. Start the frontend:

```powershell
npm run dev
```

7. Open `http://localhost:3000` unless the Next.js configuration specifies another port.

## 8. Environment Variables

The repository currently provides [.env.example](.env.example) with:

```dotenv
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080/api
```

Create `.env.local` from the example:

```powershell
Copy-Item .env.example .env.local
```

Update `NEXT_PUBLIC_API_BASE_URL` to match the backend deployment. `.env.local` and `.env` are ignored by Git.

Only variables beginning with `NEXT_PUBLIC_` are exposed to browser-side Next.js code. Never place Tavus secret keys, OpenAI API keys, database credentials, private signing keys, or other secrets in `NEXT_PUBLIC_*` variables or frontend source.

Additional variables should be added only when application code requires them and their browser/server exposure is documented.

### Environment profiles

Next.js loads environment files according to the current mode:

- Local development: `.env.local`, with `.env.local.example` optionally used for team documentation.
- Test: `.env.test` or `.env.test.local`.
- Production: `.env.production` or `.env.production.local`.

In this repository, `.env*` is ignored except for `.env.example`, preventing secret environment files from being committed. Only configuration values that are explicitly safe for browser use should use the `NEXT_PUBLIC_` prefix. Private keys belong in server-only environment variables or the backend.

The configured public base URL is read by [environment.ts](src/lib/config/environment.ts). If `NEXT_PUBLIC_API_BASE_URL` is unset, the frontend uses `http://localhost:8080/api` as a local development fallback.

## 9. Backend Integration

- [Backend repository](https://github.com/deolinjaffens/ai_articulation_coach_backend)
- Local API base: `http://localhost:8080/api`, only if the backend is configured accordingly
- Swagger UI: [http://localhost:8080/swagger-ui/index.html](http://localhost:8080/swagger-ui/index.html)
- OpenAPI JSON: [http://localhost:8080/v3/api-docs](http://localhost:8080/v3/api-docs)

The Swagger and OpenAPI URLs depend on backend configuration and may be disabled or changed outside local development.

Once API endpoints exist, frontend code should:

- Centralize request URLs and headers in an API client module.
- Use typed request and response models.
- Send authentication tokens only as required by the backend contract.
- Map HTTP status and backend error responses into stable user-facing errors.
- Preserve loading, timeout, network failure, empty, and retry states.
- Do not log private credentials or unnecessary learner data.

Authentication token handling is not implemented yet. When authentication is added, storage and refresh behavior must follow the backend contract and current browser security guidance.

OpenAPI-generated types or a generated client may be used when a stable backend specification exists. Generated artifacts must not be manually modified when generation can reproduce them.

## 10. Available Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production build |
| `npm start` | Start the production server after a build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript without emitting files |

Automated unit, component, integration, and end-to-end test scripts are not configured yet.

## 11. Testing Strategy

### Existing tests

No automated tests are present in the current repository.

### Intended test coverage

- **Unit tests:** utilities, validation, API adapters, and domain transformations.
- **Component tests:** interactive controls, loading and error states, and keyboard behavior.
- **Integration tests:** route-level workflows and frontend-to-backend contracts.
- **End-to-end tests:** authentication, exercise selection, session workflow, assessment display, and progress if those features are implemented.
- **Accessibility checks:** semantic markup, keyboard navigation, focus management, labels, contrast, and screen-reader behavior.

Tests should use representative fixtures and mock external AI services where appropriate. Test cases should remain independent of real Tavus credentials and private OpenAI keys.

## 12. UI and UX Guidelines

The learner experience should be:

- Clean and visually calm.
- Responsive across desktop and supported mobile browser sizes.
- Friendly without adding distracting animation or gamification.
- Accessible to keyboard and assistive technology users.
- Explicit about progress, processing, success, and failure.

The interface should provide:

- Clear loading indicators for API and conversation operations.
- Empty states that explain the next useful action.
- Recoverable error messages with safe, relevant detail.
- Reusable form controls and status components.
- Consistent navigation and session state.

Mobile support is a POC feasibility item and should not block delivery of the web experience.

## 13. Security Considerations

- Never commit API keys, Tavus secrets, OpenAI credentials, database credentials, or signing secrets.
- Do not directly access PostgreSQL from the frontend.
- Keep Tavus and OpenAI credentials in backend configuration.
- Preserve authentication state securely according to the chosen backend authentication design.
- Validate inputs on the backend and provide appropriate frontend validation as user guidance.
- Do not expose raw internal exceptions, database errors, or stack traces to learners.
- Use HTTPS for production frontend and backend origins.
- Configure CORS narrowly for approved frontend origins.
- Avoid storing sensitive learner transcripts or assessment data in browser storage when server-backed access is appropriate.
- Limit data returned and rendered to what the learner needs.
- Follow the repository's recording policy: do not request or persist conversation recordings unless a future approved feature explicitly changes that policy.

## 14. Development Guidelines

- Use strict TypeScript and avoid unnecessary `any` types.
- Follow Next.js App Router conventions for layouts, routes, loading, and error boundaries.
- Organize work by feature rather than by component type alone.
- Keep reusable UI components generic and feature-independent.
- Keep API URLs, request handling, response parsing, and error mapping behind API modules.
- Separate server, client, and shared code only where Next.js or browser restrictions require it.
- Use descriptive component and hook names.
- Keep components focused and prefer small, testable units.
- Use semantic HTML and accessible labels before adding custom interaction.
- Add tests for behavior that is introduced or changed.
- Review changes for API contract compatibility, accessibility, responsiveness, and security.
- Keep dependencies minimal and use existing package tooling rather than introducing a library for a trivial implementation.

### Contribution workflow

1. Create a focused branch from `main`.
2. Keep commits and pull requests scoped to one feature or fix.
3. Update documentation affected by the change.
4. Run available lint, type, build, and test commands before review.
5. Review frontend changes against backend API contracts and the product POC scope.
6. Include screenshots or recordings for user-facing changes when useful.

## 15. Roadmap

The following items are roadmap targets unless implementation code proves otherwise:

1. Frontend project foundation.
2. Learner authentication.
3. Exercise catalogue.
4. Practice session workflow.
5. Tavus conversation integration.
6. Transcript retrieval and assessment display.
7. Learner progress dashboard.
8. Mobile feasibility and evaluation.

Transcript assessment is a POC priority and should remain independent of audio recording support.

## 16. Related Repositories

- Frontend: [ai_articulation_coach_frontend](https://github.com/deolinjaffens/ai_articulation_coach_frontend)
- Backend: [ai_articulation_coach_backend](https://github.com/deolinjaffens/ai_articulation_coach_backend)

## 17. License and Contribution

No license file is currently present, so a license has not yet been specified. No license grant should be inferred until one is added.

Basic contribution guidance:

- Check existing issues and avoid duplicating work.
- Open an issue or discussion for substantial architectural changes.
- Keep pull requests small and reviewable.
- Follow the repository's TypeScript, accessibility, API, and testing conventions.
- Do not add secrets or sensitive data to commits or pull requests.
