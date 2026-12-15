# Evolution of a World: A Pokédex Journey

Final project for IT 110 (Web Systems and Technologies). Visitors travel through the Pokémon generations, and logged-in users save favorite Pokémon with personal notes. Data comes from [PokéAPI](https://pokeapi.co).

## Features

- Registration, login and logout (Laravel React starter kit)
- Paginated Pokémon list and one chapter per generation
- Favorites backend: add, view, edit and delete, limited to the owner
- API responses cached for 24 hours, since Pokémon data rarely changes
- Retry on failed requests, with a local backup of names and pictures

**In progress:** favorites page and buttons, chapter introductions, transitions and styling.

## Tech stack

Laravel 13, Inertia.js, React 19 (TypeScript), PostgreSQL, Tailwind CSS

## Requirements

- PHP 8.3 or newer, with `pdo_pgsql` and `pgsql` enabled
- Composer, Node.js, Git and PostgreSQL

## Setup (Windows PowerShell)

1. Clone and install:

   ```
   git clone https://github.com/emiliaangelasimon/it110.git
   cd it110
   composer install
   npm install
   copy .env.example .env
   php artisan key:generate
   ```

2. In `.env`, replace the database lines with your own settings:

   ```
   DB_CONNECTION=pgsql
   DB_HOST=127.0.0.1
   DB_PORT=5432
   DB_DATABASE=pokedex
   DB_USERNAME=postgres
   DB_PASSWORD=your_password
   ```

3. Create the tables (answer **yes** if asked to create the database):

   ```
   php artisan migrate
   ```

4. Run these in two separate terminals:

   ```
   php artisan serve
   ```

   ```
   npm run dev
   ```

5. Open http://127.0.0.1:8000 and register.

If asked to verify your email, no real email is sent with the default mail setting. Copy the verification link from `storage/logs/laravel.log` and open it in the same browser.

## Pages

| Address | Shows |
|---|---|
| `/pokemon?page=2` | Paginated list |
| `/chapters/1` to `/chapters/9` | Pokémon by generation |

Both require login.

## Tests

```
php artisan test --filter=FavoriteTest
```

## Challenge and solution

Requests to PokéAPI were reset on one Wi-Fi network but worked on a phone hotspot. We added request retries and saved a local copy of the names (`storage/app/pokemon-backup.json`) and pictures (`public/sprites`).

## Team

| Role | Member |
|---|---|
| Project Lead / QA | |
| Backend Lead | Emilia Angela A. Simon |
| Frontend Lead | Mariela Anne Sanchez |
| Documentation & Styling Lead | Chloe Morano |

## Credits and disclosure

- Data: PokéAPI. Pictures: the PokeAPI/sprites repository on GitHub. Pokémon belongs to its respective owners.
- Template: Laravel React starter kit.
- AI tools: Claude helped with setup, troubleshooting, this README, and code for the API service, chapter page and missing-data check. *(Add any other AI tools or borrowed code your group used.)*
