# Ahmed EL-Herawe — Portfolio

Cyberpunk-themed personal portfolio built with **React 19 + Vite**.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run dev server
npm run dev

# 3. Open in browser
http://localhost:5173
```

---

## 📁 Project Structure

```
portfolio/
├── public/                  ← Static files (put your photo here)
├── src/
│   ├── components/
│   │   ├── Cursor.jsx
│   │   ├── Particles.jsx
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Projects.jsx
│   │   ├── Experience.jsx
│   │   ├── Certifications.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   └── portfolioData.js  ← ✏️ Edit ALL your info here
│   ├── hooks/
│   │   └── useReveal.js
│   ├── styles/
│   │   └── globals.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── vite.config.js
└── package.json
```

---

## ✏️ How to Customize

### 1. Edit your info
Open `src/data/portfolioData.js` — everything is there:
- Name, title, bio, email, GitHub, LinkedIn
- Skills and percentages
- Tech chips
- Projects
- Experience
- Certifications

### 2. Add your photo
1. Copy your photo into the `/public` folder (e.g. `photo.jpg`)
2. Open `src/data/portfolioData.js`
3. Change `photo: null` to `photo: '/photo.jpg'`

### 3. Add a real project link
In `portfolioData.js`, update the `link` field in each project object.

---

## 🌐 Deploy to Vercel

```bash
# Build first
npm run build

# Deploy via Vercel CLI
npm i -g vercel
vercel
```

Or connect your GitHub repo directly on [vercel.com](https://vercel.com) — it auto-detects Vite.

## 🐙 Push to GitHub

```bash
git init
git add .
git commit -m "initial portfolio"
git remote add origin https://github.com/Ahmed-ELHerawe/portfolio.git
git push -u origin main
```

---

## 🛠 Built With

- React 19
- Vite 6
- React Router v7
- Vanilla CSS (no UI library)
