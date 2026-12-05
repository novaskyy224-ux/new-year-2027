# DEPLOYMENT.md — New Year 2027 Experience

**Project:** New Year 2027 Experience  
**Tagline:** Celebrate Every Second  
**Document Type:** Deployment and Operations Guide  
**Version:** 1.0  
**Status:** Initial Deployment Baseline

---

## 1. Purpose

This document defines the deployment procedures and operational requirements for New Year 2027 Experience.

It covers:

- Local development environment.
- Production server preparation.
- Laravel application configuration.
- Database setup and migration.
- Frontend asset compilation.
- HTTPS and domain configuration.
- Queue workers and scheduled tasks.
- Laravel Reverb and real-time broadcasting.
- Backup, monitoring, troubleshooting, and rollback.

This document describes the intended deployment baseline. Commands and configuration must be adjusted to the actual Laravel version, hosting environment, and dependencies used during implementation.

Refer to the following documents for related requirements:

- `PRD.md`
- `TECHNICAL-DECISIONS.md`
- `UX-SPEC.md`
- `DESIGN-SYS.md`
- `INTERACTION.md`
- `ACCEPTANCE.md`
- `../SECURITY.md`
- `../AGENTS.md`

## 2. Deployment Environments

The project uses two primary environments.

| Environment | Purpose | Configuration |
|---|---|---|
| Local Development | Feature implementation and testing | Laragon, PHP, Composer, Node.js, MySQL |
| Production | Public application access | Linux server or compatible hosting, HTTPS, database, application services |

### 2.1 Local Development

Local development is intended for implementation, debugging, and testing.

Recommended environment:

- Windows.
- Laragon.
- PHP version compatible with the selected Laravel release.
- Composer.
- Node.js and npm.
- MySQL or MariaDB compatible with Laravel.
- Git.
- Code editor such as Visual Studio Code.

Project location:

```text
D:\laragon\www\new-year-2027
```

### 2.2 Production

Production must provide:

- A supported PHP runtime.
- Composer dependencies installed for production.
- A compatible MySQL or MariaDB database.
- A web server such as Nginx or Apache.
- HTTPS.
- Persistent application storage.
- Appropriate file permissions.
- A process manager for long-running workers when required.
- A compatible Node.js environment for building frontend assets, or prebuilt assets supplied during deployment.

For full real-time functionality, production must additionally support Laravel Reverb or an equivalent compatible broadcasting service.

## 3. Deployment Architecture

The intended production architecture is a Laravel Monolith.

```text
                  Users / Browsers
                         |
                       HTTPS
                         |
                  Nginx / Apache
                         |
                    Laravel App
                         |
          +--------------+--------------+
          |              |              |
        MySQL        Queue Worker    Scheduler
          |              |              |
          |          Background       Scheduled
          |            Jobs             Tasks
          |
     Application Data

                  Laravel Reverb
                         |
                  WebSocket Clients
                         |
                  Real-Time Events
```

### 3.1 Core Components

| Component | Responsibility |
|---|---|
| Laravel | Backend application and business logic |
| Blade | Server-rendered interface |
| Tailwind CSS | Styling and responsive design |
| JavaScript | Client-side interactions |
| Vite | Frontend asset compilation |
| MySQL | Persistent application data |
| Queue Worker | Background job processing |
| Scheduler | Periodic application tasks |
| Laravel Reverb | Real-time broadcasting |
| Web Server | HTTP and HTTPS requests |

### 3.2 Service Independence

The countdown and core HTTP application must remain functional if Reverb or queue services become unavailable.

Real-time features should use an appropriate fallback when implemented, such as refreshing public data through HTTP.

Do not make essential countdown functionality dependent on a successful WebSocket connection.

## 4. Local Development Setup

### 4.1 Clone the Repository

```powershell
cd D:\laragon\www

git clone https://github.com/novaskyy224-ux/new-year-2027.git

cd new-year-2027
```

If the repository is already available locally:

```powershell
cd D:\laragon\www\new-year-2027

git pull origin main
```

### 4.2 Install PHP Dependencies

```powershell
composer install
```

Use the PHP version required by the actual Laravel project and its dependencies.

### 4.3 Configure Environment

Create the local environment file:

```powershell
Copy-Item .env.example .env
```

Generate the application key if it has not already been generated:

```powershell
php artisan key:generate
```

Never overwrite an existing environment key in an environment containing encrypted application data without understanding the consequences.

### 4.4 Configure Database

Create a local database through Laragon or a database management tool.

Example database name:

```text
new_year_2027
```

Configure `.env`:

