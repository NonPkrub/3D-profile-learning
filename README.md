# 🚀 3D Developer Portfolio (React + Three.js + GSAP + Vite)

A modern and interactive 3D developer portfolio built using **React**, **Three.js**, **GSAP**, and **Vite** — inspired by [JavaScript Mastery’s tutorial](https://youtu.be/E-fdPfRxkzQ?si=CFJ-jXLOT10N8e08).

---

## 🧩 Features
- 🌐 Interactive 3D scene with realistic lighting and motion
- ⚡ Built with **Vite** for blazing fast development
- 🌀 Smooth animations powered by **GSAP**
- 🧱 Model rendering using **@react-three/fiber** and **@react-three/drei**
- 🎨 Responsive design for desktop, tablet, and mobile
- ☁️ Easy deployment via **Vercel** or **GitHub Pages**

---

## 🛠️ Tech Stack

| Category | Tools / Libraries |
|-----------|-------------------|
| Frontend Framework | React + Vite |
| 3D Engine | Three.js + React Three Fiber |
| Animation | GSAP |
| Helpers | @react-three/drei |
| Styling | Tailwind CSS (optional) |
| Deployment | Vercel / GitHub Pages |

---

## ⚙️ Getting Started

### 1️⃣ Clone this repository
```bash
git clone https://github.com/<your-username>/<your-repo-name>.git
cd <your-repo-name>
````

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Run in development mode

```bash
npm run dev
```

This will start the local dev server (default: [http://localhost:5173](http://localhost:5173)).

---

## 🧱 Build for Production

To generate an optimized build:

```bash
npm run build
```

The output will be available in the `/dist` directory.

You can preview the build locally with:

```bash
npm run preview
```

---

## 🌍 Deploy Options

### 🔸 **Deploy to Vercel**

1. Push your project to GitHub
2. Go to [https://vercel.com](https://vercel.com)
3. Import your repo
4. Vercel will auto-detect Vite and build automatically 🚀

### 🔸 **Deploy to GitHub Pages**

1. Install the `gh-pages` package

   ```bash
   npm install gh-pages --save-dev
   ```
2. Add these scripts to your `package.json`:

   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```
3. Then deploy:

   ```bash
   npm run deploy
   ```

---

## 📂 Project Structure

```
src/
 ├── assets/           # images, models, textures
 ├── components/       # React components
 ├── models/           # 3D models (.glb, .gltf)
 ├── App.jsx           # root component
 ├── main.jsx          # React entry point
 └── styles/           # optional Tailwind or CSS
```

---

## 💡 Notes

* Make sure all model paths (`/models/...`) are correct after build.
* If using GitHub Pages, set `"base": "./"` in `vite.config.js`.
* Large 3D assets should be optimized (`.glb` compressed) before deployment.

---

## 🧑‍💻 Author

Built with ❤️ following the [JavaScript Mastery](https://www.youtube.com/@javascriptmastery) tutorial.

---

```

---

