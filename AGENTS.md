# AGENTS.md — New Year 2027 Experience

## 1. Project Overview

**Project Name:** New Year 2027 Experience  
**Tagline:** Celebrate Every Second  
**Project Type:** Interactive Full-Stack Web Application  
**Architecture:** Laravel Monolith  
**Target Event:** January 1, 2027, 00:00 WIB  
**Timezone:** Asia/Jakarta

New Year 2027 Experience is a festive web platform designed to celebrate the transition from 2026 to 2027 through interactive features, including:

- Live countdown.
- Interactive fireworks.
- Celebration music.
- Midnight celebration.
- User authentication.
- Community Wishing Wall.
- Admin moderation.
- Personal resolutions.
- Greeting card generator.
- World clock.

The project must be developed incrementally according to the priorities and specifications defined in the `docs/` directory.

## 2. Primary Instructions for AI Agents

Before implementing or modifying any feature:

1. Read this file completely.
2. Read the relevant project documentation.
3. Inspect the existing implementation before making changes.
4. Understand the current project structure and coding conventions.
5. Identify dependencies and possible side effects.
6. Implement only the requested scope unless additional changes are necessary.
7. Run appropriate tests and validation after implementation.
8. Report all modified files and test results.

Do not assume that a feature exists merely because it is documented as a planned feature.

Always distinguish between:

- Planned functionality.
- Implemented functionality.
- Tested functionality.
- Production-ready functionality.

## 3. Documentation Priority

The following documents define the project's requirements and implementation guidelines.

| Document | Responsibility |
|---|---|
| `README.md` | Project overview and setup instructions |
| `docs/PRD.md` | Product requirements and feature priorities |
| `docs/TECHNICAL-DECISIONS.md` | Architecture and technical decisions |
| `docs/UX-SPEC.md` | User journeys and UX requirements |
| `docs/DESIGN-SYS.md` | Visual design system |
| `docs/INTERACTION.md` | Interaction behavior and interface states |
| `docs/ACCEPTANCE.md` | Acceptance criteria and testing requirements |

When a requested implementation conflicts with an existing specification:

1. Identify the conflict.
2. Explain its impact.
3. Avoid silently changing an accepted technical decision.
4. Request clarification when the conflict materially changes architecture, security, or product behavior.
5. Update the relevant documentation when a decision is formally changed.

Do not invent requirements that are not supported by the project documentation or explicit user instructions.

## 4. Architecture Rules

The application uses a **Laravel Monolith** architecture.

Follow these principles:

- Laravel handles backend routing, business logic, authentication, authorization, and database access.
- Blade is used for server-rendered application views.
- Tailwind CSS is used for styling.
- JavaScript handles client-side interactions.
- HTML5 Canvas handles fireworks rendering.
- MySQL is the primary relational database.
- Laravel Reverb and Broadcasting support real-time functionality.
- Laravel Queue handles asynchronous work when needed.
- Vite handles frontend asset bundling.

Avoid introducing an additional frontend framework or separate backend service without an explicit architectural decision.

Do not introduce microservices, unnecessary abstraction layers, or additional infrastructure without a clear requirement.

## 5. Development Priorities

Feature implementation must follow the priority defined in `docs/PRD.md`.

### P0 — Must Have

Implement these features first:

1. Countdown.
2. Interactive fireworks.
3. Celebration music.
4. Midnight celebration.
5. Authentication.
6. Basic Wishing Wall.
7. Basic admin moderation.

P0 features must be stable before expanding the project with lower-priority functionality.

### P1 — Should Have

After the P0 baseline is stable:

1. Personal resolutions.
2. Real-time Wishing Wall.
3. User profile.
4. Greeting card generator.
5. Admin statistics.

### P2 — Nice to Have

Implement when core functionality is stable:

1. World clock.
2. Celebration history.
3. Advanced greeting card templates.

Do not prioritize P1 or P2 work over unresolved critical P0 issues.

## 6. Coding Standards

### 6.1 General Principles

- Write readable and maintainable code.
- Prefer simple solutions over unnecessary complexity.
- Follow existing project conventions.
- Use descriptive names for classes, methods, variables, and components.
- Avoid duplicated business logic.
- Keep functions and methods focused.
- Remove unused imports and dead code.
- Avoid unnecessary dependencies.
- Do not introduce placeholder functionality that appears complete but does not work.

### 6.2 Laravel and PHP

- Follow Laravel conventions.
- Use appropriate controllers, models, middleware, requests, and services.
- Use Form Request classes for validation when appropriate.
- Keep controllers focused on HTTP responsibilities.
- Keep business logic in appropriate application services when complexity justifies it.
- Use Eloquent relationships where appropriate.
- Use database transactions for operations that must remain consistent.
- Use migrations for database schema changes.
- Never manually modify production database structure outside the migration process.
- Avoid exposing internal exception details to users.

