# Opt2deal Frontend Dashboard

This directory contains the React frontend codebase for **Opt2deal**, a modern, responsive vendor matching and CRM operations platform. It allows operational users to manage customer requests, match them with optimal vendors, track RFQ (Request for Quote) responses, upload vendor inventory via CSV, and trigger automation workflows via webhooks.

This application is built using React 19 + Vite + TailwindCSS and connects directly to the live Opt2deal production API.

---

## 🚀 Live Backend Integration

All data is fetched dynamically from the live, production backend. 

- **Primary API Base URL:** `https://opt2dealapi.opt2deal.com`
- **Automation Webhook Engine:** `https://n8n.avertisystems.com`

---

## 🛠️ Tech Stack & Key Libraries

- **Framework:** React 19 (Vite)
- **Styling:** TailwindCSS (v3.x) & PostCSS
- **Icons:** Lucide React
- **HTTP Client:** Axios
- **Routing:** React Router DOM (v7)

---

## 📂 Project Architecture & Component Structure

```
.
├── src/
│   ├── components/
│   │   ├── crm/                 # Vendor CRM views (All Products, API search, etc.)
│   │   │   ├── AllProductsView.jsx
│   │   │   ├── ProductSearchView.jsx
│   │   │   └── SearchProductsView.jsx
│   │   ├── csvUpload/           # CSV operations
│   │   │   └── CsvUploadModal.jsx
│   │   ├── shared/              # Reusable UI overlays & modals
│   │   │   ├── CustomerDetailsModal.jsx
│   │   │   ├── MatchingTable.jsx
│   │   │   ├── VendorCRMDetailsModal.jsx
│   │   │   ├── VendorResponseModal.jsx
│   │   │   └── VendorRow.jsx
│   │   ├── MatchingSheet.jsx     # Main workspace for processing matching requests
│   │   └── VendorCRMView.jsx    # Vendor CRM entry routing
│   ├── utils/
│   │   ├── api.js               # Defines backend API endpoint environment variables
│   │   └── config.jsx           # Global API mapping & configuration constants
│   ├── App.jsx                  # Root layout, routing, navigation state & authentication
│   └── main.jsx                 # Vite application mount point
```

---

## 💎 Core Features

### 1. Authentication
- Local storage persistent session state (`localStorage`).
- Clean user-centric login UI (`LoginPage.jsx`).

### 2. Matching Requests Workspace (`MatchingSheet.jsx`)
- Aggregates and displays matching customer requests.
- Queries matching vendors for each specific request.
- Real-time search filters for item descriptions.

### 3. Vendor CRM System
- **All Products View:** Comprehensive database grid displaying all uploaded/stored vendor products.
- **Search Products (API):** Instant search of product catalogs using backend search indices.

### 4. CSV Catalog Uploader
- Upload new vendor catalogs or inventory spreadsheets seamlessly (`CsvUploadModal.jsx`) directly to the server.

### 5. RFQ & Customer Offer Automation
- Integrated trigger buttons that forward payload data directly to webhook pipelines hosted on n8n (e.g., sending RFQ details to vendors, delivering optimal offers to customers).

---

## 🔗 Live Endpoint References

All connection properties are managed centrally inside `src/utils/config.jsx`:

| Endpoint / API | Method | URL / Path | Description |
| :--- | :--- | :--- | :--- |
| **All Customer Requests** | `GET` | `/api/matching/customer-requests/all` | Retrieves active matching customer request list |
| **Request-to-Vendor Match** | `GET` | `/api/matching/customer-requests/:matchId/vendors` | Fetches qualified vendors for the specific match ID |
| **RFQ Responses** | `POST` | `/api/rfq/responses` | Logs responses and updates RFQ lifecycle |
| **Vendor Search** | `GET` | `/api/matching/search?itemDescription=...` | Live query endpoint for finding specific vendor products |
| **All Products** | `GET` | `/api/products/` | Lists global product database |
| **CSV Product Upload** | `POST` | `/api/products/upload-csv` | Endpoint for uploading catalog CSVs (Multipart Form) |
| **Send Vendor RFQ** | `POST` | `https://n8n.avertisystems.com/webhook-test/send-vendor-rfq` | Webhook to dispatch RFQ emails/actions |
| **Send Customer Offer** | `POST` | `https://n8n.avertisystems.com/webhook/send-customer-offer` | Webhook to send final matched offer |

---

## 💻 Running the Project Locally

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (version 18+ recommended).

### Installation & Startup

1. **Install project dependencies:**
   ```bash
   npm install
   ```

2. **Start the local development server:**
   ```bash
   npm run dev
   ```
   *The server will start, typically running on [http://localhost:5173](http://localhost:5173).*

3. **Build the production application bundle:**
   ```bash
   npm run build
   ```
