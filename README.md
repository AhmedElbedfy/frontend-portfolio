<h1 align="center">🛒 E-Commerce v1</h1>

<p align="center">
  A React storefront with product listing, cart and a two-step checkout, powered by <strong>Commerce.js</strong> for products and cart, and <strong>Stripe</strong> for payments (test mode).
</p>

---

## ✨ Features

| Page | Route | What it does |
|---|---|---|
| Products | `/` | Product grid pulled from Commerce.js, with "Add to cart" |
| Cart | `/cart` | Change quantities, remove items, empty the cart, see the subtotal |
| Checkout | `/checkout` | Step 1: shipping address (country, region and shipping option from Commerce.js). Step 2: review and pay with Stripe card element |

## 🛠️ Built with

- **React** (Create React App), **React Router DOM**
- **Material UI** (`@material-ui/core`, `@material-ui/icons`)
- **Commerce.js** (`@chec/commerce.js`) for products, cart and orders
- **Stripe** (`@stripe/react-stripe-js`, `@stripe/stripe-js`)
- **React Hook Form**

## 🗂️ Structure

```text
src/
├── App.js                   # Routes, cart state, Commerce.js calls
├── lib/commerce.js          # Commerce.js client
└── components/
    ├── Navbar/
    ├── Products/ (+ Product/)
    ├── Cart/ (+ CartItem/)
    └── CheckoutForm/        # Checkout stepper, AddressForm, PaymentForm, Review
```

## 💻 Run locally

Requires Node.js and npm.

```bash
git clone https://github.com/AhmedElbedfy/e-commerce-v1.git
cd e-commerce-v1
npm install
npm start
# open http://localhost:3000
```

The app uses **test-mode public keys** (`src/.env`, `src/lib/commerce.js`, `PaymentForm.jsx`). To connect your own store, replace them with your Commerce.js and Stripe public keys. Use Stripe's test card `4242 4242 4242 4242` with any future date and CVC.

## 🚀 Deployment

The production build lives in the `docs/` folder, so GitHub Pages can serve it straight from the `main` branch (Settings → Pages → Deploy from a branch → `main` / `docs`). Routes use `HashRouter` so page refreshes work on Pages.

To publish a new version:

```bash
npm install
# Node 17 or newer needs the legacy OpenSSL flag for this older react-scripts
NODE_OPTIONS=--openssl-legacy-provider npm run build
rm -rf docs && cp -r build docs && touch docs/.nojekyll
git add docs && git commit -m "Rebuild site" && git push
```
