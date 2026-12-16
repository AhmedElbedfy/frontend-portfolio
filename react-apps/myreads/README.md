<h1 align="center">📚 MyReads</h1>

<p align="center">
  A bookshelf app to sort books into <strong>Currently Reading</strong>, <strong>Want to Read</strong> and <strong>Read</strong>, and search for new ones.<br>
  Final project for Udacity's <strong>React Fundamentals</strong> course.
</p>

---

## ✨ Features

- **Three shelves** on the main page, each listing its books with cover, title and authors.
- **Move books** between shelves (or remove them) from a dropdown on each book.
- **Search page** (`/search`) that queries the Udacity Books API as you type and shows each result's current shelf.
- Shelf choices are saved on the backend, keyed to a token stored in your browser.

> The backend only returns results for a fixed list of terms, listed in [SEARCH_TERMS.md](SEARCH_TERMS.md). Searching for anything else returns no books.

## 🛠️ Built with

- **React** (Create React App)
- **React Router DOM**
- **PropTypes**
- Udacity's Books API (`src/BooksAPI.js`)

## 🗂️ Structure

```text
src/
├── App.js                 # Routes: / and /search
├── BooksAPI.js            # getAll, get, update, search
├── Pages/
│   ├── MainPage.js        # The three shelves
│   ├── SearchPage.js      # Search input and results
│   └── Components/
│       ├── BookShelf.js
│       ├── Book.js
│       └── OpenSearchButton.js
└── icons/
```

The component tree is pictured in [`MyReads-Structre.png`](MyReads-Structre.png).

## 💻 Run locally

Requires Node.js and npm.

```bash
git clone https://github.com/AhmedElbedfy/MyReads.git
cd MyReads
npm install
npm start
# open http://localhost:3000
```

## 📡 Backend API

| Method | Description |
|---|---|
| `getAll()` | All books on your shelves |
| `get(bookId)` | One book's details |
| `update(book, shelf)` | Move a book to `currentlyReading`, `wantToRead`, `read` or `none` |
| `search(query)` | Books matching one of the allowed search terms |

## 🚀 Deployment

The production build lives in the `live/` folder of this project inside [frontend-portfolio](https://github.com/AhmedElbedfy/frontend-portfolio), which GitHub Pages serves at https://ahmedelbedfy.github.io/frontend-portfolio/react-apps/myreads/live/. Routes use `HashRouter` so page refreshes work on Pages.

To publish a new version:

```bash
npm install
# Node 17 or newer needs the legacy OpenSSL flag for this older react-scripts
NODE_OPTIONS=--openssl-legacy-provider npm run build
rm -rf live && cp -r build live
git add live && git commit -m "Rebuild MyReads" && git push
```