```dotenv
APP_NAME="New Year 2027 Experience"
APP_ENV=local
APP_DEBUG=true
APP_URL=http://new-year-2027.test
APP_TIMEZONE=Asia/Jakarta

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=new_year_2027
DB_USERNAME=root
DB_PASSWORD=
```

Database credentials above are examples for a local Laragon environment only.

Do not reuse local database credentials in production.

### 4.5 Run Database Migrations

```powershell
php artisan migrate
```

Only use seeders when they are available and appropriate for the development environment.

```powershell
php artisan db:seed
```

Do not run development seeders containing test data in production without reviewing their behavior.

### 4.6 Install Frontend Dependencies

```powershell
npm install
```

Build assets for development:

```powershell
npm run dev
```

Alternatively, run the production asset build:

```powershell
npm run build
```

The selected Vite configuration must match the actual project setup.

### 4.7 Run the Application

```powershell
php artisan serve
```

Open the local URL displayed by Laravel, commonly:

```text
http://127.0.0.1:8000
```

If using Laragon virtual hosts, access the configured local domain instead.

### 4.8 Local Development Checklist

- [ ] PHP version is compatible.
- [ ] Composer dependencies are installed.
- [ ] `.env` exists and is configured.
- [ ] Application key is generated.
- [ ] Database exists and is accessible.
- [ ] Migrations execute successfully.
- [ ] Frontend dependencies are installed.
- [ ] Vite assets compile successfully.
- [ ] Application loads in the browser.
- [ ] No unexpected application errors appear.

## 5. Production Server Requirements

Before deploying, verify the following requirements.

### 5.1 Runtime Requirements

- PHP version supported by the selected Laravel release.
- Required PHP extensions.
- Composer.
- Compatible MySQL or MariaDB.
- Node.js and npm for building frontend assets, unless prebuilt assets are deployed.
- A supported web server.
- HTTPS certificate.
- Writable Laravel storage and cache directories.

Verify runtime versions:

```bash
php -v
composer --version
node -v
npm -v
```

Check installed PHP extensions:

```bash
php -m
```

Consult the actual Laravel release documentation for required PHP extensions.

### 5.2 Web Server Requirements

The web server document root must point to Laravel's `public/` directory.

Never expose the project root, `.env`, source code, or private storage directories through the public web server.

## 6. Production Deployment Procedure

### 6.1 Prepare the Application

Clone the repository on the production server:

```bash
git clone https://github.com/novaskyy224-ux/new-year-2027.git
```

Enter the project directory:

```bash
cd new-year-2027
```

For subsequent deployments:

```bash
git pull origin main
```

For production, prefer deploying a reviewed release or specific commit rather than automatically deploying every unreviewed change on `main`.

### 6.2 Install Production Dependencies

```bash
composer install --no-dev --optimize-autoloader
```

Do not install development-only dependencies in production.

### 6.3 Configure Production Environment

Create and configure `.env` securely.

Example:

```dotenv
APP_NAME="New Year 2027 Experience"
APP_ENV=production
APP_DEBUG=false
APP_URL=https://your-domain.example
APP_TIMEZONE=Asia/Jakarta

LOG_CHANNEL=stack
LOG_LEVEL=warning

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=production_database
DB_USERNAME=production_user
DB_PASSWORD=replace_with_secure_password

QUEUE_CONNECTION=database
```

The domain and database values above are placeholders.

Additional broadcasting, mail, cache, and session configuration must be supplied according to the services actually enabled.

Important requirements:

- `APP_DEBUG` must be `false`.
- Production secrets must not be committed to Git.
- Use secure database credentials.
- Configure the correct application URL.
- Use HTTPS.
- Protect `.env` from public access.

### 6.4 Generate Application Key

For a new production installation:

```bash
php artisan key:generate
```

For an existing production installation, preserve the existing `APP_KEY`.

Changing the application key can invalidate encrypted data and existing sessions.

### 6.5 Build Frontend Assets

Install frontend dependencies:

```bash
npm ci
```

Build production assets:

```bash
npm run build
```

The generated assets must be available under the configured public build directory.

If frontend assets are built in a separate CI environment, deploy the generated build output together with the application.

### 6.6 Run Database Migrations

Before migration:

1. Confirm the database connection.
2. Verify a recent backup exists.
3. Review pending migration files.
4. Confirm the migration is compatible with the currently deployed application.

Run:

```bash
php artisan migrate --force
```

Production migrations must be reviewed before execution.

Avoid destructive database operations during routine deployments.

### 6.7 Optimize the Application

