# 🎆 New Year 2027 Experience

### Celebrate Every Second

A festive, interactive web experience to celebrate the end of 2026 and welcome 2027.

New Year 2027 Experience is a web platform designed to make the transition into a new year more memorable through an interactive countdown, fireworks, music, midnight celebration, and a community-driven Wishing Wall.

The platform combines festive visual experiences with personal and social features, allowing visitors to celebrate together while creating their own New Year memories.

---

## 📌 Project Overview

| Information | Details |
|---|---|
| Project Name | New Year 2027 Experience |
| Tagline | Celebrate Every Second |
| Project Type | Interactive Full-Stack Web Application |
| Target Event | January 1, 2027, 00:00 WIB |
| Timezone | Asia/Jakarta |
| Architecture | Laravel Monolith |
| Backend | Laravel / PHP |
| Frontend | Blade, Tailwind CSS, JavaScript |
| Database | MySQL |
| Real-time | Laravel Reverb / Broadcasting |
| Build Tool | Vite |
| Status | Documentation & Planning |

## ✨ Features

The application is designed around three development priorities.

### P0 — Must Have

Core features required for the initial release.

- **Live Countdown** — A synchronized countdown toward January 1, 2027, at midnight WIB.
- **Interactive Fireworks** — Canvas-based fireworks with manual and automatic modes.
- **Celebration Music** — User-controlled background music.
- **Midnight Celebration** — An automatic transition into the New Year celebration.
- **User Authentication** — Registration, login, and logout.
- **Wishing Wall** — A public wall displaying approved New Year wishes.
- **Admin Moderation** — Moderation tools for reviewing and managing submitted wishes.

### P1 — Should Have

Features that extend the personal and social experience.

- **New Year Resolutions** — Personal resolution management for registered users.
- **Real-time Wishing Wall** — Live updates using Laravel Reverb.
- **User Profile** — Profile information management.
- **Greeting Card Generator** — Create and export personalized New Year greeting cards.
- **Admin Statistics** — Basic application statistics.

### P2 — Nice to Have

Additional features that enrich the celebration.

- **World Clock** — View the current time across different time zones.
- **Celebration History** — Explore previous celebration content.
- **Advanced Templates** — Additional greeting card designs.

## 👥 User Roles

The platform supports three main access levels.

| Role | Capabilities |
|---|---|
| Guest | Use public countdown, fireworks, music, celebration, view approved wishes, and create greeting cards |
| Registered User | All applicable public features, submit wishes, manage personal resolutions, and manage profile |
| Admin | Moderate wishes, manage platform content, and access administrative statistics |

Guest access is intentionally supported so visitors can enjoy the core celebration without creating an account.

## 🛠️ Technology Stack

| Layer | Technology |
|---|---|
| Backend | Laravel |
| Frontend | Blade, Tailwind CSS, JavaScript |
| Database | MySQL |
| Real-time Communication | Laravel Reverb / Broadcasting |
| Asset Bundling | Vite |
| Animation | HTML5 Canvas |
| Authentication | Laravel Authentication |
| Queue | Laravel Queue |
| Version Control | Git / GitHub |

### Architecture

The project uses a Laravel Monolith architecture.

```text
New Year 2027 Experience
│
├── Frontend
│   ├── Blade Templates
│   ├── Tailwind CSS
│   ├── JavaScript
│   └── HTML5 Canvas
│
├── Backend
│   ├── Laravel Routes
│   ├── Controllers
│   ├── Services
│   ├── Middleware
│   └── Authentication
│
├── Data Layer
│   └── MySQL
│
└── Supporting Services
    ├── Laravel Reverb
    ├── Laravel Broadcasting
    ├── Laravel Queue
    └── Vite
```

The architecture keeps the application within a single Laravel project while allowing its frontend, backend, and supporting services to evolve independently.

## ⏳ Countdown Logic

The countdown targets:

```text
2027-01-01 00:00:00
Timezone: Asia/Jakarta
ISO 8601: 2027-01-01T00:00:00+07:00
```

The countdown follows these principles:

1. Server time acts as the reference.
2. The browser updates the countdown every second.
3. Periodic synchronization corrects time differences.
4. The browser does not send a server request every second.
5. The countdown never displays negative values.
6. Visitors arriving after midnight immediately see the celebration state.

This approach reduces unnecessary network requests while keeping the countdown aligned with the intended event time.

## 🎨 Design Philosophy

The visual experience follows a festive, modern, and accessible design direction.

Key principles:

- Festive atmosphere with a polished visual identity.
- Modern and responsive layouts.
- Clear typography and readable content.
- Smooth but controlled animations.
- Accessible interactive elements.
- Consistent components and visual hierarchy.
- Reduced-motion support for users who prefer fewer animations.

The experience should remain enjoyable across mobile, tablet, and desktop devices.

## 🚀 Getting Started

This section describes the intended local development setup.

### Prerequisites

Install the following tools before setting up the project:

- PHP version supported by the selected Laravel release.
- Composer.
- Node.js and npm.
- MySQL.
- Git.
- A local development environment such as Laragon.

### Installation

Clone the repository:

```bash
git clone https://github.com/novaskyy224-ux/new-year-2027.git
```

Navigate into the project directory:

```bash
cd new-year-2027
```

Install PHP dependencies:

