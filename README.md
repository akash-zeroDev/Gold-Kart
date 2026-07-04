# 💍 Gold-Kart (Jewelry E-Commerce Platform)

A full-stack e-commerce platform designed for a jewelry business. The platform supports both customers and vendors, allowing users to browse jewelry (rings, bracelets, chains, etc.) and vendors to manage their inventory.

This repository contains both the **Frontend** (React/Vite) and **Backend** (Node.js/Express) codebases.

---

## 🏗️ Project Structure

- `/Frontend`: A React application built with Vite and styled with Tailwind CSS. It acts as the landing page and storefront for the platform.
- `/Backend`: A Node.js/Express REST API using MongoDB to handle user authentication and (upcoming) inventory management.

---

## 🚀 Current Development Progress

### ✅ What is Developed
**Backend (Node.js/Express/MongoDB):**
- Database connection configuration with Mongoose.
- **User Authentication:** Registration and Login APIs.
- **Role-based Data Models:** A `User` model that differentiates between `customer` and `vendor`. Vendors have extended required fields (Business Name, GST Number, Business Address).

**Frontend (React/Vite/Tailwind):**
- **Landing Page UI:** Home page, Navbar, and Footer are designed.
- **Auth UI:** Login and Register screens are built.
- **Product Pages:** UI scaffolding for various categories (`Rings`, `Bracelets`, `Chains`, `Earrings`, `JewellerySets`, `Necklaces`).
- **Filtering UI:** Dropdowns for sorting by Price, Metal type, and Rating exist on the product pages.

### 🚧 What is Left to Develop (WIP)
Currently, the platform serves as a functional landing/auth page, but the core e-commerce engine needs to be connected:

**Backend Needs:**
- **Product/Inventory Management:** Creating Mongoose models and Express routes to Create, Read, Update, and Delete jewelry items.
- **Cart & Order System:** APIs to handle user shopping carts and process checkout/orders.
- **Payment Gateway:** Integration with a payment provider (e.g., Stripe or Razorpay).

**Frontend Needs:**
- **Dynamic Data Integration:** Replacing the hardcoded product images/prices with dynamic data fetched from the backend API.
- **Functional Filters:** Wiring up the Price/Metal/Sorting dropdowns to actually filter the data fetched from the backend.
- **State Management:** Implementing a global state (e.g., Redux or Context API) to manage the user's Cart session across pages.

---

## ⚙️ How to Run

### Backend
1. Navigate to the `Backend` folder: `cd Backend`
2. Install dependencies: `npm install`
3. Create a `.env` file with your `DB_URL`, `DB_NAME`, and `PORT`.
4. Start the server: `npm run dev`

### Frontend
1. Navigate to the `Frontend` folder: `cd Frontend`
2. Install dependencies: `npm install`
3. Start the dev server: `npm run dev`