After configuration and migration:

```bash
php artisan optimize
```

If configuration or application changes require cache refresh:

```bash
php artisan optimize:clear
php artisan optimize
```

Run cache-clearing commands deliberately and understand their operational impact.

### 6.8 Set File Permissions

The Laravel application must be able to write to:

```text
storage/
bootstrap/cache/
```

Set ownership and permissions according to the web server user and deployment model.

Avoid using unrestricted permissions such as `777`.

### 6.9 Configure Web Server

Configure the web server to:

- Serve the Laravel `public/` directory.
- Forward PHP requests to the correct PHP runtime.
- Support HTTPS.
- Deny access to sensitive files.
- Serve generated frontend assets correctly.
- Apply suitable request and upload size limits.

The application must not expose:

```text
.env
.git/
vendor/
storage/
bootstrap/
```

through public HTTP access.

## 7. Countdown Configuration

The countdown must target the following instant:

```text
2027-01-01T00:00:00+07:00
```

Timezone:

```text
Asia/Jakarta
```

### 7.1 Time Synchronization

The countdown should use a backend server-time endpoint to establish a reliable time reference.

Requirements:

- The backend provides the current server time.
- The browser calculates the countdown locally.
- Periodic synchronization corrects clock drift.
- The browser must not send a backend request every second.
- Hidden tabs must recover correctly when visible again.
- Late visitors must see the correct post-midnight state.
- The countdown must never display negative values.

### 7.2 Server Time

Production servers should use reliable time synchronization, such as NTP or the hosting provider's time synchronization service.

Configure the application timezone as `Asia/Jakarta` where appropriate.

Do not assume the browser's local clock is authoritative.

### 7.3 Midnight Transition

At the target instant, the application should transition into the celebration state.

The transition must not depend solely on a visitor remaining connected until midnight.

Visitors opening the website after the target instant must still see the correct celebration experience.

## 8. Queue Worker Configuration

The project initially uses the database queue driver.

Queue workers are required for background jobs that are dispatched through Laravel queues.

### 8.1 Database Queue Preparation

When using Laravel's database queue, ensure the required queue tables exist.

Follow the migration commands appropriate for the installed Laravel version.

Run migrations before starting workers.

### 8.2 Start Queue Worker

For manual testing:

```bash
php artisan queue:work
```

Production workers must run as managed background processes.

Recommended process management options include:

- Supervisor.
- systemd.
- A managed hosting process manager.
- A compatible container orchestration platform.

The worker must restart automatically when it exits unexpectedly.

### 8.3 Worker Restart After Deployment

After deploying code changes:

```bash
php artisan queue:restart
```

The process manager should ensure replacement workers start correctly.

### 8.4 Queue Monitoring

Monitor:
- Worker availability.
- Failed jobs.
- Job execution time.
- Queue backlog.
- Repeated job failures.

Review failed jobs when necessary:

```bash
php artisan queue:failed
```

The exact commands may differ depending on the Laravel version and queue driver.

## 9. Laravel Reverb Deployment

Laravel Reverb provides the intended real-time broadcasting infrastructure.

Reverb requires a persistent process and a compatible WebSocket connection path.

### 9.1 Configuration

Configure broadcasting and Reverb credentials through protected environment variables.

Never expose server-side secrets in frontend assets.

The browser should receive only the public connection information required by the broadcasting client.

### 9.2 Start Reverb

The typical command is:

```bash
php artisan reverb:start
```

Confirm the command and options against the installed Laravel Reverb version.

### 9.3 Process Management

Production Reverb processes must be managed by a persistent process manager.

Requirements:

- Automatic restart after failure.
- Controlled startup and shutdown.
- Appropriate process permissions.
- Monitoring and logging.
- Resource limits where necessary.

### 9.4 WebSocket Proxy

The web server or reverse proxy must support WebSocket upgrade requests.

Configure:
- The appropriate WebSocket route.
- Correct upstream host and port.
- Connection upgrade headers.
- TLS termination where required.
- Appropriate connection timeout settings.

Do not expose internal service ports unnecessarily.

### 9.5 Reverb Failure Handling

If Reverb is unavailable:

- The main website must remain accessible.
- Countdown functionality must continue.
- HTTP-based features must remain usable where possible.
- The frontend should communicate connection status appropriately.
- Real-time content should recover through reconnection or an appropriate HTTP fallback.

## 10. Scheduler Configuration

Laravel's scheduler is used for periodic application tasks where required.

Examples may include:

- Periodic cleanup.
- Scheduled maintenance.
- Expired data cleanup.
- Operational notifications.