```bash
composer install
```

Install frontend dependencies:

```bash
npm install
```

Create the environment file:

```bash
cp .env.example .env
```

Generate the application key:

```bash
php artisan key:generate
```

Configure the database credentials in `.env`:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=new_year_2027
DB_USERNAME=root
DB_PASSWORD=
```

Create the database using your local MySQL environment.

Run migrations:

```bash
php artisan migrate
```

Build frontend assets:

```bash
npm run build
```

Start the Laravel development server:

```bash
php artisan serve
```

Open the application:

```text
http://127.0.0.1:8000
```

For frontend development with Vite, use another terminal:

```bash
npm run dev
```

**Note:** These are the planned setup instructions for the Laravel application. They become fully executable after the application scaffold, dependencies, environment configuration, and migrations are implemented.

## 📂 Project Structure

The planned project structure follows Laravel conventions.

```text
new-year-2027/
│
├── app/
│   ├── Http/
│   ├── Models/
│   ├── Services/
│   └── Events/
│
├── bootstrap/
├── config/
├── database/
│   ├── migrations/
│   ├── factories/
│   └── seeders/
│
├── docs/
│   ├── PRD.md
│   ├── TECHNICAL-DECISIONS.md
│   ├── UX-SPEC.md
│   ├── DESIGN-SYS.md
│   ├── INTERACTION.md
│   └── ACCEPTANCE.md
│
├── public/
├── resources/
│   ├── css/
│   ├── js/
│   └── views/
│
├── routes/
├── storage/
├── tests/
├── .env.example
├── .gitignore
├── package.json
├── composer.json
└── README.md
```

This is a planned structure. Additional directories and files may be introduced as implementation progresses.

## 📚 Project Documentation

The project documentation is maintained in the `docs/` directory.

| Document | Description |
|---|---|
| [PRD.md](docs/PRD.md) | Product requirements, goals, users, and feature priorities |
| [TECHNICAL-DECISIONS.md](docs/TECHNICAL-DECISIONS.md) | Architecture and technical decisions |
| [UX-SPEC.md](docs/UX-SPEC.md) | User experience requirements and user journeys |
| [DESIGN-SYS.md](docs/DESIGN-SYS.md) | Visual design system and interface guidelines |
| [INTERACTION.md](docs/INTERACTION.md) | Interaction behavior and interface states |
| [ACCEPTANCE.md](docs/ACCEPTANCE.md) | Acceptance criteria and testing requirements |

## 🔐 Security Considerations

Security is an important part of the project.

The implementation should include:

- Backend input validation.
- Secure password hashing.
- Authentication and authorization checks.
- CSRF protection.
- XSS prevention.
- SQL injection prevention.
- Rate limiting for sensitive endpoints.
- Protection of private user data.
- Moderation controls for public content.
- Secure environment and credential management.

Publicly displayed wishes must be approved before appearing on the Wishing Wall.

## ⚡ Performance and Reliability

The application is designed to remain responsive during high-traffic celebration periods.

Key considerations:

- Efficient countdown synchronization.
- Controlled Canvas particle rendering.
- Optimized images and audio assets.
- Pagination or bounded loading for public wishes.
- Appropriate database indexing.
- Reduced unnecessary network requests.
- Graceful handling of unavailable real-time services.
- HTTP fallback when broadcasting is unavailable.

Production deployment must verify support for persistent services such as Laravel Reverb and queue workers. Shared hosting environments may require an alternative deployment strategy.

## 🗺️ Development Roadmap

The project is developed incrementally.

| Phase | Focus | Status |
|---|---|---|
| Phase 1 | Product planning and documentation | In Progress |
| Phase 2 | Laravel project initialization | Planned |
| Phase 3 | Core countdown and celebration | Planned |
| Phase 4 | Authentication and Wishing Wall | Planned |
| Phase 5 | Admin moderation and security | Planned |
| Phase 6 | Personal and social features | Planned |
| Phase 7 | Testing and optimization | Planned |
| Phase 8 | Production deployment | Planned |

Feature priorities may be adjusted based on implementation progress and validation results.

## 🧪 Testing

Testing will cover:

- Functional testing.
- Authentication and authorization.
- Security validation.
- Responsive layouts.
- Accessibility.
- Browser compatibility.
- Performance.
- Real-time communication and fallback.
- Countdown synchronization and midnight transition.

Detailed acceptance requirements are documented in [ACCEPTANCE.md](docs/ACCEPTANCE.md).

## 🤝 Contribution and Development

This repository is currently maintained as an individual development project.

Development follows these principles:

- Keep technical decisions documented.
- Implement features according to defined priorities.
- Use clear and descriptive Git commit messages.
- Test changes before committing.
- Keep documentation synchronized with implementation.
- Avoid committing environment secrets or generated dependencies.

## 📄 License

License information will be added when the project's distribution and usage terms have been determined.

## 🎉 Project Vision

New Year 2027 Experience aims to turn a simple countdown into a shared digital celebration.

From watching the final seconds of 2026 to sending wishes, enjoying fireworks, and creating personal resolutions, the platform is designed to make every second meaningful.

**Celebrate Every Second. Welcome 2027 together.** 🎆

---

*Project documentation and implementation are evolving. Features described in this README represent the planned product scope and should not be interpreted as already implemented.*