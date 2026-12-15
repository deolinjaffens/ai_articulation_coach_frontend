# AI Articulation Coach — Frontend

## Project overview
The frontend delivers the web-first learner experience for the AI Articulation Coach proof of concept: test-user login, exercise selection, device checks, live Tavus conversation controls, session status, and transcript-based assessment results. Web is the primary delivery target; mobile work is feasibility-only.

## Repository responsibilities
- This repository owns **POC-06 Frontend learner experience** and **POC-07 Mobile feasibility**.
- The backend repository owns shared architecture and **POC-01 through POC-05**, plus **POC-08 Testing and evaluation**.
- Frontend integration depends on backend authentication, exercise/session APIs, secure Tavus conversation join details, and assessment retrieval.

## Technology stack
- Next.js and TypeScript
- Tavus React UI for the live avatar/conversation experience
- Backend: Java 21, Spring Boot, PostgreSQL, and Flyway
- Assessment: OpenAI-based and transcript-first; audio feasibility must not block transcript assessment
- Recording policy: off; do not request or persist conversation recordings

## Related repositories and project
- Backend: [ai_articulation_coach_backend](https://github.com/deolinjaffens/ai_articulation_coach_backend)
- GitHub Projects workspace: [deolinjaffens Projects](https://github.com/users/deolinjaffens/projects) — the unified **AI Articulation Coach – POC** board is pending creation because this session lacks Projects access. Replace this with the board URL when created.

## Local development
This repository currently contains only its README and `.gitignore`; there is no package manifest or application source from which to verify a run command. Once the frontend scaffold is committed, use its declared Node.js version and package scripts (expected to include the standard Next.js development command). Keep API credentials and local secrets out of source control.

## Project management
The two repositories share POC task identifiers **POC-001 through POC-078**. Each identifier has one implementation issue in the repository responsible for that work, and each issue links to its canonical epic. Backend owns POC-01–05 and POC-08; this repository owns POC-06 and POC-07. Cross-repository blockers are linked directly in issue descriptions; shared work has one primary issue and links to participating implementation issues. Use the `frontend`, `backend`, `shared`, `P0`, `P1`, and `testing` labels consistently. Mobile feasibility must not delay web delivery, and transcript assessment must work independently of audio feasibility.
