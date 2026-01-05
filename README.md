# Product Management Dashboard

A responsive frontend Product Management application built using **React (JavaScript)**.  
This project is developed as part of a frontend assignment and demonstrates clean UI, state management, and core frontend concepts without using any backend or APIs.
## 🚀 Features

- 📦 Display products in List View (Table) and Card View (Grid)
- 🔄 Toggle between List and Card views
- 🔍 Real-time product search by name
- ⏱ Search debounce implemented (500ms)
- ➕ Add new products using a validated form
- ✏️ Edit existing products
- 🧠 All data stored and managed in memory (React state)
- 📄 Pagination support for product list
- 📱 Fully responsive (mobile, tablet, desktop)
## 🛠 Tech Stack

- React
- JavaScript (ES6+)
- CSS / Tailwind / CSS Modules
- No backend
- No API integration

## 📋 Product Fields

Each product contains the following fields:

- Name (required)
  product-management-dashboard/
│
├── node_modules/
│
├── public/
│   └── vite.svg
│
├── src/
│   │
│   ├── assets/
│   │   └── react.svg
│   │
│   ├── components/
│   │   ├── Pagination.jsx        # Handles pagination logic & UI
│   │   ├── ProductCard.jsx       # Card view for products
│   │   ├── ProductForm.jsx       # Add/Edit product form with validation
│   │   ├── ProductTable.jsx      # List/Table view for products
│   │   ├── ViewToggle.jsx        # Toggle between List & Card views
│   │   └── ThemeToggle.jsx       # (Optional) Light/Dark theme toggle
│   │
│   ├── hooks/
│   │   └── useDebounce.js        # Custom hook for 500ms debounced search
│   │
│   ├── App.jsx                   # Main application logic
│   ├── App.css                   # App-level styles
│   ├── index.css                 # Global styles
│   └── main.jsx                  # Application entry point
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── README.md

- Price (number, required)
- Category (required)
- Stock (number)
- Description (optional)


