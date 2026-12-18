# Project Report: Pokédex

## 1. Project objective

The Pokédex is a Laravel, React and Inertia.js web application that turns
PokéAPI data into a searchable, personal Pokédex. Visitors can browse all
1,025 Pokémon. Signed-in users add user-specific CRUD content: favorites,
collections and private notes.

The project began as "Evolution of a World: A Pokédex Journey", a
generation-by-generation story with Gmail-verified sign-up and a favorites
list. The current version keeps that stack, accounts and database, and
replaces the chapter pages with a full Pokédex, collections, notes and a
resilient API layer. Sections below describe the current version.

## 2. Narrative justification

The landing page keeps the narrative idea in three ordered sections:

1. **Discover** — featured Pokémon that change every day.
2. **Explore and learn** — browse by type, then open a Pokémon for its stats,
   abilities and evolution chain.
3. **Collect** — favorites, collections and notes turn the public Pokédex
   into a personal one.

Each detail page also shows the Pokémon's evolution chain, which carries the
"evolution" theme of the original story.

## 3. Technical implementation

### Backend

- Laravel 13 with Fortify authentication (passkeys and two-factor included).
- PostgreSQL with Eloquent models and migrations.
- Eloquent queries and Form Request validation avoid raw SQL injection risks.
- `PokemonCollectionPolicy` restricts viewing and changing a collection to its
  owner. Favorites and notes are always read and written through the signed-in
  user's own relations.
- Database unique constraints protect duplicate emails, favorites, collection
  entries and notes.
- Passwords use Laravel's hashed password cast.

### Frontend

- React 19 and TypeScript with Inertia.js for SPA navigation.
- Tailwind CSS 4 theme tokens, shadcn-style UI components, light and dark mode.
- Pokédex components in `resources/js/components/pokedex/`: cards, type badges,
  stat bars, evolution chain, search, filter, pagination, dialogs and skeletons.
- Entrance and hover animations, switched off for users who prefer reduced
  motion.
- Mobile-first layouts that work from 375 px upwards.

### API

`App\Services\PokeApi\PokeApiService` calls PokéAPI through Laravel's HTTP
client. The service:

- Uses an eight-second timeout (three to connect) and two retries.
- Keeps each answer as a 24-hour fresh copy and a 30-day saved copy.
- Fetches the 24 cards of a page in parallel (a request pool).
- Pauses PokéAPI for 30 seconds after a failure and serves saved copies.
- Names Pokémon after their species, so "Giratina" is not "giratina-altered".

The Pokédex shows a "Showing saved data" banner when it is using a saved copy.

## 4. Authentication flow

1. The user submits name, email and password.
2. The email is normalized (Gmail dots, `+tags` and `googlemail.com` are
   removed from the copy used for uniqueness) and checked against
   `users.normalized_email`.
3. The user is created, signed in and sent to `/pokedex`.

Login uses the `web` session guard and also accepts a Gmail alias of the
registered address. The `remember` option creates a persistent cookie. Laravel
CSRF/XSRF protection covers form and Inertia requests. Guests who open a
protected page are sent to the login page and return to it afterwards.

## 5. CRUD implementation

| Operation | Favorites, collections and notes                                         |
| --------- | ------------------------------------------------------------------------ |
| Create    | Heart a Pokémon; create a collection; save a note.                       |
| Read      | Favorites page, collections list and collection page, note on each page. |
| Update    | Rename a collection or edit its description; edit a note.                |
| Delete    | Remove a favorite, a Pokémon from a collection, a note or a collection.  |

Unique constraints prevent duplicate favorites, collection entries and notes.
The policy prevents cross-user access to collections, and deleting a user
removes all of their data.

## 6. Error handling and consistency

- API failures are logged and replaced by saved copies, or by a friendly 503
  page when nothing is saved. A 404 is a real answer and is never retried.
- A failing evolution chain or ability lookup only affects its own section.
- Saved favorites, collections and notes never depend on the API: they store
  Pokémon ids, and names and artwork are looked up when a page is shown.
- Invalid email, empty fields, weak passwords, mismatched passwords, duplicate
  names and out-of-range ids produce user-facing validation errors.
- The error pages the app raises itself (403 for someone else's collection, 404
  for an unknown page, Pokémon or collection, and 503 when PokéAPI is
  unavailable) use the same friendly layout and shared props as the rest of
  the app.
- Concurrent registrations are protected by database uniqueness.

## 7. Test-case table

