<h1 align="center">💬 Quote of the Day</h1>

<p align="center">
  A small JavaScript app that shows a random inspirational quote with its author at the click of a button.<br><br>
  <a href="https://ahmedelbedfy.github.io/Rand-Route-temp/"><strong>🌐 Try it live →</strong></a>
</p>

---

## ✨ Features

- **28 curated quotes** stored in a JavaScript array, each with its author.
- **New quote on click:** picks a random quote every time you press the button.
- **Custom typography:** Impact font bundled locally in `css/fonts/`.
- **No dependencies:** plain HTML, CSS and JavaScript.

## 🗂️ Structure

```text
Rand-Route-temp/
├── index.html
├── favicon.svg
├── css/
│   ├── style.css
│   └── fonts/          # Impact font files
└── js/
    └── index.js        # Quotes array + random picker
```

## ➕ Add a quote

Append an object to the `quotes` array in `js/index.js`:

```javascript
{
    quote: "“Your quote here.”",
    author: "― Author Name"
},
```

## 💻 Run locally

```bash
git clone https://github.com/AhmedElbedfy/Rand-Route-temp.git
cd Rand-Route-temp
python3 -m http.server 8000
# open http://localhost:8000
```

## 🚀 Deployment

Published with **GitHub Pages** from the `main` branch root.
