# 🏙️ GeoVista 3D — Interactive City Viewer

> A visually striking 3D city visualization tool that extrudes building footprints from **OpenStreetMap** data based on height attributes. Built with **deck.gl** (by Uber) and **MapLibre GL** — completely free, zero backend required.

![Project Preview](./assets/preview.png)

---

## ✨ What This Project Does

- 🗺️ **Fetches real building data** from OpenStreetMap via the free Overpass API
- 🏗️ **Extrudes buildings in 3D** based on actual height tags (`height`, `building:levels`)
- 🎨 **Color-codes buildings** by height using a beautiful gradient
- 🖱️ **Interactive hover tooltips** showing building name, height, and floors
- 🌍 **8 major cities** pre-configured: NYC, London, Tokyo, Paris, Dubai, Singapore, Chicago, Sydney
- ⚡ **Real-time controls**: extrusion scale, labels toggle, reset view
- 📱 **Fully responsive** design with glassmorphism UI

---

## 🛠️ Tech Stack (100% Free)

| Tool | Purpose | Cost |
|------|---------|------|
| **deck.gl** | 3D visualization, polygon extrusion | Free (Open Source by Uber) |
| **MapLibre GL** | Base map rendering | Free (Open Source) |
| **OpenStreetMap** | Building footprint data | Free |
| **Overpass API** | Query OSM data programmatically | Free |
| **CARTO Basemap** | Dark theme map tiles | Free (no API key) |
| **VS Code** | Code editor | Free |
| **GitHub Pages** | Hosting | Free |

---

## 📁 Project Structure

```
3d-city-viewer/
├── index.html          # Main HTML page
├── style.css           # All styling (dark theme, glassmorphism)
├── app.js              # All logic (MapLibre, deck.gl, OSM fetch)
├── assets/
│   └── preview.png     # Screenshot for README
└── README.md           # This file
```

---

## 🚀 Step-by-Step Execution Guide (For Non-Coders)

### Step 1: Install VS Code

1. Go to **https://code.visualstudio.com/**
2. Click the big blue **"Download"** button
3. Run the installer and follow the prompts
4. Open VS Code when done

> 💡 **Tip:** VS Code is just a fancy text editor for code. Think of it like Microsoft Word, but for websites.

---

### Step 2: Install the "Live Server" Extension

This lets you see your website instantly in your browser.

1. In VS Code, click the ** Extensions** icon on the left sidebar (looks like 4 squares with one separated)
2. Type **`Live Server`** in the search box at the top
3. Click on **"Live Server" by Ritwick Dey** (it should have millions of downloads)
4. Click the **blue "Install"** button
5. Wait a few seconds for it to install

> 💡 **What is this?** Live Server creates a mini web server on your computer so you can preview your project like a real website.

---

### Step 3: Create Your Project Folder

1. On your computer, create a new folder called **`3d-city-viewer`**
   - **Windows:** Right-click on Desktop → New → Folder → name it `3d-city-viewer`
   - **Mac:** Right-click on Desktop → New Folder → name it `3d-city-viewer`

2. Inside that folder, create these files:
   - `index.html`
   - `style.css`
   - `app.js`

   **How to create files:**
   - **Windows:** Right-click → New → Text Document → rename it (make sure to change `.txt` to `.html`, `.css`, or `.js`)
   - **Mac:** Right-click → New Document → name it properly

3. Also create a subfolder called **`assets`** inside `3d-city-viewer`

---

### Step 4: Copy the Code

1. Open VS Code
2. Click **File → Open Folder...**
3. Select your **`3d-city-viewer`** folder
4. You should see your files in the left sidebar (Explorer)
5. Click on each file and paste the code:
   - Open `index.html` → paste the HTML code → press **Ctrl+S** (or Cmd+S on Mac) to save
   - Open `style.css` → paste the CSS code → save
   - Open `app.js` → paste the JS code → save

> ⚠️ **Important:** Make sure you save each file after pasting! Unsaved files show a dot (•) next to the filename in VS Code.

---

### Step 5: Run the Project

1. Make sure `index.html` is open in the editor (click on it in the sidebar)
2. Look at the **bottom-right corner** of VS Code — you should see a button that says **"Go Live"**
3. Click **"Go Live"**
4. Your default web browser will open automatically
5. You should see the **GeoVista 3D** app loading!

> 🎉 **Congratulations!** Your 3D city viewer is now running locally.

---

### Step 6: How to Use the App

| Control | What It Does |
|---------|-------------|
| **City Dropdown** | Switch between 8 major cities |
| **Extrusion Scale Slider** | Make buildings taller or shorter |
| **Labels Toggle** | Show/hide building names on tall buildings |
| **Reset View Button** | Return to the default camera angle |
| **Mouse Drag** | Pan around the map |
| **Mouse Scroll** | Zoom in/out |
| **Right-click + Drag** | Rotate the 3D view |
| **Hover over buildings** | See building info tooltip |

