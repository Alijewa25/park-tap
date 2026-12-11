# ParkTap

**Smart B2B Parking Platform for Baku’s Class-A Business Centers**

ParkTap is a Baku-based B2B SaaS smart parking platform and interactive MVP prototype built for Class-A commercial towers and daily commuters. It replaces ticketed, cash-heavy barrier operations with cloud-native reservations, 1-tap cashless gate access, real-time occupancy telemetry, and a localized Baku dynamic pricing engine—requiring zero upfront hardware capital (`0 AZN`) from partner business centers.

## Key Features

### B2C Driver Experience
- **Hero Booking Bar:** Select a Class-A business center, check-in/check-out window, and preview estimated AZN charges before confirming.
- **Live Interactive Baku Map:** Powered by Leaflet.js with CartoDB Positron light tiles centered on Baku (`40.3777, 49.8920`), displaying live bay availability, base vs. dynamic hourly AZN tariffs, and sorting by rate or open spots across five partner towers:
  - **Port Baku Tower** (`40.3765, 49.8602`)
  - **Azure Business Center** (`40.3812, 49.8695`)
  - **Demirchi Tower** (`40.3835, 49.8732`)
  - **Winter Park Plaza** (`40.3772, 49.8408`)
  - **ISR Plaza** (`40.3725, 49.8398`)
- **Direct Navigation Links:** Every facility card, map popup, and active pass includes direct **Google Maps** and **Waze** routing links.
- **1-Tap Reservation & Barrier Modal:** Processes simulated 1-tap cashless payment, issues a scannable digital QR pass (`PT-BKU-XXXX`) with a live countdown timer, displays **Barrier Status: OPEN** with a gate cycle toggle, and records entries in the live ledger.

### B2B Partner Platform
- **B2B Dynamic Pricing Simulator:** Facility managers can switch between partner towers and test demand from `0%` to `100%` occupancy. Crossing `75%` occupancy automatically triggers the Dynamic Pricing Engine (`+20%` to `+30%` yield boost), updating hourly rates, daily revenue KPIs, map pins, and the hourly Static vs. Dynamic SVG revenue chart (`08:00 – 20:00`) in real time.
- **Zero Cash Leakage Telemetry:** Live KPIs track Daily Revenue (`AZN`), Live Occupancy (`%`), Cash Leakage (`0 AZN - 100% Digital`), and a real-time cashless gate ledger.
- **VRIO & Commercial Onboarding:** Showcases ParkTap’s VRIO strategic advantages, three partnership tiers (**2-Month Free Pilot — 0 AZN**, **Standard SaaS Partnership**, and **Enterprise Multi-Tower**), an interactive pilot request form, and a Tariff & Settlement Rules modal.
- **EN / AZ Localization:** Instant client-side switching between English (`EN`) and Azerbaijani (`AZ`) across all navigation, controls, modals, and telemetry labels.

## Project Structure

```text
park-tap/
├── assets/
│   └── hero-baku.svg
├── app.js
├── index.html
├── styles.css
└── README.md
```

- `index.html` — Responsive light-mode markup, Tailwind CSS configuration, Leaflet CDN integration, and modal views.
- `styles.css` — Brand color variables, custom `[P]` Leaflet marker pins, range slider styling, and barrier status animations.
- `app.js` — Facility dataset, Leaflet map controller, B2B dynamic pricing simulator, SVG chart renderer, QR pass & countdown timer, onboarding form handler, and `EN` / `AZ` translation engine.
- `assets/hero-baku.svg` — Daylight architectural vector illustration for the hero banner.

## Running Locally

No build step is required.

1. Open `index.html` directly in any modern browser (internet access is used for Tailwind CSS CDN, Leaflet.js, CartoDB Positron map tiles, and Google Fonts).
2. Alternatively, serve the root directory over HTTP:

```bash
python -m http.server 8080
```

Then visit `http://localhost:8080`.

## Founding Team

- **Tahmina Aliyeva** — *Technical Lead*  
  Leads ParkTap's platform architecture, real-time B2B analytics dashboard, barrier integration, and localized Baku Dynamic Pricing algorithms.  
  LinkedIn: [tahmina-aliyeva](https://www.linkedin.com/in/tahmina-aliyeva/)

- **Lala Jafarova** — *Business Lead*  
  Leads B2B business center partnerships, market validation, commercial strategy, and investor relations in Baku.  
  LinkedIn: [lala-jafarova07](https://www.linkedin.com/in/lala-jafarova07/)

## Contact

- **Location:** Baku, Azerbaijan · Khatai & Nasimi Business Districts
- **Email:** [hello@parktap.az](mailto:hello@parktap.az)