### 6.3 Blade

- Keep templates organized and reusable.
- Use Blade components for repeated interface elements when appropriate.
- Escape user-generated output by default.
- Avoid putting complex business logic directly in templates.
- Maintain consistency with the established design system.

### 6.4 JavaScript

- Use readable and maintainable JavaScript.
- Avoid unnecessary global variables.
- Handle asynchronous operations and errors explicitly.
- Clean up event listeners and animation loops when appropriate.
- Avoid excessive DOM manipulation.
- Ensure interactive controls have clear states.
- Respect reduced-motion preferences.

### 6.5 CSS and Tailwind CSS

- Follow `docs/DESIGN-SYS.md`.
- Reuse established colors, typography, spacing, and component patterns.
- Avoid inconsistent one-off styling.
- Keep responsive behavior consistent.
- Avoid horizontal overflow.
- Do not introduce a second styling system without approval.

## 7. UI/UX Requirements

All interface changes must follow:

- `docs/UX-SPEC.md`
- `docs/DESIGN-SYS.md`
- `docs/INTERACTION.md`

The application should maintain a festive, modern, responsive, and accessible experience.

Required considerations:

- Mobile-first responsive behavior.
- Consistent visual hierarchy.
- Clear button labels and interaction feedback.
- Loading, empty, success, and error states.
- Visible keyboard focus.
- Readable typography.
- Appropriate contrast.
- Reduced-motion support.
- Touch-friendly controls.

Do not remove established interface elements or alter the overall visual identity without a clear reason.

## 8. Countdown and Time Handling

The countdown is a critical feature.

The target instant is:

`2027-01-01T00:00:00+07:00`

The timezone is:

`Asia/Jakarta`

Rules:

1. Server time is the authoritative reference.
2. The browser updates the display locally every second.
3. Do not send a network request every second.
4. Synchronize periodically and when the browser tab becomes active again.
5. Account for device clock differences.
6. Never display negative countdown values.
7. Handle users arriving after midnight.
8. Transition to celebration state when the target is reached.
9. Make the transition safe against duplicate execution.
10. Keep time-related logic testable using controlled or simulated time.

Do not rely exclusively on the user's device clock.

## 9. Fireworks and Animation

Fireworks must use HTML5 Canvas.

Implementation guidelines:

- Use `requestAnimationFrame`.
- Apply a reasonable particle limit.
- Avoid unbounded object creation.
- Resize Canvas correctly.
- Clean up animation loops when the component is no longer active.
- Support manual and automatic interaction modes.
- Respect `prefers-reduced-motion`.
- Avoid blocking the main interface.
- Provide graceful handling when Canvas is unavailable.

Visual effects must not compromise application usability.

## 10. Audio Requirements

Audio must follow these rules:

- Never autoplay audio before explicit user interaction.
- Provide clear play and pause controls.
- Provide appropriate loading and error states.
- Handle unavailable audio assets gracefully.
- Allow users to continue using the application without audio.
- Respect user preferences.

Do not bypass browser autoplay restrictions.

## 11. Authentication and Authorization

Security rules:

- Validate authentication on the backend.
- Protect private routes using appropriate middleware.
- Check authorization for sensitive operations.
- Never rely solely on frontend visibility to enforce permissions.
- Use secure password hashing.
- Protect authenticated forms against CSRF.
- Do not expose passwords, tokens, or secrets.
- Ensure users cannot modify another user's private data.

### User Roles

**Guest**
- Can access public celebration features.
- Can view approved wishes.
- Cannot submit wishes.
- Cannot manage private resolutions or profiles.

**Registered User**
- Can access public features.
- Can submit wishes.
- Can manage personal resolutions.
- Can manage their own profile.

**Admin**
- Can moderate wishes.
- Can access authorized administrative functionality.
- Can manage content according to defined permissions.

Any role or permission changes must remain consistent with the project specifications.

## 12. Wishing Wall Rules

The Wishing Wall is a moderated public feature.

Required rules:

1. Newly submitted wishes start with `pending` status.
2. Pending wishes must not appear publicly.
3. Rejected wishes must not appear publicly.
4. Only approved wishes may be displayed.
5. Only authorized admins may moderate wishes.
6. Validate all submitted content on the backend.
7. Escape user-generated content when rendered.
8. Apply appropriate spam and rate-limit protections.
9. Ensure real-time events only expose approved content.

Do not bypass moderation to make newly submitted wishes appear immediately.

## 13. Database Rules

