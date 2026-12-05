# SECURITY.md — New Year 2027 Experience

**Project:** New Year 2027 Experience  
**Tagline:** Celebrate Every Second  
**Document Type:** Application Security Policy  
**Version:** 1.0  
**Status:** Accepted Baseline

---

## 1. Purpose

This document defines the security requirements, policies, and development practices for New Year 2027 Experience.

The purpose is to protect:
- User accounts and authentication credentials.
- Personal information and profile data.
- Private resolutions and user-owned content.
- Wishing Wall submissions and moderation activities.
- Application infrastructure, database, and communication channels.
- Administrative functionality and access privileges.

This document applies throughout development, testing, deployment, and maintenance.

All implementation decisions must remain consistent with `PRD.md`, `TECHNICAL-DECISIONS.md`, `AGENTS.md`, and other project documentation.

## 2. Security Principles

The project follows these principles:

1. **Secure by default:** Security controls must be enabled by default.
2. **Least privilege:** Users receive only the permissions necessary for their roles.
3. **Server-side enforcement:** Authorization and validation must never depend exclusively on frontend controls.
4. **Data minimization:** Collect and expose only the information necessary for each feature.
5. **Defense in depth:** Apply multiple security controls rather than relying on a single mechanism.
6. **Privacy by design:** Private user information must not become publicly accessible.
7. **Fail securely:** Errors and unexpected conditions must not expose sensitive information.
8. **Accountability:** Important administrative and moderation activities should be auditable.

## 3. Data Classification

Application data must be handled according to its sensitivity.

| Classification | Examples | Requirements |
|---|---|---|
| Public | Approved wishes, public celebration content | May be displayed publicly |
| Internal | Application configuration and operational metadata | Accessible only to authorized personnel |
| Private | User profiles, private resolutions, account information | Restricted to authorized users |
| Sensitive | Password hashes, session identifiers, application secrets | Strictly protected; never exposed publicly |

### 3.1 Public Data

Only content explicitly approved for public display may appear on the Wishing Wall.

Pending and rejected wishes must never be displayed publicly or distributed through public real-time events.

### 3.2 Private Data

Private resolutions and account-related information must only be accessible to their authorized owners and permitted administrators.

The application must not expose private information through public APIs, frontend source code, logs, or real-time events.

### 3.3 Application Secrets

Secrets include:
- Database credentials.
- Application encryption keys.
- Broadcasting credentials.
- Mail service credentials.
- Third-party API keys.
- Other authentication tokens.

Secrets must never be committed to Git or exposed in frontend assets.

## 4. Authentication and Session Security

The application must use Laravel's established authentication mechanisms.

Requirements:

- Passwords must be securely hashed using Laravel-supported password hashing.
- Plain-text passwords must never be stored.
- Password confirmation and validation must be implemented where appropriate.
- Authentication endpoints must have reasonable rate limits.
- Session identifiers must be regenerated after successful authentication.
- Logout must invalidate the active session.
- Password reset tokens must be handled securely and expire appropriately.
- Authentication errors must not unnecessarily reveal whether an account exists.

### 4.1 Session Configuration

Production environments must:
- Use HTTPS.
- Enable secure session cookies.
- Use HTTP-only cookies.
- Configure an appropriate SameSite policy.
- Use secure session expiration settings.
- Avoid exposing session identifiers through URLs or frontend logs.

Guests must be able to use public countdown and celebration features without being forced to register.

## 5. Authorization and Role Management

Access control must be enforced on the server side through Laravel middleware, policies, gates, or equivalent authorization mechanisms.

### 5.1 Guest

Guests may:
- View the countdown.
- Use public fireworks interactions.
- Access public celebration features.
- View approved Wishing Wall content.
- Access other explicitly public features.

Guests must not access private resolutions, administrative functionality, or protected user information.

### 5.2 Registered User

Registered users may:
- Manage their own profile.
- Submit wishes.
- Manage their own private resolutions.
- Access other authorized account features.

Users must not modify or delete content owned by another user unless explicitly authorized by an applicable policy.

### 5.3 Administrator

Administrators may access authorized administrative functionality, including:
- Wishing Wall moderation.
- User management where applicable.
- Application statistics.
- Administrative configuration.

Administrative access must be restricted to authorized accounts.

### 5.4 Authorization Requirements

- Never rely solely on hidden buttons or frontend route protection.
- Validate ownership before updating or deleting user-owned resources.
- Protect administrative routes with appropriate middleware.
- Test unauthorized access attempts.
- Apply role changes only through authorized operations.

