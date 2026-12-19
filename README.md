# Aurum Tape
## A platform for selling and sharing music beats

*Based on the Web 1 project: Aurum Records, an independent music label*

**Aurum Tape** is a platform of the Aurum Records music label where users can post and buy music beats, discuss them in comments, and read posts from Aurum Records artists.

## Project Structure

```text
aurumtape/
├── app.js
├── package.json
├── README.md
├── middleware/
│   └── logger.js
├── routes/
│   ├── pageRoutes.js
│   ├── contactRoutes.js
│   └── itemRoutes.js
├── controllers/
│   ├── pageController.js
│   ├── contactController.js
│   └── itemController.js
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

| Method | Route | Description |
| --- | --- | --- |
| `GET` | `/` | Home page (`views/index.html`) |
| `GET` | `/about` | About page with project and author info (`views/about.html`) |
| `GET` | `/contact` | Contact page with links and feedback form (`views/contact.html`) |
| `POST` | `/contact` | Validates form fields (`name`, `email`, `message`), returns `400` if missing, saves valid messages to `data/messages.json` |
| `GET` | `/search?q=...` | Displays the value of query parameter `q` (returns `400` if missing or empty) |
| `GET` | `/item/:id` | Displays the value of route parameter `id` |
| `*` | Unknown routes | 404 page (`views/404.html`) |

## How to Run

1. Check that Node.js is installed:

```bash
node -v
```

2. Unzip the archive (or clone the repository) and open the project folder in a terminal:

```bash
cd aurumtape
```

3. Install dependencies:

```bash
npm install
```

4. Start the server:

```bash
npm start
```

(or `node app.js`)

5. Open `http://localhost:3000` in your browser. You should see:

```text
Aurum Tape Express server running at http://localhost:3000
```

## Team Member Contributions

Solo project (1 student):

- **Dmitriy Rochshupkin (IT-2505)** - everything.

## Use of AI Tools

I used AI (Antigravity CLI) as an assistant for:
- routine frontend tasks and layout adjustments (e.g., sticky footer, responsive navbar with burger icon, compact contact tiles and restrained form styling);
- checking the project against the Assignment 2 requirements and fixing validation/configuration issues (`res.status(400)`, `package.json`, `@font-face` paths, HTML escaping, and `README.md`).