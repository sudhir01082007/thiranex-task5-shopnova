# ShopNova — E-commerce Product Catalog

> Full-Stack Web Development Capstone Project  
> Live URL: *deploy to get your public URL*

---

## 🗂️ Project Structure

```
shopnova/
├── index.html          # App shell (single entry point)
├── package.json        # Dev server scripts
├── netlify.toml        # Netlify deployment config
│
├── css/
│   └── style.css       # All styles (dark theme, responsive)
│
├── js/
│   ├── products.js     # Product data + helper functions
│   ├── cart.js         # Cart module (localStorage)
│   ├── router.js       # Client-side hash router
│   └── app.js          # Main app (views + wiring)
│
└── assets/             # (add images/icons here)
```

---

## ✅ Features

| Feature | Status |
|---|---|
| Modular file architecture | ✅ |
| Client-side routing (Hash Router) | ✅ |
| Home page with hero + categories | ✅ |
| Products page with filter + sort + search | ✅ |
| Product detail page with qty selector | ✅ |
| About page with team section | ✅ |
| Contact page with form validation | ✅ |
| Shopping cart with localStorage | ✅ |
| Cart badge + add/remove/qty controls | ✅ |
| Toast notifications | ✅ |
| Responsive mobile layout | ✅ |
| Dark premium UI with animations | ✅ |
| Netlify/Vercel ready | ✅ |

---

## 🚀 Run Locally

```bash
# Option 1 – using npx serve
npx serve . -p 3000

# Option 2 – just open the file
# Double-click index.html in your file explorer
```

---

## 🌐 Deploy to Netlify (Free)

1. Go to [netlify.com](https://netlify.com) → Sign up / Log in
2. Click **"Add new site"** → **"Deploy manually"**
3. Drag the entire `task5 thiranex` folder into the upload area
4. Your site goes live instantly at:  
   `https://random-name.netlify.app`

**OR** — connect GitHub:
1. Push this folder to a GitHub repository
2. In Netlify: New Site → Import from GitHub → pick the repo
3. Set **Publish directory** to `.` (root)
4. Click **Deploy** → Done!

---

## 🌐 Deploy to Vercel (Free)

```bash
# Install Vercel CLI
npm i -g vercel

# From project folder
vercel

# Follow prompts → get public URL instantly
```

---

## 📱 Pages & Routes

| Route | Page |
|---|---|
| `#/` | Home (hero, categories, featured) |
| `#/products` | All products with filter/sort/search |
| `#/products?cat=electronics` | Filtered by category |
| `#/products/5` | Product detail page |
| `#/about` | About & team |
| `#/contact` | Contact form |

---

## 🏗️ Architecture Decisions

- **No framework** — Pure HTML/CSS/JS for maximum performance
- **Module pattern** (`Cart`, `Router`) — Encapsulated, no global pollution
- **Hash routing** — Works on any static host without server config
- **localStorage** — Cart persists across page refreshes
- **Lazy render** — Views only rendered when navigated to

---

*Built as part of Full-Stack Deployment & Project Architecture Capstone — Task 5*
