# Technical Decisions
# New Year 2027 Experience

**Version:** 1.0  
**Status:** Accepted Baseline  
**Last Updated:** 5 December 2026

## 1. Architecture

### Decision
Use Laravel Monolith Architecture.

### Implementation
- Laravel handles backend, routing, authentication, validation, and business logic.
- Blade handles server-rendered frontend pages.
- Tailwind CSS handles styling.
- JavaScript handles interactive client-side features.
- Vite handles frontend asset compilation.

### Rationale
A monolithic architecture reduces deployment complexity and allows faster implementation within the limited development period.

The codebase must remain modular to support future expansion.

## 2. Frontend

### Decision
Use Blade, Tailwind CSS, and JavaScript.

### Responsibilities
- Blade: page templates and reusable components.
- Tailwind CSS: responsive design system.
- JavaScript: countdown, fireworks, audio controls, and interactive components.
- HTML5 Canvas: particle-based fireworks simulation.

### Constraints
- Avoid unnecessary frontend frameworks.
- Separate JavaScript modules by feature.
- Keep animation processing on the client.
- Respect reduced-motion preferences.

## 3. Backend

### Decision
Use Laravel as the primary backend framework.

### Responsibilities
- Authentication and authorization.
- User profile management.
- Wishes management.
- Resolution management.
- Greeting card data management.
- Admin moderation.
- REST-style endpoints where asynchronous requests are needed.
- Broadcasting and event handling.

## 4. Database

### Decision
Use MySQL.

### Initial Entities
- users
- wishes
- resolutions
- greeting_cards
- card_templates
- moderation_logs
- user_preferences

### Constraints
- Use migrations for schema changes.
- Define foreign keys and indexes.
- Use transactions for operations requiring consistency.
- Avoid storing unnecessary personal information.

## 5. Real-Time Communication

### Decision
Use Laravel Reverb with Laravel Broadcasting.

### Primary Use Cases
- Publishing approved Wishing Wall messages.
- Updating community activity.
- Delivering selected live platform events.

### Constraints
- Private information must never be broadcast to public channels.
- Pending and rejected wishes must not appear publicly.
- Broadcasting failure must not prevent core features from working.
- Reconnection handling must be implemented.

## 6. Queue and Cache

### Decision
Use database queue as the initial default.

Redis is an optional scaling component.

### Rationale
Database queues reduce infrastructure requirements during initial development. Redis can be introduced when traffic and background-job volume justify it.

### Production Requirements
- Queue workers must run persistently.
- Failed jobs must be monitored.
- Long-running jobs must not block HTTP requests.

## 7. Authentication

### Decision
Use Optional Account Architecture.

### Guest Permissions
- Access countdown.
- Use fireworks simulator.
- Control music.
- Read approved public wishes.
- Create and download greeting cards.

### Registered User Permissions
- All guest permissions.
- Create and manage personal wishes.
- Create and manage resolutions.
- Manage profile and preferences.

### Admin Permissions
- Moderate public content.
- Manage users.
- Manage templates and platform content.
- Access administrative statistics.

## 8. Countdown and Time Synchronization

### Decision
Use an absolute target timestamp.

Target:
`2027-01-01T00:00:00+07:00`

Target timezone:
`Asia/Jakarta`

### Implementation
- Backend exposes a server-time synchronization endpoint.
- Browser calculates the remaining duration using a synchronized time reference.
- Periodic synchronization corrects clock drift.
- Countdown does not require an HTTP request every second.
- User-selected timezones affect presentation, not the underlying target instant.

### Post-Target Behavior
When the target is reached:
- Countdown stops.
- Celebration mode becomes active.
- The application never displays a negative countdown.
- Users arriving after midnight immediately receive the celebration experience.

## 9. Fireworks Engine

### Decision
Use HTML5 Canvas and JavaScript.

### Requirements
- Particle-based animation.
- Manual launch using click and touch.
- Automatic fireworks mode.
- Configurable colors and effects.
- Adaptive particle limits.
- Responsive canvas scaling.
- Reduced-motion support.
- Graceful handling of tab visibility changes.

Fireworks animation must not depend on server broadcasting.

## 10. Audio

### Decision
Use browser audio capabilities through JavaScript.

### Requirements
- Audio requires explicit user interaction.
- Users can play, pause, mute, and adjust volume.
- Audio failure must not prevent the celebration experience.
- Only legally usable audio assets may be included.

## 11. Wishing Wall Moderation

### Decision
All newly submitted wishes require moderation before public publication.

### Workflow
1. Registered user submits a wish.
2. The wish receives pending status.
3. Admin reviews the content.
4. Approved wishes become publicly visible.
5. Rejected wishes remain private to the moderation system.
6. Approved wishes can be broadcast through Reverb.

### Security
- Server-side validation.
- Rate limiting.
- Output escaping.
- Moderation logging.
- Authorization checks.

## 12. Deployment

### Decision
Use a production environment capable of running Laravel and persistent background services.

### Required Components
- PHP runtime compatible with the selected Laravel version.
- MySQL.
- Web server.
- Reverb process.
- Queue worker.
- Scheduled task runner.
- HTTPS.
- Process supervision.

Redis is optional for the first deployment.

### Important Constraint
A shared hosting provider that does not permit persistent WebSocket or queue processes may not support the complete real-time architecture.

## 13. Security and Reliability

- Use secure password hashing.
- Protect authenticated routes with middleware.
- Validate all user inputs on the server.
- Apply CSRF protection.
- Prevent XSS and SQL Injection.
- Apply rate limiting to public and authenticated endpoints.
- Avoid exposing sensitive user data.
- Monitor application errors and failed jobs.

## 14. Decision Change Policy

Every significant architectural change must include:
- The previous decision.
- The proposed replacement.
- The reason for the change.
- The impact on existing features.
- Migration and compatibility considerations.

---

**Document Status:** Accepted Baseline  
**Next Review:** Before production deployment.