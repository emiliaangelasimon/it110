# Project Report: Evolution of a World

## 1. Project objective

Evolution of a World is a Laravel, React, and Inertia.js single-page
application that presents Pokémon data as a narrative across nine
generations. It adds authenticated, user-specific CRUD content through
favorites and personal notes.

## 2. Narrative justification

Pokémon data supports a chronological story because each generation adds a
new region, species, visual identity, and mechanical theme. The application
uses three ordered narrative sections:

1. The original Kanto region establishes the world.
2. Later generations expand regions and creature design.
3. Authentication and favorites turn the public story into a personal journey.

The generation chapter pages also provide an introduction, a data section,
and a transition to the next chapter.

## 3. Technical implementation

### Backend

- Laravel 13 with Fortify authentication.
- PostgreSQL database with Eloquent models and migrations.
- Eloquent queries and validation rules avoid raw SQL injection risks.
- `FavoritePolicy` restricts update and delete operations to the owner.
- Database unique constraints protect duplicate emails and duplicate favorites.
- Passwords use Laravel's hashed password cast.
- Pending registration records hold registration details until email verification.

### Frontend

- React 19 and TypeScript.
- Inertia.js for SPA navigation.
- Tailwind CSS responsive utilities.
- shadcn-style UI components.
- Mobile, tablet, and desktop layouts use `sm`, `md`, and `lg` breakpoints.

### API

`PokeApiService` calls PokéAPI through Laravel's HTTP client. The service:

- Uses a ten-second timeout.
- Retries failed requests three times.
- Stores page responses for 24 hours.
- Stores the full catalog for 24 hours.
- Falls back to `storage/app/pokemon-backup.json`.

The Pokédex page displays a warning when it is using local backup data.

## 4. Authentication flow

1. The user submits registration details.
2. The email is normalized and checked against `users` and
   `pending_registrations`.
3. A six-digit code is generated and hashed.
4. The code is sent through Gmail SMTP.
5. The code is validated against the pending record and ten-minute expiry.
6. A database transaction creates the real user and removes the pending record.
7. The session logs the user in.

Login uses the `web` session guard. The `remember` option creates a persistent
cookie. Laravel CSRF/XSRF protection protects form and Inertia requests.

## 5. CRUD implementation

| Operation | Implementation                                              |
| --------- | ----------------------------------------------------------- |
| Create    | A Pokédex card submits Pokémon ID, name, and optional note. |
| Read      | The favorites page lists the authenticated user's records.  |
| Update    | The user edits the personal note.                           |
| Delete    | The user removes a favorite through a confirmed request.    |

The database's `unique(['user_id', 'pokemon_id'])` constraint prevents
duplicate favorites. The policy prevents cross-user updates and deletion.

## 6. Error handling and consistency

- API failures are logged and replaced by local backup data.
- Missing API data does not delete stored favorites.
- The favorites page marks unavailable Pokémon and retains the saved note.
- Invalid email, empty fields, weak passwords, invalid codes, and expired
  codes produce user-facing validation errors.
- Concurrent registrations are protected by database uniqueness.
- A failed SMTP send removes the pending registration and displays an error.

## 7. Test-case table

| ID    | Test case                            | Expected result                   | Actual result |
| ----- | ------------------------------------ | --------------------------------- | ------------- |
| TC-01 | Guest opens `/favorites`             | Redirect to login                 | Pass          |
| TC-02 | User creates a favorite              | Favorite saved for current user   | Pass          |
| TC-03 | User saves the same Pokémon twice    | Duplicate validation error        | Pass          |
| TC-04 | User updates own note                | Note changed                      | Pass          |
| TC-05 | User updates another user's favorite | HTTP 403                          | Pass          |
| TC-06 | User deletes own favorite            | Record removed                    | Pass          |
| TC-07 | User deletes another user's favorite | HTTP 403                          | Pass          |
| TC-08 | Register a new Gmail address         | Pending record created, code sent | Pass          |
| TC-09 | Enter valid code                     | User created and authenticated    | Pass          |
| TC-10 | Enter invalid code                   | User not created, error shown     | Pass          |
| TC-11 | Enter expired code                   | User not created, error shown     | Pass          |
| TC-12 | Register an existing Gmail           | Duplicate error, no code sent     | Pass          |
| TC-13 | Register Gmail alias                 | Normalized duplicate detected     | Pass          |
| TC-14 | Register a non-Gmail address         | Validation error                  | Pass          |
| TC-15 | Submit empty registration            | Required-field errors             | Pass          |
| TC-16 | Login with valid password            | Session created                   | Pass          |
| TC-17 | Login with invalid password          | Guest remains unauthenticated     | Pass          |
| TC-18 | Login with Gmail alias               | Normalized account found          | Pass          |
| TC-19 | PokéAPI request succeeds             | Catalog response cached           | Pass          |
| TC-20 | PokéAPI request fails                | Local backup returned             | Pass          |
| TC-21 | Favorites page uses backup data      | Favorites remain readable         | Pass          |

Final validation: 64 PHPUnit tests passed with 242 assertions.

## 8. Load-time results

Measurement method:

1. Clear the Laravel cache.
2. Call `PokeApiService::list(1, 20)` once.
3. Call the same method again.
4. Record elapsed milliseconds.

| State               |    Result |
| ------------------- | --------: |
| Cold API request    | 529.56 ms |
| Warm cached request |    101 ms |

The warm request was approximately 81% faster. Results vary by network,
database, hardware, and cache state.

## 9. Challenges and solutions

### Network failures

The development network intermittently failed to reach PokéAPI. The
application now retries requests and uses a local catalog backup.

### Mail delivery

The original `MAIL_MAILER=log` setting wrote verification messages to the
Laravel log instead of sending them. Gmail SMTP was configured using a Google
App Password, and the application now sends six-digit codes.

### Duplicate registration

The original flow created the account before verification. The new flow
stores pending registration data, verifies the code, and creates the user
inside a transaction. Unique database indexes guard simultaneous requests.

### Missing favorites UI

The backend existed but no favorites React page was present. A responsive
favorites page now supports reading, editing notes, and deleting records.

## 10. Work distribution

| Member                 | Responsibilities                                                         |
| ---------------------- | ------------------------------------------------------------------------ |
| Emilia Angela A. Simon | Project lead, QA, Laravel backend, database, authentication, API service |
| Mariela Anne Sanchez   | React/Inertia frontend, responsive components, navigation                |
| Chloe Morano           | Documentation, styling review, report and disclosure                     |

The team collaborated on validation and final testing.

## 11. AI tool disclosure

GitHub Copilot was used to:

- Review and explain existing code.
- Implement authentication, API fallback, CRUD UI, and tests.
- Create documentation and report tables.
- Run build, test, formatting, and static-analysis checks.

The project team reviewed the generated changes and ran the final validation
commands.
