# Evolution of a World: A Pokédex Journey

An interactive Laravel + React single-page application that presents Pokémon
data as a nine-generation narrative. Authenticated users can save Pokémon,
write personal notes, update notes, and remove favorites.

## Project overview

The application uses PokéAPI as a public data source and presents it as a
guided story rather than a plain table:

1. **The beginning** — Kanto and the original 151 Pokémon.
2. **A world expands** — generations 2 through 8 and their changing regions.
3. **Make it yours** — authenticated favorites and personal notes.

The application uses Laravel's HTTP client, a 24-hour cache, pagination,
local backup data, and responsive React/Inertia interfaces.

## Core features

- Laravel Fortify registration, login, logout, password reset, passkeys,
  two-factor authentication, and Gmail verification.
- Six-digit Gmail verification codes with ten-minute expiry.
- Duplicate Gmail prevention using normalized email identifiers and database
  uniqueness constraints.
- PostgreSQL-backed users, pending registrations, sessions, and favorites.
- PokéAPI catalog with a 24-hour cache and local backup fallback.
- Paginated Pokédex and nine ordered generation chapters.
- User-specific favorites CRUD:
    - Create from the Pokédex.
    - Read from the favorites page.
    - Update personal notes.
    - Delete a favorite.
- Authorization policies ensure a user cannot modify another user's favorite.
- Responsive Tailwind layouts for mobile, tablet, and desktop.
- Inertia navigation without full-page reloads.

## Technology

| Area     | Technology                              |
| -------- | --------------------------------------- |
| Backend  | Laravel 13, PHP 8.3+, Laravel Fortify   |
| Frontend | React 19, TypeScript, Inertia.js        |
| Styling  | Tailwind CSS 4, shadcn-style components |
| Database | PostgreSQL                              |
| API      | PokéAPI                                 |
| Mail     | Gmail SMTP                              |
| Testing  | PHPUnit, Laravel testing helpers        |

## Requirements

- PHP 8.3 or newer
- PHP PostgreSQL extensions: `pdo_pgsql` and `pgsql`
- Composer
- Node.js 20 or newer
- PostgreSQL 14 or newer
- A Gmail account with a Google App Password for SMTP

## Local setup

### 1. Install dependencies

```powershell
git clone https://github.com/emiliaangelasimon/it110.git
cd it110
composer install
npm install
copy .env.example .env
php artisan key:generate
```

### 2. Configure PostgreSQL

Create a PostgreSQL database named `pokedex`, then update `.env`:

```env
DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=pokedex
DB_USERNAME=postgres
DB_PASSWORD=your_password
```

### 3. Configure Gmail SMTP

Generate a Google App Password for the Gmail account, then update `.env`:

```env
MAIL_MAILER=smtp
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=your_account@gmail.com
MAIL_PASSWORD=your_google_app_password
MAIL_FROM_ADDRESS="your_account@gmail.com"
MAIL_FROM_NAME="${APP_NAME}"
```

Do not commit `.env` or a normal Gmail password. The App Password is a
16-character Google-generated credential.

### 4. Build the database

```powershell
php artisan migrate --force
```

The migration creates the users, pending registrations, sessions, favorites,
and authentication tables.

### 5. Run the application

Run both commands in separate terminals:

```powershell
php artisan serve
```

```powershell
npm run dev
```

Open <http://127.0.0.1:8000>.

For a production-style frontend build:

```powershell
npm run build
```

## Authentication and verification

Registration is intentionally two-stage:

1. The user submits registration details.
2. Laravel validates name, password, and a Gmail address.
3. The application checks the `users` and `pending_registrations` tables.
4. Gmail aliases are normalized so dots, `+tag`, and `googlemail.com`
   cannot bypass uniqueness.
5. A six-digit code is generated, hashed, and stored with a ten-minute expiry.
6. The code is delivered through Gmail SMTP.
7. On valid verification, the application creates the real user inside a
   database transaction and logs the user into the session.

