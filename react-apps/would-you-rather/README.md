<h1 align="center">🤔 Would You Rather?</h1>

<p align="center">
  A polling app where users answer and create "Would you rather…?" questions and compete on a leaderboard.<br>
  Final project for Udacity's <strong>React & Redux</strong> course.
</p>

---

## ✨ Features

| Page | Route | What it does |
|---|---|---|
| Login | `/login` | Pick a user to sign in as (no password, mock users) |
| Home | `/` and `/answered` | Unanswered and answered questions, newest first |
| Question | `/questions/:question_id` | Vote on a question, or see results as "X out of Y votes" per option |
| New question | `/add` | Create a question with two options |
| Leaderboard | `/leaderboard` | Users ranked by questions asked plus answered |
| Not found | `/*` | 404 page for unknown routes and questions |

All pages except Login are protected by a `PrivateRoute`.

## 🛠️ Built with

- **React** (Create React App)
- **Redux**, **React-Redux**, **Redux Thunk**
- **React Router DOM**
- `react-redux-loading` for the loading bar
- A mock database in `src/utils/_DATA.js`

## 🗂️ Structure

```text
src/
├── actions/       # authedUser, users, questions, shared (initial data)
├── reducers/      # authedUser, users, questions
├── middleware/    # logger + thunk
├── components/    # App, Nav, Login, Home, Question, QuestionPage, NewQuestion, LeaderBoard, …
└── utils/         # _DATA.js (fake database) and api.js
```

## 💻 Run locally

Requires Node.js and npm.

```bash
git clone https://github.com/AhmedElbedfy/would-you-rather.git
cd would-you-rather
npm install
npm start
# open http://localhost:3000
```

Production build:

```bash
npm run build
```

## 🗄️ Data model

**Users**

| Attribute | Type | Description |
|---|---|---|
| `id` | String | Unique identifier |
| `name` | String | First and last name |
| `avatarURL` | String | Path to the avatar image |
| `questions` | Array | IDs of questions this user created |
| `answers` | Object | Question ID → `'optionOne'` or `'optionTwo'` |

**Questions**

| Attribute | Type | Description |
|---|---|---|
| `id` | String | Unique identifier |
| `author` | String | Author's user ID |
| `timestamp` | String | When the question was created |
| `optionOne`, `optionTwo` | Object | `{ votes: [userIds], text: String }` |

The app talks to the database through four methods in `_DATA.js`: `_getUsers()`, `_getQuestions()`, `_saveQuestion(question)` and `_saveQuestionAnswer({ authedUser, qid, answer })`.

## 🚀 Deployment

The production build lives in the `live/` folder of this project inside [frontend-portfolio](https://github.com/AhmedElbedfy/frontend-portfolio), which GitHub Pages serves at https://ahmedelbedfy.github.io/frontend-portfolio/react-apps/would-you-rather/live/. Routes use `HashRouter` so page refreshes work on Pages.

To publish a new version:

```bash
npm install
# Node 17 or newer needs the legacy OpenSSL flag for this older react-scripts
NODE_OPTIONS=--openssl-legacy-provider npm run build
rm -rf live && cp -r build live
git add live && git commit -m "Rebuild Would You Rather" && git push
```