- Use migrations for schema changes.
- Use appropriate foreign keys and indexes.
- Define relationships clearly.
- Use appropriate database constraints.
- Avoid unnecessary duplication.
- Protect data ownership.
- Use transactions when multiple related operations must succeed together.
- Do not delete existing user data without explicit authorization.
- Do not reset or refresh a database containing valuable data without explicit confirmation.

Database migrations must be reviewed before execution in production.

## 14. Real-time and Queue Rules

Laravel Reverb and Broadcasting are supporting services, not dependencies that should make the entire application unavailable.

Requirements:

- Broadcast only authorized public information.
- Do not expose pending or rejected wishes.
- Handle connection failures.
- Provide HTTP fallback where applicable.
- Support reconnection when the connection becomes available.
- Ensure event handling does not duplicate critical actions.
- Keep the core countdown and celebration usable without Reverb.

Queue workers must be configured and monitored in environments that require asynchronous processing.

## 15. Security Requirements

Every implementation must consider:

- Backend input validation.
- XSS prevention.
- CSRF protection.
- SQL injection prevention.
- Authentication and authorization.
- Rate limiting.
- Secure session handling.
- Protection of private information.
- Safe file handling when uploads are introduced.
- Secure environment configuration.

Never:

- Commit `.env` files containing secrets.
- Hardcode production credentials.
- Expose API keys or private tokens.
- Disable security middleware to bypass implementation problems.
- Trust user input without validation.
- Render user content as trusted HTML without an explicit security review.

Follow `SECURITY.md` when that document is available and keep it consistent with these baseline requirements.

## 16. Testing Requirements

Before reporting a feature as complete:

1. Run relevant automated tests.
2. Run appropriate PHP syntax checks when PHP files are modified.
3. Run frontend build or validation when frontend assets are modified.
4. Test the relevant user flow.
5. Verify authorization behavior when access control changes.
6. Verify responsive behavior for interface changes.
7. Check logs for unexpected errors.
8. Report tests that could not be executed.

Use the project's existing testing tools and conventions.

Do not claim that tests passed if they were not executed.

Do not remove or weaken existing tests merely to make a build pass.

Refer to `docs/ACCEPTANCE.md` for detailed acceptance criteria.

## 17. Git and Change Management

Follow these Git practices:

- Use descriptive commit messages.
- Keep changes focused.
- Avoid committing unrelated files.
- Do not commit `.env`, `vendor/`, or `node_modules/`.
- Do not overwrite unrelated user changes.
- Inspect `git status` before making commits.
- Review the diff before committing.
- Keep documentation synchronized with implementation.

Suggested commit message conventions:

| Type | Example |
|---|---|
| feat | `feat: implement countdown component` |
| fix | `fix: correct countdown synchronization` |
| docs | `docs: update technical decisions` |
| refactor | `refactor: simplify wish moderation service` |
| test | `test: add countdown feature tests` |
| chore | `chore: configure frontend build` |

Never run destructive Git commands such as `git reset --hard`, `git clean -fd`, or force-push without explicit user authorization.

## 18. AI Agent Workflow

For every implementation task, follow this workflow:

### Step 1 — Understand

- Read the task.
- Identify affected features.
- Read relevant documentation.
- Inspect existing code.

### Step 2 — Plan

- Identify files to create or modify.
- Identify dependencies.
- Identify security and compatibility considerations.
- Define expected test coverage.

### Step 3 — Implement

- Make focused changes.
- Follow existing conventions.
- Preserve unrelated user work.
- Update documentation when necessary.

### Step 4 — Validate

- Run relevant tests.
- Check syntax and build output.
- Inspect application behavior.
- Review the final diff.

### Step 5 — Report

Summarize:

- What was implemented.
- Which files changed.
- Which tests were executed.
- Test results.
- Known limitations.
- Any required next steps.

Do not claim that a feature is production-ready without the necessary validation.

## 19. Scope Control

AI agents must not independently:

- Change the approved architecture.
- Replace the selected technology stack.
- Change the target celebration time.
- Remove required user roles.
- Bypass Wishing Wall moderation.
- Introduce public exposure of private user data.
- Add unnecessary paid services.
- Introduce major dependencies without justification.
- Perform destructive database operations.
- Deploy to production without explicit authorization.

When an implementation decision materially affects product behavior, security, data, or architecture, explain the options and obtain approval before proceeding.

## 20. Definition of Done

A task is complete when:

- The implementation matches the requested scope.
- Relevant project specifications are followed.
- Security and authorization requirements are satisfied.
- Relevant tests have been executed.
- No known critical regression remains.
- Documentation is updated where necessary.
- Changes are summarized accurately.
- Remaining limitations are disclosed.

A successful code edit alone does not mean the feature is complete.

---

**End of AGENTS.md**