# Aurum Tape
## A platform for selling and sharing music beats

*Based on the Web 1 project: Aurum Records, an independent music label*

**Aurum Tape** is a platform of the Aurum Records music label where users can post and buy music beats, discuss them in comments, and read posts from Aurum Records artists. Powered by **Node.js**, **Express.js**, and **PostgreSQL**.

## Project Structure

```text
aurumtape/
├── app.js
├── package.json
├── README.md
├── .env.example
├── postman_collection.json
├── db/
│   ├── index.js
│   └── schema.sql
├── docs/
│   └── er-diagram.png
├── middleware/
│   └── logger.js
├── routes/
│   ├── pageRoutes.js
│   ├── contactRoutes.js
│   ├── itemRoutes.js
│   └── apiRoutes.js
├── controllers/
│   ├── pageController.js
│   ├── contactController.js
│   ├── itemController.js
│   ├── apiController.js
│   ├── beatController.js
│   └── genreController.js
├── views/
│   ├── index.html
│   ├── about.html
│   ├── contact.html
│   └── 404.html
├── public/
│   ├── style.css
│   ├── fonts/
│   └── icons/
└── data/
    └── messages.json

```

## List of Routes

### Page Routes (HTML)

| Method | Route | Description |
| --- | --- | --- |
| `GET` | `/` | Home page (`views/index.html`) |
| `GET` | `/about` | About page with project and author info (`views/about.html`) |
| `GET` | `/contact` | Contact page with links and feedback form (`views/contact.html`) |
| `POST` | `/contact` | Validates form fields (`name`, `email`, `message`), returns `400` if missing, saves valid messages to `data/messages.json` |
| `GET` | `/search?q=...` | Displays the value of query parameter `q` (returns `400` if missing or empty) |
| `GET` | `/item/:id` | Displays the value of route parameter `id` |
| `*` | Unknown non-API routes | 404 page (`views/404.html`) |

### API Routes (JSON)

All API routes are mounted under the `/api` prefix.

| Method | Route | Description | Status Codes |
| --- | --- | --- | --- |
| `GET` | `/api/info` | Returns project name, version, description, and team info | `200` |
| `GET` | `/api/genres` | Returns all genres from PostgreSQL | `200`, `500` |
| `GET` | `/api/beats` | Returns all beats with `genre_name` and `producer_username` (`LEFT JOIN`) | `200`, `500` |
| `GET` | `/api/beats/:id` | Returns a single beat by ID | `200`, `400`, `404`, `500` |
| `POST` | `/api/beats` | Creates a new beat (`title`, `bpm`, `musical_key`, `producer_id` required) | `201`, `400`, `500` |
| `PUT` | `/api/beats/:id` | Updates an existing beat by ID | `200`, `400`, `404`, `500` |
| `DELETE` | `/api/beats/:id` | Deletes a beat by ID and returns the deleted record (`RETURNING *`) | `200`, `400`, `404`, `500` |
| `GET` | `/api/external?term=phonk` | Fetches public music track previews from the iTunes Search API | `200`, `502` |
| `*` | `/api/*` (unknown) | Returns JSON 404 error (`{ "error": "API route not found" }`) | `404` |

## Database Setup & ER Diagram

The database uses **PostgreSQL** with 5 relational tables (`users`, `genres`, `beats`, `comments`, `artist_posts`), foreign keys, and `CHECK` constraints defined in `db/schema.sql`.

## External API

This project integrates the public **iTunes Search API** via `GET /api/external?term=...` (no API key required). It returns simplified track metadata (`trackName`, `artistName`, `genre`, `releaseDate`, `previewUrl`). If the external API is unavailable, the endpoint returns `502 Bad Gateway`.

## How to Run

1. Check that Node.js and PostgreSQL are installed:

```bash
node -v
psql --version

```

2. Create a PostgreSQL database named `aurum_tape` (via `psql` or pgAdmin):

```sql
CREATE DATABASE aurumtape_db;
```

3. Unzip the archive (or clone the repository) and open the project folder in a terminal:

```bash
cd aurumtape

```

4. Install dependencies:

```bash
npm install

```

5. Copy `.env.example` to `.env` and set your PostgreSQL credentials:

```bash
cp .env.example .env

```

```env
PORT=3000
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/aurumtape_db

```

6. Start the server:

```bash
npm start

```

(or `node app.js`)

On startup, `initDb()` automatically runs `db/schema.sql`, creates the tables, and seeds initial data.

7. Open `http://localhost:3000` in your browser. You should see:

```text
Database initialized successfully
Aurum Tape running at http://localhost:3000

```

## Testing with Postman

1. Import `postman_collection.json` into Postman.
2. Make sure the server is running on `http://localhost:3000` (set in the collection variable `{{baseUrl}}`).
3. Run the 12 requests covering CRUD operations, `GET /api/info`, `GET /api/genres`, `GET /api/external`, missing fields (`400`), invalid ID (`400`), not found (`404`), and unknown API route (`404`).

## Team Member Contributions

Solo project (1 student):

* **Dmitriy Rochshupkin (IT-2505)** - everything.

## Use of AI Tools

I used AI (Antigravity CLI) as an assistant for:

* checking the project against the Assignment 3 requirements and fixing validation/configuration issues;
* debugging Assignment 3 PostgreSQL integration, Postman collection formatting, and updating `README.md`.