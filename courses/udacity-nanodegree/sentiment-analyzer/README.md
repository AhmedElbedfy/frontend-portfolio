<h1 align="center">📰 Sentiment Analyzer: Evaluate a News Article with NLP</h1>

<p align="center">
  Paste the URL of an article or blog post and get its sentiment analysis (polarity, subjectivity, agreement, confidence, irony) from the <strong>MeaningCloud</strong> API.<br>
  Project from Udacity's <strong>Front-End Web Developer Nanodegree</strong>.
</p>

---

## ⚙️ How it works

```text
Browser (form) ──POST url──▶ Express server ──▶ MeaningCloud Sentiment API
       ▲                         │
       └──── JSON results ◀──────┘
```

1. The client checks that the input is a valid URL (`checkURL.js`).
2. It posts the URL to the Express server (`formHandler.js`).
3. The server calls MeaningCloud with the API key from `.env` and returns the analysis.
4. The client renders the results on the page.

The API key stays on the server, so this app needs Node.js running and cannot be hosted as a static GitHub Pages site.

## 🛠️ Built with

- **Node.js** and **Express** (with `cors`, `body-parser`, `dotenv`)
- **Webpack** (separate dev and prod configs), **Babel**, **Sass**
- **Axios**
- **Jest** for tests
- [MeaningCloud Sentiment Analysis API](https://www.meaningcloud.com/products/sentiment-analysis)

## 🗂️ Structure

```text
src/
├── client/
│   ├── index.js
│   ├── js/          # formHandler.js, checkURL.js
│   ├── styles/      # Sass partials
│   ├── views/       # index.html
│   └── __test__/    # Jest tests for the client
└── server/
    ├── index.js     # Express server (port 8081)
    ├── mockAPI.js
    └── __test__/    # Jest tests for the server
```

## 💻 Run locally

Requires Node.js, npm and a free [MeaningCloud](https://www.meaningcloud.com/developer/create-account) API key.

```bash
git clone https://github.com/AhmedElbedfy/Sentiment-Analyzer.git
cd Sentiment-Analyzer
npm install
echo "API_KEY=your_meaningcloud_key" > .env
```

| Command | What it does |
|---|---|
| `npm run build-prod` | Builds the client into `dist/` |
| `npm start` | Starts the Express server on http://localhost:8081 |
| `npm run build-dev` | Runs the webpack dev server with hot reload |
| `npm test` | Runs the Jest tests |

Build first, then start the server and open http://localhost:8081.