## 6. Input Validation and Output Security

All user input must be validated on the backend.

Requirements:

- Use Laravel Form Requests or equivalent validation mechanisms.
- Validate required fields, data types, lengths, and allowed values.
- Reject unexpected or invalid input.
- Use Eloquent ORM or parameterized database queries.
- Avoid constructing SQL queries through unsafe string concatenation.
- Use Laravel's Blade escaping mechanisms for user-generated content.
- Avoid rendering untrusted content as raw HTML.
- Sanitize content when rich-text functionality is intentionally introduced.

Frontend validation may improve usability but must never replace backend validation.

## 7. Wishing Wall Security

The Wishing Wall is a public-facing feature and requires additional protection.

### 7.1 Submission Rules

- New wishes must have a default status of `pending`.
- Users must not be able to assign themselves an `approved` status.
- Submission ownership must be determined by the authenticated server-side identity where applicable.
- Wish content must be validated for length and allowed format.
- Submission endpoints must use rate limiting.

### 7.2 Moderation Rules

- Only authorized administrators may approve or reject wishes.
- Pending wishes must not appear in public listings.
- Rejected wishes must not appear in public listings.
- Only approved wishes may be broadcast through public real-time channels.
- Moderation actions should record the responsible administrator and relevant timestamps.

### 7.3 Abuse Prevention

The application should implement:
- Rate limits for wish submissions.
- Duplicate or spam detection where appropriate.
- Input length restrictions.
- Appropriate moderation workflows.
- Abuse reporting or blocking mechanisms when needed.

## 8. Real-Time Broadcasting Security

Laravel Reverb and Laravel Broadcasting must follow the application's authorization rules.

Requirements:

- Public channels may only distribute information intended for public access.
- Private and presence channels must use server-side authorization.
- Broadcasting credentials must remain server-side.
- Event payloads must contain only necessary information.
- Private resolutions and account information must never be included in public events.
- Pending and rejected wishes must never be broadcast publicly.
- Sensitive authentication tokens and session information must never appear in event payloads.

If Reverb is unavailable, the application must preserve its core HTTP functionality and use an appropriate fallback where implemented.

## 9. API and Request Protection

All application endpoints must enforce appropriate request protections.

Requirements:

- Use Laravel CSRF protection for applicable state-changing web requests.
- Apply authentication middleware to protected endpoints.
- Apply authorization checks to sensitive operations.
- Use rate limiting for authentication, submission, and other abuse-prone endpoints.
- Validate request methods and input payloads.
- Return appropriate HTTP status codes.
- Avoid exposing stack traces, SQL queries, or internal implementation details in production responses.

## 10. File Upload Security

If file upload functionality is introduced in future features, the following requirements apply:

- Validate file type and size on the server.
- Do not trust the original filename or client-provided MIME type.
- Generate safe filenames.
- Restrict executable file uploads.
- Store private files outside publicly accessible directories where appropriate.
- Apply authorization checks before serving protected files.
- Consider malware scanning when the deployment environment supports it.

No file upload feature should bypass these requirements.

## 11. Environment and Secret Management

The application must use environment variables for environment-specific configuration.

Requirements:

- Store production secrets in protected environment configuration.
- Never commit `.env` files.
- Maintain `.env.example` using placeholder values only.
- Never include real credentials in documentation or source code.
- Restrict access to production environment files.
- Rotate credentials immediately if they are exposed.
- Use separate credentials for development, testing, and production.

The `.gitignore` file must continue excluding `.env` and other sensitive local files.

## 12. HTTPS and Security Headers

Production deployments must use HTTPS.

Where supported by the hosting environment, configure appropriate HTTP security headers, including:

- Content-Security-Policy (CSP).
- Strict-Transport-Security (HSTS).
- X-Content-Type-Options.
- Referrer-Policy.
- Appropriate frame restrictions through CSP or equivalent controls.

Security headers must be tested against application functionality before enforcement.

Do not enable HSTS until HTTPS is correctly configured for the production domain.

## 13. Database Security

Database access must follow least-privilege principles.

Requirements:

- Use dedicated database credentials for the application.
- Avoid using database root accounts in production.
- Protect database credentials.
- Use migrations to manage schema changes.
- Validate data before persistence.
- Prevent unauthorized database operations through application authorization.
- Maintain regular database backups.
- Restrict backup access and protect backup files.

Database backups must not be publicly accessible.

## 14. Logging and Audit Trail

The application should maintain logs for important operational and security events.

Examples:
- Authentication failures.
- Suspicious repeated requests.
- Unauthorized access attempts.
- Administrative actions.
- Wish moderation activities.
- Critical application failures.

