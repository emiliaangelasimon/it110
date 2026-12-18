# Pokédex

An IT 110 final project: a Pokédex web app built with Laravel and React. Browse
every Pokémon from PokéAPI, search and filter them, read their stats and
evolution chains, and keep your own favorites, collections and private notes.
It grew out of the team's first version, "Evolution of a World: A Pokédex
Journey", and keeps that project's accounts, PostgreSQL database and
PokéAPI-first approach.

## Project overview

The landing page tells the app's story in three short sections, then hands
over to the product:

1. **Discover the Pokémon world** — six featured Pokémon that change every
   day.
2. **Explore and learn** — browse by type, then open any Pokémon for its
   stats, abilities and evolutions.
3. **Build your collection** — favorites, collections and private notes for
   signed-in trainers.

All Pokémon data comes live from [PokéAPI](https://pokeapi.co). Nothing about
a Pokémon is hard-coded.

## Core features

- **Pokédex.** All 1,025 Pokémon with official artwork, search by name or
  number, a type filter and pagination. Detail pages show types, abilities
  (with their effect text), base stats, the Pokédex entry and the full
  evolution chain, branches included.
- **Accounts.** Register, log in and log out with Laravel Fortify. Password
  reset, passkeys and two-factor authentication come with the starter kit.
  Favorites, collections and notes are private to their owner.
- **Favorites.** One tap on any card or detail page. A favorite cannot be
  added twice.
- **Collections.** Create, rename and delete your own collections and add
  Pokémon to them from the detail page. A Pokémon appears once per
  collection.
- **Notes.** One private note per Pokémon.
- **Duplicate-account protection.** Email addresses are normalized, so Gmail
  dots, `+tags` and `googlemail.com` cannot be used to register the same
  inbox twice (`users.normalized_email` is unique).
- **Resilient by design.** PokéAPI answers are cached for 24 hours and kept
  as a saved copy for 30 days. If the API goes down the app serves the saved
  copy with a "Showing saved data" banner, and shows a friendly page when
  nothing is saved.
- **Design.** A red-accent theme with light and dark modes, type-colored
  cards, hover and entrance animations (switched off for people who prefer
  reduced motion), skeleton loading states, toasts and a layout that works
  from phones to wide screens.

## Technology

| Area     | Technology                                          |
| -------- | --------------------------------------------------- |
| Backend  | Laravel 13, PHP 8.3+, Laravel Fortify               |
| Frontend | React 19, TypeScript, Inertia.js 3                  |
| Styling  | Tailwind CSS 4, shadcn-style components             |
| Database | PostgreSQL                                          |
| API      | PokéAPI through Laravel's HTTP client               |
| Testing  | Pest and PHPUnit, Laravel testing helpers           |
| Quality  | Pint, PHPStan (Larastan), oxlint, oxfmt, TypeScript |

## Requirements

- PHP 8.3 or newer
- PHP PostgreSQL extensions: `pdo_pgsql` and `pgsql`
- Composer
- Node.js 22.18 or newer (the build and check tools require it)
- PostgreSQL 14 or newer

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

Keep your real `.env` private; it is not part of the repository. The same
file sets the site name in the browser tab: `.env.example` uses
`APP_NAME="Pokédex"`, so change `APP_NAME` in your own `.env` if it still says
`Laravel`, then rebuild the front end.

PokéAPI needs no key. To point the app somewhere else, set `POKEAPI_BASE_URL`
in `.env`.

### 3. Build the database

```powershell
php artisan migrate
```

This creates the users, sessions, cache, favorites, collections, collection
entries and notes tables. Add `--seed` to create one demo user,
`test@example.com`, whose password is the default in
`database/factories/UserFactory.php`. Or skip that and register your own
account in the app.

### 4. Run the application

For a production-style build:

```powershell
npm run build
php artisan serve
```

Open <http://127.0.0.1:8000>.

While developing, run the server and Vite together with hot reload:

```powershell
composer dev
```

## Accounts and sessions

Registration is the standard Fortify flow: fill in name, email and password,
and you are signed in and sent to the Pokédex.

- The `web` guard uses Laravel session authentication. Login stores the user
  ID in a server-side session, and the `remember` option adds a persistent
  login cookie.
- Laravel encrypts and signs cookies and protects requests with CSRF/XSRF
  tokens. Inertia sends ordinary Laravel requests, so sessions, validation
  and redirects behave exactly as in a classic app, without full page
  reloads.
- Guests can browse the Pokédex but are redirected to the login page for
  favorites, collections, notes and settings. After login they return to the
  page they asked for.
- Email normalization and the unique database indexes stop duplicate
  accounts, even when two sign-ups arrive at the same time.

## API integration and reliability

`App\Services\PokeApi\PokeApiService` is the only code that talks to PokéAPI.
It requests with a short timeout (8 seconds, 3 to connect) and two retries.
Each answer is kept twice: a fresh copy for 24 hours and a saved copy for 30
days.

- A fresh copy is served from the cache without calling the API.
- When the API fails, the saved copy is served and a banner says so. After one
  failed call the app pauses PokéAPI for 30 seconds, so an outage costs one
  retry cycle instead of one per card. The banner's Retry button skips the
  pause.
- With nothing saved, a friendly 503 page appears instead of a stack trace.
  The landing page still loads and shows empty states.
- An unknown Pokémon is a 404 and is never treated as an outage.
- Pokémon pages load their evolution chain and ability text after the page
  itself (Inertia deferred props), so a slow or failing part cannot blank the
  rest of the page.

[docs/testing.md](docs/testing.md) lists each failure case with how to
simulate it by hand and which tests cover it.

## CRUD behavior

| Operation                       | Route                                                                                            | Access     |
| ------------------------------- | ------------------------------------------------------------------------------------------------ | ---------- |
| Create / read / delete favorite | `POST /favorites`, `GET /favorites`, `DELETE /favorites/{pokemonId}`                             | Signed in  |
| Create or update a note         | `PUT /notes/{pokemonId}`                                                                         | Signed in  |
| Delete a note                   | `DELETE /notes/{pokemonId}`                                                                      | Signed in  |
| Create / read collections       | `POST /collections`, `GET /collections`, `GET /collections/{collection}`                         | Signed in  |
| Rename / delete a collection    | `PATCH /collections/{collection}`, `DELETE /collections/{collection}`                            | Owner only |
| Add / remove a Pokémon          | `POST /collections/{collection}/pokemon`, `DELETE /collections/{collection}/pokemon/{pokemonId}` | Owner only |

`PokemonCollectionPolicy` checks ownership. Database unique constraints
prevent duplicate favorites, collection entries and notes, and collection
names are unique per user (ignoring case) through validation. Deleting a user
removes all of their data.

## Main routes

| Route                 | Purpose                                    |
| --------------------- | ------------------------------------------ |
| `/`                   | Landing page                               |
| `/pokedex`            | Search, filter and browse all Pokémon      |
| `/pokedex/{pokemon}`  | Detail page (a number or a name)           |
| `/favorites`          | Your favorites                             |
| `/collections`        | Your collections, and `/collections/{id}`  |
| `/register`, `/login` | Create an account, sign in                 |
| `/settings/profile`   | Profile, password, security and appearance |

## Tests and quality checks

```powershell
php artisan test
vendor/bin/pint --test
vendor/bin/phpstan analyse
npm run check
npm run types:check
npm run build
```

`composer ci:check` runs the lint, type checks and tests in one go (everything
above except PHPStan and the build). Tests use an in-memory SQLite
database and a fake PokéAPI, so they need neither PostgreSQL nor internet
access. [docs/testing.md](docs/testing.md) maps every create, read, update
and delete case to its test.

## Performance

The PokéAPI cache is the main optimization. To measure it:

```powershell
php artisan pokedex:benchmark --runs=3
```

The command loads the Pokédex list and a detail page with an empty and then a
warm cache, compares fetching 24 Pokémon one by one against in parallel, and
writes the results to [docs/performance.md](docs/performance.md). It clears
the PokéAPI cache first, so pages you open afterwards are slow once while the
cache refills, and it needs internet access. On the latest run the warm
Pokédex list was about 70 times faster than the cold one, and pooled requests
about 15 times faster than sequential ones.

## Where things are

| Path                               | What lives there                                                                      |
| ---------------------------------- | ------------------------------------------------------------------------------------- |
| `app/Services/PokeApi/`            | The PokéAPI client, its caching and the search and filter query                       |
| `app/Http/Controllers/`            | Pokédex, Pokémon, favorites, collections and notes controllers                        |
| `app/Policies/`                    | Ownership rules for collections                                                       |
| `resources/js/pages/`              | Inertia pages: landing, Pokédex, detail, favorites, collections, auth                 |
| `resources/js/components/pokedex/` | Cards, type badges, stat bars, evolution chain, dialogs and more                      |
| `resources/css/app.css`            | Theme tokens and animations (type colors live in `resources/js/lib/pokemon-types.ts`) |
| `tests/Support/PokeApiFake.php`    | The fake API every test uses                                                          |
| `docs/`                            | Testing guide, performance results and the project report                             |

## Team and roles

| Role                         | Member                 |
| ---------------------------- | ---------------------- |
| Project Lead / QA            | Emilia Angela A. Simon |
| Technical Lead (Backend)     | Emilia Angela A. Simon |
| Technical Lead (Frontend)    | Mariela Anne Sanchez   |
| Documentation & Styling Lead | Chloe Morano           |

## Credits and disclosure

- Pokémon data: [PokéAPI](https://pokeapi.co).
- Pokémon artwork: the PokéAPI sprites repository.
- Pokémon names and artwork belong to their respective owners. This is an
  unofficial fan project.
- Base application: Laravel React starter kit.
- AI assistance: GitHub Copilot was used to inspect, implement, test and
  document the first version. Claude Code was used to rebuild the Pokédex
  experience in this repository (pages, components, backend, tests and
  documentation). The team reviewed the changes and ran the validation
  commands.

See [`docs/PROJECT_REPORT.md`](docs/PROJECT_REPORT.md) for the technical
report, test-case table, challenges and work distribution.