| ID    | Test case                                      | Expected result                               | Actual result |
| ----- | ---------------------------------------------- | --------------------------------------------- | ------------- |
| TC-01 | Guest opens `/favorites`                       | Redirect to login                             | Pass          |
| TC-02 | User favorites a Pokémon                       | Favorite saved, user returns to the same page | Pass          |
| TC-03 | User favorites the same Pokémon twice          | No duplicate                                  | Pass          |
| TC-04 | Pokémon id outside 1 to 1025                   | Validation error                              | Pass          |
| TC-05 | User removes a favorite                        | Only their own row is removed                 | Pass          |
| TC-06 | Create, rename and delete a collection         | Each step succeeds for the owner              | Pass          |
| TC-07 | Collection name already used (any letter case) | Validation error; another user may reuse it   | Pass          |
| TC-08 | Add the same Pokémon to a collection twice     | One entry                                     | Pass          |
| TC-09 | Another user opens or changes a collection     | Friendly 403 page                             | Pass          |
| TC-10 | Collection id is not a number                  | Friendly 404 page                             | Pass          |
| TC-11 | User saves a note twice                        | One note, edited in place                     | Pass          |
| TC-12 | Empty, blank or over-long note                 | Validation error                              | Pass          |
| TC-13 | Register a new user                            | Signed in and sent to `/pokedex`              | Pass          |
| TC-14 | Register an address that already exists        | Duplicate error                               | Pass          |
| TC-15 | Register a Gmail alias of an existing account  | Normalized duplicate detected                 | Pass          |
| TC-16 | Submit an empty registration form              | Required-field errors                         | Pass          |
| TC-17 | Login with a valid password                    | Session created                               | Pass          |
| TC-18 | Login with an invalid password                 | Guest remains unauthenticated                 | Pass          |
| TC-19 | Login with a Gmail alias                       | Normalized account found                      | Pass          |
| TC-20 | Search by name, number and type                | Matching Pokémon, paginated 24 per page       | Pass          |
| TC-21 | PokéAPI request succeeds twice                 | Second answer served from the cache           | Pass          |
| TC-22 | PokéAPI fails and a saved copy exists          | Saved copy shown with a banner                | Pass          |
| TC-23 | PokéAPI fails and nothing is saved             | Friendly 503 page, landing page still loads   | Pass          |
| TC-24 | Unknown Pokémon                                | 404 page, not retried                         | Pass          |
| TC-25 | Pokémon with a form-suffixed API name          | Listed and searchable by its species name     | Pass          |

Final validation: see [testing.md](testing.md) for the name of the Pest or
PHPUnit test behind each row and for how to run it. `php artisan test`
runs the whole suite.

## 8. Load-time results

Measured with `php artisan pokedex:benchmark --runs=3` on 2026-12-18
(details and browser timings in [performance.md](performance.md)):

| Page                           | Cold cache | Warm cache | PokéAPI requests |
| ------------------------------ | ---------: | ---------: | ---------------- |
| Pokédex list (`/pokedex`)      |  1442.3 ms |    20.8 ms | 26 → 0           |
| Pokémon detail (`/pokedex/25`) |  1678.1 ms |    23.3 ms | 5 → 0            |

Fetching 24 Pokémon took 10.5 s one by one and 0.7 s with a request pool
(about 15 times faster). Results vary by network, database, hardware and
cache state.

## 9. Challenges and solutions

### Network failures

PokéAPI can be slow or unreachable. The service retries, keeps saved copies
for 30 days, and pauses the API after a failure so one outage does not cost a
retry cycle per card. A pause longer than a whole retry cycle stops a hanging
server from being probed again at once.

### Duplicate registration

Gmail treats dots and `+tags` as the same inbox. The app stores a normalized
copy of every address, enforces it with a unique index and checks it at
registration and login. The first version also verified a six-digit code by
email; the current version uses standard registration without that step.

### Misleading API names

PokéAPI names about 35 Pokémon after their default form (`giratina-altered`).
The index and detail pages now take names from the species endpoint, and cached
copies saved before the change are not reused.

### Typing while a search is loading

A debounced search box can overwrite what the user typed when the response to
an earlier keystroke arrives. The search box now ignores the echo of its own
request, so no keystroke is lost.

### Errors before the layout exists

Laravel can raise a 404 while binding a route, before the shared Inertia
props are loaded. The Inertia middleware now runs before route binding so even
those error pages render inside the normal layout.

## 10. Work distribution

| Member                 | Responsibilities                                                         |
| ---------------------- | ------------------------------------------------------------------------ |
| Emilia Angela A. Simon | Project lead, QA, Laravel backend, database, authentication, API service |
| Mariela Anne Sanchez   | React/Inertia frontend, responsive components, navigation                |
| Chloe Morano           | Documentation, styling review, report and disclosure                     |

The team collaborated on validation and final testing.

## 11. AI tool disclosure

GitHub Copilot was used on the first version to:

- Review and explain existing code.
- Implement authentication, API fallback, the favorites UI and tests.
- Create documentation and report tables.
- Run build, test, formatting and static-analysis checks.

Claude Code was used to rebuild the Pokédex experience in this repository: the
Pokédex, detail, favorites and collections pages, the notes and collections
backend, the resilient API service, the visual design and animation, the tests
and these documents. The project team reviewed the generated changes and ran
the final validation commands.