Logs must not contain:
- Plain-text passwords.
- Application secrets.
- Session identifiers.
- Authentication tokens.
- Unnecessary private user information.

Administrative and moderation activities should include enough information to support accountability and investigation.

Production error messages must not expose internal stack traces to end users.

## 15. Dependency Security

The project must periodically review its dependencies.

Recommended checks:

```bash
composer audit
npm audit
```

Development requirements:

- Use maintained and trusted dependencies.
- Review security advisories before upgrading critical packages.
- Remove unused dependencies.
- Apply security updates in a timely manner.
- Test application functionality after dependency upgrades.
- Avoid installing packages from untrusted sources.

Dependency updates must not silently introduce incompatible architectural changes.

## 16. Application Security Testing

Security testing must be part of the development workflow.

The following scenarios should be covered:

| Test Area | Expected Result |
|---|---|
| Guest accessing private pages | Access denied |
| User accessing another user's private data | Access denied |
| User accessing admin routes | Access denied |
| Unauthorized wish approval | Access denied |
| Invalid wish submission | Rejected by validation |
| Excessive wish submissions | Rate limited |
| Unescaped user content | Rendered safely |
| Invalid CSRF request | Rejected where CSRF protection applies |
| Pending wish in public listing | Not displayed |
| Pending wish in public broadcast | Not broadcast |
| Exposed production error | Internal details not revealed |

Automated tests should cover authentication, authorization, validation, and moderation rules.

Security testing must be repeated after significant changes to authentication, permissions, database access, or broadcasting.

## 17. Backup and Recovery

Production environments should maintain regular backups of:
- Application databases.
- Important uploaded files, if applicable.
- Essential deployment configuration.

Requirements:

- Restrict backup access.
- Store backups separately from the primary application environment where practical.
- Protect backups against unauthorized access.
- Establish a recovery procedure.
- Test restoration periodically.

A backup that has never been tested must not be assumed to be recoverable.

## 18. Security Incident Response

When a potential security incident is identified, follow these steps:

1. **Identify:** Determine the suspected vulnerability or incident.
2. **Contain:** Restrict affected functionality or access where necessary.
3. **Preserve evidence:** Keep relevant logs and investigation information.
4. **Assess:** Determine affected systems, accounts, and data.
5. **Remediate:** Patch the vulnerability and rotate exposed credentials.
6. **Recover:** Restore affected services safely.
7. **Review:** Identify the root cause and improve preventive controls.
8. **Notify:** Inform affected parties and follow applicable legal or contractual notification requirements where relevant.

Do not delete relevant evidence before the incident has been properly investigated.

## 19. Vulnerability Reporting

Security vulnerabilities should not be disclosed publicly before the project maintainer has had a reasonable opportunity to investigate and address them.

Report suspected vulnerabilities privately to the repository owner or through an available private security reporting mechanism.

Reports should include:
- A brief vulnerability description.
- Affected feature or component.
- Reproduction steps, if safe to provide.
- Potential impact.
- Suggested remediation, if known.

Avoid including real user credentials, private information, or production secrets in vulnerability reports.

## 20. Secure Development Checklist

Before merging or releasing a significant feature, verify the following:

- [ ] Backend validation is implemented.
- [ ] Authentication requirements are enforced.
- [ ] Authorization rules are implemented server-side.
- [ ] User-owned resources have ownership checks.
- [ ] User-generated content is safely rendered.
- [ ] Database queries use safe mechanisms.
- [ ] Sensitive data is not exposed through responses or logs.
- [ ] Rate limiting is applied where appropriate.
- [ ] Public broadcasting contains only approved public information.
- [ ] Secrets are not committed to Git.
- [ ] Relevant automated tests pass.
- [ ] Production error handling does not expose internal details.
- [ ] Documentation is updated when security decisions change.

## 21. Policy Maintenance

This document is an evolving security baseline.

It must be reviewed when:
- Authentication architecture changes.
- New user roles or permissions are introduced.
- New public-facing features are added.
- File upload functionality is introduced.
- Broadcasting architecture changes.
- Production infrastructure changes.
- A security incident reveals gaps in existing controls.

Any changes must remain consistent with the project's technical decisions and acceptance criteria.

---

**Final Principle**

Security is a continuous responsibility throughout the development lifecycle of New Year 2027 Experience. Every new feature must be evaluated for its impact on user privacy, application integrity, and system availability.

This document defines project security requirements; it does not constitute a security certification or guarantee that the application is free from vulnerabilities.