====================================================================
EXPLORE PUTTUR — DAKSHINA KANNADA TOURISM & LOCAL DISCOVERY GUIDE
====================================================================

Thank you for downloading the Explore Puttur project!
This is a pure HTML, CSS, and JavaScript website — no Node.js, npm,
frameworks, or build steps are required.

--------------------------------------------------------------------
1. FOLDER STRUCTURE
--------------------------------------------------------------------
Explore_Puttur/
├── index.html     (Main web page)
├── style.css      (Coastal Karnataka visual styling & responsive layout)
├── script.js      (Search, autocomplete, category filters, modal, gallery)
├── data.js        (Verified Puttur, Dakshina Kannada dataset & transport info)
├── README.txt     (This guide)
└── images/        (All bundled real Puttur photos & local illustrated cards)

IMPORTANT: Keep `index.html`, `style.css`, `script.js`, `data.js`,
and the `images/` folder together in the same parent folder so all
relative image paths (`images/...`) load properly.

--------------------------------------------------------------------
2. HOW TO EXTRACT & RUN ON ANOTHER LAPTOP
--------------------------------------------------------------------
Step 1: Unzip the archive
  - Windows: Right-click `Explore_Puttur_Tourism.zip` -> "Extract All..."
  - macOS: Double-click `Explore_Puttur_Tourism.zip`

Step 2: Open the website (2 easy options)

  Option A — Open Directly in Any Browser (Fastest)
  1. Open the extracted `Explore_Puttur` folder.
  2. Double-click `index.html` to open it in Chrome, Edge, Firefox, or Safari.

  Option B — Run via VS Code Live Server (Recommended for editing)
  1. Open Visual Studio Code.
  2. Go to File -> Open Folder... and select the extracted `Explore_Puttur` folder.
  3. Install the "Live Server" extension (if not already installed).
  4. Right-click `index.html` -> "Open with Live Server".

  Option C — Python Simple HTTP Server (Optional)
  1. Open a terminal inside the `Explore_Puttur` folder.
  2. Run: python -m http.server 8000
  3. Open http://localhost:8000 in your browser.

--------------------------------------------------------------------
3. HOW TO REPLACE OR ADD PLACE PHOTOGRAPHS
--------------------------------------------------------------------
- All place visuals live in the `images/` folder.
- To replace any illustrated card or photo with your own real photo,
  simply save your JPG image using the exact filename listed in `data.js`
  (for example: `images/gl-one-mall.jpg` or `images/padival-grand.jpg`).
- No edits to JavaScript are needed when overwriting an existing filename.

--------------------------------------------------------------------
4. NOTES
--------------------------------------------------------------------
- Real landmark photographs (Mahalingeshwara Temple, Bendru Theertha,
  Hanumagiri, Kabaka Puttur Station, CAMPCO, St. Philomena College,
  Vivekananda College, Kambala, Moode Kottige, Mangalore Tiles) are
  sourced from Wikimedia Commons under CC BY-SA 4.0.
- External links ("Directions", "View Photos", "Read current reviews",
  "View Menu", "Now Showing", KSRTC / Indian Railways portals) require
  an active internet connection when clicked.
