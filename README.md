# IronPulse — Gym Supplies E-Commerce Demo UI

Front-end only demo built with React, Vite, Tailwind CSS, and React Router using hardcoded in-memory mock data (no backend, no database, no `localStorage`).

## Run Commands

```bash
npm install
npm run dev
```

## Demo Accounts

All demo accounts use password `12345`:

| Email | Password | Destination |
| --- | --- | --- |
| `user` | `12345` | Customer Catalog (`/catalog`) |
| `admin` | `12345` | Admin Screen (`/admin`) |
| `inventory` | `12345` | Inventory Owner Screen (`/inventory`) |
| `delivery` | `12345` | Delivery Screen (`/delivery`) |

## Folder Structure

```text
public/
└── images/
    └── products/
        └── ... (44 product photos + fallback.jpg)
src/
├── components/
│   ├── CustomerHeader.jsx
│   └── ProductImage.jsx
├── data/
│   └── mockData.js
├── pages/
│   ├── AdminPage.jsx
│   ├── CartPage.jsx
│   ├── CatalogPage.jsx
│   ├── CheckoutPage.jsx
│   ├── DeliveryPage.jsx
│   ├── InventoryPage.jsx
│   ├── LoginPage.jsx
│   ├── ProductDetailPage.jsx
│   └── RegisterPage.jsx
├── utils/
│   └── validation.js
├── App.jsx
├── index.css
└── main.jsx
```
