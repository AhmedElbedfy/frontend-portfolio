<h1 align="center">🧩 50 Projects Challenge</h1>

<p align="center">
  Small, self-contained <strong>HTML, CSS and JavaScript</strong> projects, built one at a time to sharpen front-end fundamentals.
</p>

---

## 📋 Projects

| # | Project | What it does | Code |
|:-:|---|---|---|
| 01 | Animated Navigation | Navigation bar that expands and collapses with animation | [folder](animated-navigation) |
| 02 | Background Slider | Full-screen image slider with a blurred background | [folder](background-slider) |
| 03 | Blurry Loading | Background that sharpens as a loading counter climbs | [folder](blurry-loading) |
| 04 | Dad Jokes | Random dad jokes fetched from an API | [folder](dad-jokes) |
| 05 | Drink Water | Daily water-intake tracker with filling cups | [folder](drink-water) |
| 06 | Event Keycodes | Shows `key`, `keyCode` and `code` for any key you press | [folder](event-keycodes) |
| 07 | Expanding Cards | Image panels that expand when clicked | [folder](expanding-cards) |
| 08 | FAQ Boxes | Collapsible FAQ accordion | [folder](faq-boxes) |
| 09 | Form Wave Animation | Login form with wave-animated labels | [folder](form-wave-animation) |
| 10 | Hidden Search | Search box that slides open from an icon | [folder](hidden-search) |
| 11 | Increment Container | Animated counters for social stats | [folder](increment-container) |
| 12 | Movie App | Movie search and browse using the TMDB API | [folder](movie-app) |
| 13 | Progress Steps | Step indicator with next and previous buttons | [folder](progress-steps) |
| 14 | Random Choice Picker | Type choices and let it pick one at random | [folder](random-choice-picker) |
| 15 | Rotating Navigation | Page that rotates to reveal a side menu | [folder](rotating-navigation) |
| 16 | Scroll Animation | Content boxes that slide in as you scroll | [folder](scroll-animation) |
| 17 | Sound Board | Buttons that play short sound clips | [folder](sound-board) |
| 18 | Split Landing Page | Two-sided landing page that expands on hover | [folder](split-landing-page) |
| 19 | Theme Clock | Analog and digital clock with light and dark themes | [folder](theme-clock) |

`_project-starter/` is the blank HTML/CSS/JS template each project starts from.

## 🛠️ Built with

- **HTML5**, **CSS3** (animations, transitions, Flexbox)
- **Vanilla JavaScript** (DOM, events, `fetch`)

## 💻 Run locally

Every project is a standalone page, and the root `index.html` is a gallery that links them all:

```bash
git clone https://github.com/AhmedElbedfy/frontend-portfolio.git
cd frontend-portfolio/challenges/50-projects
python3 -m http.server 8000
# open http://localhost:8000
```

## ➕ Add a new project

```bash
cp -r _project-starter new-project-name
```

Then add a card for it in `index.html` and a row in the table above.