The scheduler must not be responsible for updating the countdown every second.

### 10.1 Linux Cron

A typical Laravel scheduler cron entry is:

```cron
* * * * * cd /path/to/new-year-2027 && php artisan schedule:run >> /dev/null 2>&1
```

Replace the path with the actual production application directory.

Configure the cron entry under the appropriate deployment user.

### 10.2 Scheduler Verification

Verify:
- Cron is active.
- The correct PHP executable is used.
- The application directory is correct.
- Scheduled commands execute successfully.
- Logs are available for investigation.

## 11. HTTPS and Domain Configuration

Production must use HTTPS.

Before public launch:

- Configure the production domain.
- Point DNS records to the hosting environment.
- Install a valid TLS certificate.
- Redirect HTTP traffic to HTTPS.
- Verify secure session cookies.
- Configure secure WebSocket connections where applicable.
- Confirm application URLs use HTTPS.

When HTTPS is enabled, the browser should connect to the WebSocket endpoint through the appropriate secure WebSocket protocol.

Do not launch with exposed credentials or insecure production endpoints.

## 12. Storage and File Management

Laravel storage must be configured according to the actual application features.

If public file storage is introduced, review whether a symbolic link is necessary:

```bash
php artisan storage:link
```

Private files must not be exposed through public storage without authorization.

Uploaded files must follow the requirements in `SECURITY.md`.

## 13. Backup and Recovery

Production data must be backed up regularly.

### 13.1 Backup Scope

Back up:
- Production database.
- Important uploaded files, if applicable.
- Essential deployment configuration.
- Other persistent application data.

Never include publicly accessible backup files in the website document root.

### 13.2 Database Backup Example

For MySQL environments with appropriate client access:

```bash
mysqldump -u production_user -p production_database > backup.sql
```

Use secure storage and access controls for the resulting backup.

### 13.3 Recovery

A recovery procedure should include:

1. Identify the failure and affected data.
2. Stop affected processes when necessary.
3. Preserve relevant logs.
4. Restore the latest verified backup.
5. Validate database consistency.
6. Restart application services.
7. Test critical application functionality.

Backup restoration must be tested periodically.

## 14. Deployment Verification Checklist

Before declaring a production deployment successful, verify the following.

### 14.1 Application

- [ ] Application responds successfully.
- [ ] Correct application URL is configured.
- [ ] Production debug mode is disabled.
- [ ] No unexpected application errors appear.
- [ ] Frontend assets load correctly.
- [ ] Responsive layouts work on supported devices.

### 14.2 Database

- [ ] Database connection works.
- [ ] Migrations complete successfully.
- [ ] Important application data is accessible.
- [ ] Database credentials are protected.
- [ ] Backup process is available.

### 14.3 Authentication and Security

- [ ] Registration and login work where enabled.
- [ ] Logout works correctly.
- [ ] Protected routes enforce authentication.
- [ ] Role permissions are enforced.
- [ ] Private data is not publicly accessible.
- [ ] Wishing Wall moderation permissions work.
- [ ] HTTPS is active.
- [ ] Production errors do not reveal internal details.

### 14.4 Countdown and Celebration

- [ ] Countdown targets the correct instant.
- [ ] Timezone is `Asia/Jakarta`.
- [ ] Server-time synchronization works.
- [ ] Late visitor behavior is correct.
- [ ] Countdown never becomes negative.
- [ ] Fireworks render correctly.
- [ ] Audio requires explicit user interaction.
- [ ] Reduced-motion preferences are respected.

### 14.5 Real-Time Services

- [ ] Reverb starts successfully when enabled.
- [ ] WebSocket connections work through HTTPS.
- [ ] Approved wishes can be broadcast.
- [ ] Pending wishes are not broadcast.
- [ ] Reconnection behavior works.
- [ ] HTTP fallback works where implemented.

### 14.6 Background Services

- [ ] Queue worker is running when required.
- [ ] Scheduler is configured.
- [ ] Failed jobs can be inspected.
- [ ] Logs are accessible.
- [ ] Process managers restart failed services.

## 15. Monitoring and Maintenance

Production operations should monitor:

| Area | Monitoring Focus |
|---|---|
| Application | HTTP errors and application exceptions |
| Database | Connection availability and query performance |
| Server | CPU, memory, disk usage |
| Queue | Backlog and failed jobs |
| Reverb | WebSocket availability and connection failures |
| Scheduler | Scheduled task execution |
| Security | Suspicious requests and unauthorized access |
| Backup | Backup completion and restoration readiness |