The database unique constraints provide a final safeguard when two requests
arrive at the same time.

## Sessions, cookies, and requests

- The `web` guard uses Laravel session authentication.
- Login stores the user ID in a server-side session.
- The `remember` option creates a persistent login cookie.
- Laravel encrypts and signs cookies and protects requests with CSRF/XSRF
  tokens.
- Inertia sends normal Laravel HTTP requests, so the application keeps
  session authentication and validation behavior without full page reloads.
- `auth` protects account pages, while `verified` protects application data.

## API integration and reliability

`App\Services\PokeApiService` requests PokéAPI with:

- `acceptJson()`
- a ten-second timeout
- three retries
- 24-hour cache entries

The catalog cache key is `pokemon.all`. Page responses use
`pokemon.page.{page}.{perPage}`. A cache hit avoids another external request.

If PokéAPI fails, the application:

- Logs the failure.
- Uses `storage/app/pokemon-backup.json`.
- Displays a visible fallback message on the Pokédex page.
- Keeps user favorites readable and editable.

The local backup is a snapshot of the PokéAPI catalog. Sprites are served
from `public/sprites`.

## CRUD behavior

| Operation       | Route                          | Access                     |
| --------------- | ------------------------------ | -------------------------- |
| Create favorite | `POST /favorites`              | Authenticated and verified |
| Read favorites  | `GET /favorites`               | Authenticated and verified |
| Update note     | `PATCH /favorites/{favorite}`  | Owner only                 |
| Delete favorite | `DELETE /favorites/{favorite}` | Owner only                 |

The `FavoritePolicy` checks `user_id`, and database constraints prevent a user
from saving the same Pokémon twice.

## Main routes

| Route              | Purpose                      |
| ------------------ | ---------------------------- |
| `/`                | Narrative landing page       |
| `/register`        | Registration                 |
| `/register/verify` | Enter the email code         |
| `/login`           | Login                        |
| `/dashboard`       | Authenticated dashboard      |
| `/pokemon`         | Paginated Pokédex            |
| `/chapters/{1-9}`  | Ordered generation story     |
| `/favorites`       | User-specific favorites CRUD |

## Tests

Run all tests:

```powershell
php artisan test
```

Run focused suites:

```powershell
php artisan test tests/Feature/Auth
php artisan test tests/Feature/FavoriteTest.php
php artisan test tests/Unit/PokeApiServiceTest.php
```

The test suite covers registration, duplicate Gmail handling, code expiry,
login, logout, 2FA, password reset, owner-only favorites, API caching,
and API fallback.

## Quality checks

```powershell
vendor/bin/pint --test
vendor/bin/phpstan analyse
npm run types:check
npm run build
```

## Performance

The 24-hour cache is the main optimization. A local measurement on
2026-12-16 showed:

| Request              |      Time |
| -------------------- | --------: |
| Cold PokéAPI request | 529.56 ms |
| Warm cached request  |    101 ms |

The cached request was approximately 81% faster. The exact result depends
on network, PostgreSQL, hardware, and cache state.

## Team and roles

| Role                         | Member                 |
| ---------------------------- | ---------------------- |
| Project Lead / QA            | Emilia Angela A. Simon |
| Technical Lead (Backend)     | Emilia Angela A. Simon |
| Technical Lead (Frontend)    | Mariela Anne Sanchez   |
| Documentation & Styling Lead | Chloe Morano           |

## Credits and disclosure

- Pokémon data: [PokéAPI](https://pokeapi.co).
- Pokémon artwork: PokeAPI sprites repository.
- Pokémon names and artwork belong to their respective owners.
- Base application: Laravel React starter kit.
- AI assistance: GitHub Copilot was used to inspect, implement, test, and
  document the project. Final code was validated by the project team.

See [`docs/PROJECT_REPORT.md`](docs/PROJECT_REPORT.md) for the full
technical report, test-case table, challenges, and work distribution.
