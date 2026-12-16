<h1 align="center">🧭 Landing Page: Manipulating the DOM</h1>

<p align="center">
  A Udacity Front-End Nanodegree project that turns a static landing page into an interactive one using vanilla JavaScript.<br><br>
  <a href="https://ahmedelbedfy.github.io/while-learning-projects/udacity/landing-page/"><strong>🌐 View it live →</strong></a>
  <br><sub>(the live copy is hosted in my <a href="https://github.com/AhmedElbedfy/while-learning-projects">Learning Projects</a> site)</sub>
</p>

---

## ✨ Features

| # | Feature | How it works |
|:-:|---|---|
| 1 | Dynamic navigation | The nav menu is built automatically from the page's sections |
| 2 | Active section highlight | Uses `getBoundingClientRect()` to detect the section in view and highlight it and its nav link |
| 3 | Smooth scroll to section | Clicking a nav item scrolls to its section with `scrollIntoView()` |
| 4 | Collapsible sections | Each section can be collapsed and expanded |
| 5 | Scroll-to-top button | Appears as you scroll down |
| 6 | Auto-hiding navbar | The fixed navbar hides while you are not scrolling |

## 🛠️ Built with

- **HTML5**, **CSS3**
- **Vanilla JavaScript** (DOM manipulation, scroll events)

## 🗂️ Structure

```text
landing-page/
├── index.html
├── css/
│   └── styles.css
└── js/
    └── app.js     # All interactive behavior
```

## 💻 Run locally

```bash
git clone https://github.com/AhmedElbedfy/landing-page.git
cd landing-page
python3 -m http.server 8000
# open http://localhost:8000
```

## 📖 References I used

- [getBoundingClientRect() in JavaScript DOM](https://www.youtube.com/watch?v=MKpZadkuT-0)
- [onscroll event (W3Schools)](https://www.w3schools.com/Jsref/event_onscroll.asp)
- [How to create a scroll-to-top button (W3Schools)](https://www.w3schools.com/howto/howto_js_scroll_to_top.asp)
- [Element.scrollIntoView() (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/Element/scrollIntoView)
