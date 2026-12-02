# Snow Ref — Aapke AC ka Dost! (React + Vite.js)

Dark-modern, responsive HVAC & Refrigeration web application built with **React 18**, **React Router v6**, **Lucide Icons**, and **Vite.js**.

## Quick Start

Requires **Node.js 18+** (or 20 LTS):

```powershell
# Easiest on Windows: double-click start-website.bat
# Or in PowerShell (using npm.cmd if PowerShell blocks npm.ps1):
npm.cmd install
npm.cmd run dev

# Build production bundle in dist/:
npm.cmd run build
```

> If Node.js is not yet installed on Windows, install LTS quickly with:
> `winget install OpenJS.NodeJS.LTS` (then restart your terminal).

## Routes & Features
- **`/` (`HomePage`)** — Dark-modern HVAC hero inspired by reference layout, prominent service phone banner, technician photo card, animated refrigerant piping ribbon, right-side AC condenser background with overlaid **Let Us Help You Today.** query form, 8-service preview cards, testimonials, and FAQs.
- **`/services` (`ServicesPage`)** — All 8 core services (**AC Service**, **AC Installation**, **AC Piping**, **AC AMC**, **AC Repair**, **PCB Repair**, **24×7 Night Emergency**, **LPG Gas Piping**) with category filters, detail modals, Urban Company / Amazon style `+ Add` and `− qty +` steppers, and a live sticky **Cart & Customer Query** checkout panel.
- **`/used-acs` (`UsedAcsPage`)** — 9 dedicated empty picture slots (`SLOT #01` – `SLOT #09`) for second-hand ACs, **More Details & Photos** multi-angle gallery modal, **Owner Mode** in-browser photo uploader, and `+ Add` to Cart.
- **`/about` (`AboutPage`)** — Snow Ref brand story, PCB lab overview, and 4-point quality promise.
- **`/contact` (`ContactPage`)** — 24×7 helpline, workshop address, service zones, and persistent Contact form.
- **`/leads` (`LeadsPage`)** — Saved customer inquiries portal with Ticket IDs, status updates (`New`, `Weekend Follow-up`, `Contacted`, `Completed`), 1-click Call/WhatsApp follow-up, and CSV export (`snowref-customer-inquiries.csv`).

## Customization
- **Business Phone, WhatsApp, Address & Webhook**: Edit `src/config/businessConfig.js`.
- **Services, Sample Prices & Used AC Slots**: Edit `src/data/catalog.js`.
- **Real Used AC Photos**: Drop images into `public/assets/used-ac/` and list their paths in `USED_ACS_CATALOG[i].images` (e.g., `["/assets/used-ac/unit-1-front.jpg"]`), or upload directly in the browser via **Owner Mode** on `/used-acs`.
