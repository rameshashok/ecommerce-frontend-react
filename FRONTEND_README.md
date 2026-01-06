# Ecommerce Frontend

A modern React + TypeScript ecommerce frontend built with Vite and Tailwind CSS.

## Features

- 🛍️ Product browsing with categories and search
- 🛒 Shopping cart functionality
- 🔐 User authentication (login/signup)
- 📱 Responsive design
- 🎨 Modern UI with Tailwind CSS

## Prerequisites

- Node.js 18+
- Backend API running on http://localhost:8081

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open http://localhost:5173

## Backend Integration

This frontend connects to the Spring Boot backend API. Make sure the backend is running on port 8081.

### API Endpoints Used:
- `POST /api/auth/signup` - User registration
- `POST /api/auth/signin` - User login
- `GET /api/products` - Get all products
- `GET /api/products/search` - Search products
- `GET /api/categories` - Get categories
- `POST /api/orders` - Create order

## Usage

1. **Browse Products**: View all products on the main page
2. **Search**: Use the search bar to find specific products
3. **Filter by Category**: Click on categories in the sidebar
4. **Add to Cart**: Click "Add to Cart" on any product
5. **View Cart**: Click the cart icon in the header
6. **Authentication**: Click "Sign In" to login or create an account
7. **Checkout**: Click "Checkout" in the cart (requires authentication)

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Context API for state management

## Project Structure

```
src/
├── components/     # Reusable UI components
├── context/        # React Context providers
├── pages/          # Page components
├── services/       # API service layer
├── types/          # TypeScript interfaces
└── App.tsx         # Main application component
```