---

## 🌐 Deploy to GitHub Pages (Free Hosting)

This puts your project on the internet so anyone can see it — perfect for your resume and portfolio!

### Step A: Create a GitHub Account

1. Go to **https://github.com**
2. Click **"Sign up"** and create a free account
3. Verify your email

### Step B: Create a New Repository

1. Click the **green "New"** button (or the **+** icon → "New repository")
2. Name it **`3d-city-viewer`**
3. Make sure **"Public"** is selected
4. **DO NOT** check "Add a README file" (you already have one)
5. Click **"Create repository"**

### Step C: Upload Your Files

1. On your new repository page, click **"uploading an existing file"**
2. Drag and drop ALL your project files:
   - `index.html`
   - `style.css`
   - `app.js`
   - `README.md`
   - The `assets` folder (drag the whole folder)
3. Scroll down and click **"Commit changes"**

### Step D: Enable GitHub Pages

1. In your repository, click **"Settings"** (tab at the top)
2. In the left sidebar, click **"Pages"**
3. Under **"Source"**, select **"Deploy from a branch"**
4. Under **"Branch"**, select **`main`** and folder **`/(root)`**
5. Click **"Save"**
6. Wait 1-2 minutes, then refresh the page
7. You will see a green box with your live URL: `https://yourusername.github.io/3d-city-viewer/`

> 🎉 **Your project is now live on the internet!**

---

## 📝 Add to Your Resume

### Resume Bullet Points

> **3D Geospatial Visualization Tool** | HTML, CSS, JavaScript, deck.gl, MapLibre GL
> - Built an interactive 3D city viewer that fetches and renders real OpenStreetMap building data with height-based extrusion
> - Integrated deck.gl (Uber) and MapLibre GL for high-performance WebGL rendering of 10,000+ polygons
> - Implemented dynamic color gradients, hover tooltips, and real-time extrusion controls
> - Deployed via GitHub Pages with zero backend infrastructure — 100% client-side architecture

### Skills to List

- **Frontend:** HTML5, CSS3, JavaScript (ES6+)
- **Visualization:** deck.gl, MapLibre GL, WebGL
- **Data:** OpenStreetMap, Overpass API, GeoJSON
- **Tools:** VS Code, GitHub, GitHub Pages

---

## 🎨 Add to Your Portfolio

### Portfolio Entry Template

**Title:** GeoVista 3D — Interactive City Viewer

**Description:**
> A production-ready 3D geospatial visualization tool that transforms raw OpenStreetMap building data into stunning, interactive 3D cityscapes. Users can explore 8 major world cities with real-time extrusion controls, height-based color coding, and smooth camera animations. Built entirely with free, open-source tools.

**Key Features to Highlight:**
- ✅ Real-time 3D building extrusion from live OSM data
- ✅ 8 pre-configured major cities with optimized camera angles
- ✅ Glassmorphism UI design with responsive layout
- ✅ Zero-cost stack: deck.gl + MapLibre + OSM + GitHub Pages
- ✅ Fully client-side — no server or API keys required

**Live Demo:** `https://gowshik-gis.github.io/geovista-3d-webgis/`
**GitHub Repo:** `https://github.com/gowshik-gis/geovista-3d-webgis`

---

## 🔧 Troubleshooting

| Problem | Solution |
|---------|----------|
| "Go Live" button not showing | Make sure you installed the Live Server extension and restarted VS Code |
| Map shows but no 3D buildings | Wait 10-30 seconds — OSM data is being fetched. If still blank, check your internet connection |
| Buildings look flat | Drag with right-click to tilt the camera, or click "Reset View" |
| Colors look weird | Make sure `style.css` is saved and in the same folder as `index.html` |
| GitHub Pages shows 404 | Make sure you selected `main` branch and `/(root)` folder in Settings → Pages |

---

## 📚 What You Learned

By building this project, you now understand:

1. **How web maps work** — tiles, coordinates, zoom levels
2. **3D rendering on the web** — WebGL, extrusion, camera angles
3. **Working with APIs** — fetching real data from OpenStreetMap
4. **GeoJSON format** — how geographic data is structured
5. **Modern CSS** — glassmorphism, gradients, responsive design
6. **JavaScript async/await** — handling API calls
7. **GitHub Pages deployment** — hosting static sites for free

---

## 📄 License

This project is open source and free to use for your portfolio, resume, or interviews.

**Data Attribution:** © OpenStreetMap contributors  
**Basemap:** © CARTO  
**Libraries:** deck.gl (Apache 2.0), MapLibre GL (BSD-3)

---

## 🙋 Need Help?

- **deck.gl docs:** https://deck.gl/docs
- **MapLibre docs:** https://maplibre.org/maplibre-gl-js/docs/
- **Overpass API:** https://wiki.openstreetmap.org/wiki/Overpass_API
- **GitHub Pages:** https://pages.github.com/

---

*Built with 💚 using 100% free and open-source tools.*
