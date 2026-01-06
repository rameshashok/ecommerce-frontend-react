# Modern Ecommerce Frontend

A responsive React + TypeScript ecommerce application built with Vite and Tailwind CSS. Features product browsing, search, shopping cart, user authentication, and order management with seamless Spring Boot API integration.

## 🚀 Features

- 🛍️ **Product Catalog** - Browse products with categories and search
- 🔍 **Advanced Search** - Real-time product search with filters
- 🛒 **Shopping Cart** - Add/remove items with quantity management
- 🔐 **Authentication** - JWT-based login/signup system
- 📦 **Order Management** - Place orders with inventory updates
- 📱 **Responsive Design** - Mobile-friendly modern UI
- 🎨 **Modern UI** - Gradient backgrounds, animations, and professional icons

## 🛠️ Tech Stack

- **Frontend:** React 19, TypeScript, Vite
- **Styling:** Tailwind CSS v4
- **State Management:** React Context API
- **Authentication:** JWT tokens
- **Icons:** Custom SVG icons
- **Backend Integration:** REST API calls

## 📋 Prerequisites

- Node.js 18+
- Spring Boot backend running on `http://localhost:8081`

## 🚀 Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/rameshashok/ecommerce-frontend-react.git
   cd ecommerce-frontend-react
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🌐 Backend Integration

This frontend connects to a Spring Boot REST API with the following endpoints:

- `POST /api/auth/signup` - User registration
- `POST /api/auth/signin` - User login
- `GET /api/products` - Get all products
- `GET /api/products/search` - Search products
- `GET /api/categories` - Get categories
- `POST /api/orders` - Create order

## 📱 Usage

1. **Browse Products** - View products on the main page
2. **Search** - Use the search bar to find specific products
3. **Filter by Category** - Click categories in the sidebar
4. **Add to Cart** - Click "Add to Cart" on any product
5. **View Cart** - Click the cart icon in the header
6. **Authentication** - Click "Sign In" to login or create account
7. **Checkout** - Click "Checkout" in cart (requires authentication)

## 🎨 Design Features

- **Gradient Backgrounds** - Modern blue to purple gradients
- **Smooth Animations** - Hover effects and transitions
- **Professional Icons** - Custom SVG icons throughout
- **Responsive Grid** - Adaptive product layout
- **Loading States** - Beautiful loading animations
- **Error Handling** - User-friendly error messages

## 📂 Project Structure

```
src/
├── components/     # Reusable UI components
│   ├── Header.tsx
│   ├── ProductCard.tsx
│   ├── AuthModal.tsx
│   └── CartModal.tsx
├── context/        # React Context providers
│   ├── AuthContext.tsx
│   └── CartContext.tsx
├── pages/          # Page components
│   └── ProductsPage.tsx
├── services/       # API service layer
│   └── api.ts
├── types/          # TypeScript interfaces
│   └── index.ts
└── App.tsx         # Main application component
```

## 🔐 Authentication Flow

1. User clicks "Sign In" button
2. Modal opens with login/signup form
3. JWT token received and stored in localStorage
4. User can access protected features (checkout)
5. Token automatically included in API requests

## 🛒 Shopping Cart Features

- Add products with single click
- Update quantities with +/- buttons
- Remove items with trash icon
- Real-time total calculation
- Persistent cart state
- Checkout with inventory updates

## 🚀 Deployment

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy the `dist` folder** to your hosting service

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🔗 Related Projects

- [Ecommerce Backend API](https://github.com/rameshashok/ecommerce-backend) - Spring Boot REST API

---

**Built with ❤️ using React, TypeScript, and Tailwind CSS**