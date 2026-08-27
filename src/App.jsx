import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";

import Navbar from "./Components/Navbar";
import Home from "./Pages/Home";
import Products from "./Pages/Products";
import ProductDetails from "./Pages/ProductDetails";
import About from "./Pages/About";
import Contact from "./Pages/Contact";

const products = [
  {
    id: 1,
    name: "Premium Wireless Headphones",
    price: 8999,
    category: "Electronics",
    description:
      "Premium wireless headphones with powerful sound, comfortable ear cushions and long-lasting battery life.",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    name: "Smart Watch Pro",
    price: 12999,
    category: "Electronics",
    description:
      "Modern smart watch with fitness tracking, notifications, elegant design and a bright display.",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    name: "Classic Leather Backpack",
    price: 7499,
    category: "Fashion",
    description:
      "Stylish and durable leather backpack designed for everyday use, work and travel.",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 4,
    name: "Minimal Running Shoes",
    price: 6499,
    category: "Footwear",
    description:
      "Lightweight running shoes with a comfortable fit and modern minimal design.",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 5,
    name: "Premium Sunglasses",
    price: 4999,
    category: "Fashion",
    description:
      "Elegant sunglasses with a timeless frame, perfect for casual and formal looks.",
    image:
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 6,
    name: "Modern Desk Lamp",
    price: 3999,
    category: "Home",
    description:
      "Modern LED desk lamp with a clean design, adjustable lighting and energy-efficient performance.",
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80",
  },
];

function App() {
  // ==============================
  // CART FROM LOCAL STORAGE
  // ==============================

  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem("eliteStoreCart");

      return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
      console.error("Cart loading error:", error);
      return [];
    }
  });

  // ==============================
  // THEME FROM LOCAL STORAGE
  // ==============================

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("eliteStoreTheme") || "dark";
  });

  // ==============================
  // SAVE CART
  // ==============================

  useEffect(() => {
    localStorage.setItem("eliteStoreCart", JSON.stringify(cart));
  }, [cart]);

  // ==============================
  // SAVE THEME
  // ==============================

  useEffect(() => {
    localStorage.setItem("eliteStoreTheme", theme);

    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  // ==============================
  // ADD TO CART
  // ==============================

  const addToCart = (product) => {
    setCart((currentCart) => {
      const existingProduct = currentCart.find(
        (item) => item.id === product.id
      );

      if (existingProduct) {
        return currentCart.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item
        );
      }

      return [
        ...currentCart,
        {
          ...product,
          quantity: 1,
        },
      ];
    });
  };

  // ==============================
  // CART COUNT
  // ==============================

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // ==============================
  // THEME TOGGLE
  // ==============================

  const toggleTheme = () => {
    setTheme((currentTheme) =>
      currentTheme === "dark" ? "light" : "dark"
    );
  };

  return (
    <BrowserRouter>
      <div
        className={`min-h-screen transition-colors duration-300 ${
          theme === "dark"
            ? "bg-slate-950 text-white"
            : "bg-slate-100 text-slate-900"
        }`}
      >
        <Navbar
          cart={cart}
          cartCount={cartCount}
          setCart={setCart}
          theme={theme}
          toggleTheme={toggleTheme}
        />

        <Routes>
          {/* HOME */}
          <Route
            path="/"
            element={<Home products={products} />}
          />

          {/* PRODUCTS */}
          <Route
            path="/products"
            element={<Products products={products} />}
          />

          {/* PRODUCT DETAILS */}
          <Route
            path="/products/:id"
            element={
              <ProductDetails
                products={products}
                addToCart={addToCart}
              />
            }
          />

          {/* ABOUT */}
          <Route
            path="/about"
            element={<About />}
          />

          {/* CONTACT */}
          <Route
            path="/contact"
            element={<Contact />}
          />

          {/* 404 */}
          <Route
            path="*"
            element={
              <div className="flex min-h-[70vh] items-center justify-center">
                <div className="text-center">
                  <h1 className="text-7xl font-black">
                    404
                  </h1>

                  <p className="mt-4 text-slate-500">
                    Page not found
                  </p>
                </div>
              </div>
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;