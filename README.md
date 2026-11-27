# Zerodha Full-Stack Clone 📈

A modern, full-stack trading and investment platform inspired by **Zerodha & Kite**, engineered using the **MERN** stack (MongoDB, Express, React, Node.js) with dynamic financial charts, complete CRUD order management, and automated unit testing.

---

## 🌟 Key Features

- **Marketing & Landing Platform (`/frontend`)**:
  - Full-featured Zerodha landing experience: Hero banner, Pricing, About Us, Support & Ticket generation, and responsive Navbar/Footer.
  - Built with React, React Router v7, and Bootstrap 5.
  - Automated unit test suite with **Jest** and **React Testing Library**.

- **Kite Trading Dashboard (`/dashboard`)**:
  - Real-time stock watchlist with dynamic color indicators (profit/loss).
  - Visual financial analytics powered by **Chart.js** (Holdings Vertical Bar Graph & Watchlist Doughnut Chart).
  - Real-time Holdings & Positions tables fetched directly from MongoDB Atlas.
  - Interactive **Buy/Sell Modal** powered by React Context API (`GeneralContext`).
  - Active Orders tab displaying live submitted trades.

- **Backend REST API (`/backnend`)**:
  - RESTful architecture built with Node.js and Express.
  - MongoDB Atlas cloud integration using Mongoose ODM schemas.
  - Endpoints for querying holdings, positions, and placing orders (`/allHoldings`, `/allPositions`, `/allOrders`, `/newOrder`).
  - Pre-configured seeding scripts to populate initial market data.

---

## 🏗️ Project Architecture

```
ZERODHA/
├── frontend/               # Marketing & landing page (React SPA)
│   ├── src/
│   │   ├── landing_page/   # Home, About, Pricing, Products, Support, Signup
│   │   └── test/           # Jest unit tests (Hero.test.js)
│   └── vercel.json         # Vercel deployment & client rewrite rules
│
├── dashboard/              # Kite trading dashboard (React + Chart.js)
│   ├── src/
│   │   ├── components/     # Holdings, Positions, Orders, WatchList, BuyActionWindow
│   │   └── api.js          # Centralized dynamic API client
│   └── vercel.json         # Vercel deployment & client rewrite rules
│
└── backnend/               # Express REST API & Database models
    ├── model/              # HoldingsModel, PositionsModel, OrdersModel
    ├── schemas/            # Mongoose schemas
    ├── data/               # Seed datasets (holdings.json, positions.json)
    ├── seedHoldings.js     # Database seed runner for holdings
    ├── seedPositions.js    # Database seed runner for positions
    ├── index.js            # Express server entry point
    └── vercel.json         # Serverless API configuration
```

---

## 🛠️ Tech Stack

- **Frontend & Dashboard**: React.js, React Router, Chart.js, React-Chartjs-2, Material UI Icons, Bootstrap 5, Axios
- **Backend**: Node.js, Express.js, CORS, Dotenv, Body-Parser
- **Database**: MongoDB Atlas Cloud, Mongoose ODM
- **Testing**: Jest, React Testing Library
- **Deployment**: Vercel (Frontend & Dashboard), Render / Vercel (Backend)

---

## 🚀 Getting Started

### 1. Prerequisites
- Node.js (v18+)
- MongoDB Atlas account or local MongoDB instance

### 2. Clone the Repository
```bash
git clone https://github.com/Sushobhanbeaster/zerodha.git
cd zerodha
```

### 3. Setup Backend
```bash
cd backnend
npm install
```
Create a `.env` file in the `backnend` folder:
```env
PORT=3002
MONGO_URL=your_mongodb_connection_string
```

Seed initial database records:
```bash
node seedHoldings.js
node seedPositions.js
```

Start the API server:
```bash
npm start
# Server runs on http://localhost:3002
```

### 4. Setup Trading Dashboard
Open a new terminal:
```bash
cd dashboard
npm install
npm start
# Dashboard runs on http://localhost:3000
```

### 5. Setup Marketing Frontend
Open a third terminal:
```bash
cd frontend
npm install
# In Windows PowerShell:
$env:PORT=3001; npm start
# In macOS/Linux:
PORT=3001 npm start
# Landing page runs on http://localhost:3001
```

---

## 📡 REST API Reference

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/allHoldings` | Retrieve all equity holdings from database |
| `GET` | `/allPositions` | Retrieve all open intraday/derivative positions |
| `GET` | `/allOrders` | Retrieve all placed orders |
| `POST` | `/newOrder` | Place a new Buy/Sell order into the database |
| `POST` | `/newPosition` | Insert custom position data |
| `POST` | `/newHoldings` | Insert custom holding data |
| `GET` | `/health` | Health check endpoint returning MongoDB connection status |

---

## 🧪 Running Unit Tests

Automated component testing is set up using Jest and React Testing Library:

```bash
cd frontend
npm test -- --watchAll=false
```

---

## 🌐 Production Deployment Guide

- **Frontend & Dashboard**: Deploy as separate projects on **[Vercel](https://vercel.com)**:
  - For Dashboard: Set Root Directory to `dashboard` and Environment Variable `REACT_APP_API_URL` to your live backend URL.
  - For Frontend: Set Root Directory to `frontend` and Environment Variable `REACT_APP_DASHBOARD_URL` to your live dashboard URL.
- **Backend**: Deploy on **[Render](https://render.com)** or **Railway** as a Web Service:
  - Set Root Directory to `backnend`, Build Command to `npm install`, and Start Command to `node index.js`.
  - Add your `MONGO_URL` in Environment Variables.

---

## 📄 License
This project is open-source and created for educational purposes.
