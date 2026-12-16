<h1 align="center">✈️ TRVL</h1>

<p align="center">
  A responsive travel landing site built with <strong>React</strong>: full-screen video hero, destination cards, and a mobile navigation menu.
</p>

---

## ✨ Features

| Page | Route |
|---|---|
| Home: video hero ("Adventure Awaits") and destination cards | `/` |
| Services | `/services` |
| Products | `/products` |
| Sign up | `/sign-up` |

- **Responsive navbar** that turns into a hamburger menu on small screens.
- **Background video** hero section (`public/videos/`).
- **Destination cards** with image zoom on hover.
- Footer with newsletter sign-up, link columns and social icons.

## 🛠️ Built with

- **React** (Create React App), **React Router DOM**
- **CSS3** (component stylesheets, media queries)
- Font Awesome icons

## 🗂️ Structure

```text
src/
├── App.js
└── components/
    ├── Navbar.js / .css
    ├── HeroSection.js / .css
    ├── Cards.js, CardItem.js / Cards.css
    ├── Button.js / .css
    ├── Footer.js / .css
    └── pages/        # Home, Services, Products, SignUp
public/
├── images/
└── videos/
```

## 💻 Run locally

Requires Node.js and npm.

```bash
git clone https://github.com/AhmedElbedfy/trvl.git
cd trvl
npm install
npm start
# open http://localhost:3000
```