Perform routine maintenance:
- Apply security updates.
- Review dependencies.
- Inspect application logs.
- Verify backups.
- Review database health.
- Test critical user journeys.
- Review security configuration.

## 16. Troubleshooting

| Problem | Possible Cause | Recommended Action |
|---|---|---|
| HTTP 500 | Application exception or configuration issue | Inspect Laravel logs |
| Database connection failure | Incorrect credentials or unavailable database | Verify `.env` and database service |
| Vite assets missing | Build assets unavailable | Run `npm run build` |
| Permission denied | Incorrect directory ownership or permissions | Review `storage/` and `bootstrap/cache/` |
| Queue jobs not processed | Worker not running | Inspect process manager and queue configuration |
| Reverb unavailable | Process or proxy configuration issue | Inspect Reverb process and WebSocket proxy |
| Countdown inaccurate | Time synchronization issue | Verify backend time and timezone |
| Session problems | Cookie, HTTPS, or session configuration | Review session settings |
| Scheduled tasks not running | Cron configuration issue | Verify scheduler execution |

Inspect Laravel logs:

```bash
tail -f storage/logs/laravel.log
```

Use the equivalent log viewer if the hosting environment does not provide standard Linux shell access.

Never enable `APP_DEBUG=true` on production to investigate an error.

## 17. Rollback Procedure

A rollback may be necessary when a deployment introduces critical errors.

Recommended procedure:

1. Identify the last known stable release or commit.
2. Preserve logs and relevant evidence.
3. Stop or isolate affected services if required.
4. Restore the previous application code.
5. Restore compatible frontend assets.
6. Review database migration compatibility.
7. Restore database backups only when necessary and after assessing data loss.
8. Restart queue workers and other managed services.
9. Verify critical application functionality.

Database rollback must be handled carefully.

Not all migrations are safely reversible. Prefer backward-compatible database changes and staged migrations for production.

A code rollback does not automatically reverse database changes.

## 18. Shared Hosting Considerations

Some shared hosting providers do not support long-running background processes, custom WebSocket services, or persistent workers.

Before selecting a shared hosting provider, verify support for:

- The required PHP version.
- Composer.
- Laravel public document root configuration.
- MySQL or MariaDB.
- Cron jobs.
- Writable storage and cache directories.
- HTTPS.
- Node.js or prebuilt frontend asset deployment.
- Persistent queue workers.
- Laravel Reverb or an external broadcasting service, if real-time features are required.

### 18.1 Deployment Options

| Hosting Capability | Recommended Approach |
|---|---|
| Laravel and persistent processes supported | Deploy the complete intended architecture |
| Laravel supported, persistent workers unavailable | Use compatible alternatives and document limitations |
| Reverb unavailable | Use an external compatible broadcasting service or an HTTP fallback |
| Queue workers unavailable | Review whether the affected jobs can safely use synchronous or managed alternatives |
| Laravel requirements unsupported | Select another hosting environment |

Do not assume that every shared hosting provider supports Laravel Reverb or persistent queue workers.

A simplified deployment must preserve security, application correctness, and core functionality.

## 19. Production Launch Readiness

The application must not be considered production-ready merely because its homepage loads.

Before launch, verify:

- [ ] All P0 acceptance criteria are satisfied.
- [ ] Critical authentication and authorization tests pass.
- [ ] Security requirements in `SECURITY.md` are implemented.
- [ ] Database migration and backup procedures are verified.
- [ ] HTTPS is active.
- [ ] Countdown accuracy is tested.
- [ ] Midnight transition behavior is tested.
- [ ] Fireworks and audio behavior are verified.
- [ ] Wishing Wall moderation is operational.
- [ ] Real-time services work or a documented fallback is available.
- [ ] Monitoring and logging are available.
- [ ] Rollback procedure is documented.
- [ ] Deployment configuration is reviewed.

Refer to `ACCEPTANCE.md` for detailed feature-level acceptance requirements.

## 20. Deployment Document Maintenance

This document must be updated whenever deployment architecture or operational requirements change.

Review it when:
- Laravel version changes.
- Database architecture changes.
- Queue infrastructure changes.
- Reverb configuration changes.
- Hosting provider changes.
- Domain or HTTPS configuration changes.
- Production monitoring or backup procedures change.

Deployment instructions must reflect the actual implementation, not assumptions about services that have not yet been configured.

---

**Final Principle**

A successful deployment must provide a secure, reliable, and maintainable New Year 2027 Experience.

The countdown, celebration, and essential HTTP functionality must remain usable even when optional background or real-time services experience temporary failures.