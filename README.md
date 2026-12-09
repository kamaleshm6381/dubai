# Ard Al Jannat Foodstuff Trading LLC — Official Portal

A corporate, multi-page B2B agricultural commodity trading website built with **React 19**, **Vite**, and **Tailwind CSS**.

---

## 🌟 Key Architecture & Features

### 1. Navigation & Header
- **Dynamic Glassmorphic Header**: Transparent with zero background over the hero banner; smoothly transitions into a frosted glassmorphic card on scroll (`bg-white/85 backdrop-blur-md`).
- **Exact Positioning (Ref: Noor Trading Layout)**:
  - **Left**: Company logo (`public/Icon/Logo.jpg`) & corporate brand name.
  - **Center**: Bold, uppercase navigation links (`HOME`, `ABOUT`, `PRODUCTS`, `WHY CHOOSE US`, `CONTACT US`).
  - **Right**: Direct commercial phone line (`+971 50 6882868`).
- **Mobile Responsive Drawer**: Clean touch-enabled drawer navigation.

### 2. Multi-Page Architecture
- **Home (`/`)**:
  - Interactive hero banner with both automatic (5s) and manual left/right slider controls.
  - Realistic camera-quality photography backgrounds for all 6 core categories.
  - Core commercial value highlights bar (Direct Sourcing, Lab Inspected, Containerized Bulk, Dubai Gateway).
  - Snapshot of company heritage and leadership.
  - Product showcase grid with "View Specifications" actions.
- **About Us (`/about`)**:
  - Detailed company background and trade network across the GCC.
  - Executive profile for **Muhammad Usman (Managing Director)**.
  - 4 Strategic Pillars of procurement and contract integrity.
- **Products Catalog (`/products`)**:
  - Instant live keyword search bar (searches products, varieties, and specifications).
  - Category filter pills (`All Commodities`, `Spices`, `Nuts`, `Coffee`, `Dry Fruits`, `Rice`, `Peas & Lentils`).
  - High-resolution camera photography for each product category and item.
  - **Interactive Technical Specification Drawer/Modal**: Opens complete physical parameters (calibration, moisture limits, packaging, origin).
  - Zero order buttons — strictly view and B2B inquiry actions.
- **Why Choose Us (`/why-us`)**:
  - Full Quality Assurance & food safety certification framework.
  - 6 Pillars of Commercial Advantage (Sortex cleaning, origin checks, port logistics, forward contracts).
- **Contact Us (`/contact`)**:
  - Formal wholesale commodity quotation generator form.
  - Direct WhatsApp links, office hours, and commercial desk contacts in Dubai.

### 3. All 6 Commodities & Included Products
1. **Spices**: Black Pepper (500g/l - 570g/l ASTA), Cumin Seed (99.5% purity), Turmeric (Curcumin 3%-5% min).
2. **Nuts**: Cashew (W180, W240, W320, W450, Splits), Pistachio (Akbari, Ahmad Aghaei), Almond (Nonpareil, Carmel), Walnut (Halves Light Amber).
3. **Coffee**: Green Coffee (Unroasted raw beans, Plantation A, Arabica & Robusta Screen 17/18).
4. **Dry Fruits**: Dry Apricot (Size 1-4), Black Raisins, Green Raisins, Golden Raisins, Fig Dry.
5. **Rice**: Indian Basmati (1121 Steam, XXL Grain 8.35mm+), Pakistani Basmati (Super Kernel, 1121 Kainat).
6. **Peas & Lentils**: Whole Yellow Peas, Red Lentils (Masoor), Green Lentils, Yellow Lentils.

---

## 📁 Directory Structure

```
d:/Nuts Trading/
├── public/
│   ├── Icon/
│   │   └── Logo.jpg          <-- Upload your official logo here
│   └── images/               <-- High-resolution camera photos (no SVGs)
│       ├── spices.jpg
│       ├── black_pepper.jpg
│       ├── cumin_seed.jpg
│       ├── turmeric.jpg
│       ├── nuts.jpg
│       ├── cashew.jpg
│       ├── pistachio.jpg
│       ├── almond.jpg
│       ├── walnut.jpg
│       ├── coffee.jpg
│       ├── green_coffee.jpg
│       ├── dryfruits.jpg
│       ├── dry_apricot.jpg
│       ├── raisins.jpg
│       ├── fig_dry.jpg
│       ├── rice.jpg
│       ├── indian_rice.jpg
│       ├── pakistan_rice.jpg
│       ├── pulses.jpg
│       ├── lentils.jpg
│       ├── lentils_peas.jpg
│       ├── trade_logistics.jpg
│       └── quality_lab.jpg
├── src/
│   ├── components/
│   │   ├── Header.jsx        <-- Glassmorphic on scroll, transparent at top
│   │   ├── Footer.jsx        <-- Comprehensive corporate footer
│   │   ├── FloatingWhatsApp.jsx <-- 1-click WhatsApp drawer to Muhammad Usman
│   │   └── ScrollToTop.jsx
│   ├── data/
│   │   └── productsData.js   <-- Central commodity specifications & photos
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── AboutPage.jsx
│   │   ├── ProductsPage.jsx
│   │   ├── WhyUsPage.jsx
│   │   └── ContactPage.jsx
│   ├── App.jsx               <-- React Router configuration & scroll restoration
│   ├── main.jsx
│   └── index.css
├── package.json
└── vite.config.js
```

---

## 🚀 Running the Project

```bash
# Start local development server
npm run dev

# Build for production deployment
npm run build

# Preview production build
npm run preview
```
