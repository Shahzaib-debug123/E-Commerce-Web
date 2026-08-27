import { NavLink } from "react-router-dom";
import { useState } from "react";

function Navbar({
  cart = [],
  cartCount = 0,
  setCart,
  theme,
  toggleTheme,
}) {
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  // ==============================
  // INCREASE QUANTITY
  // ==============================

  const increaseQuantity = (id) => {
    setCart((currentCart) =>
      currentCart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )
    );
  };

  // ==============================
  // DECREASE QUANTITY
  // ==============================

  const decreaseQuantity = (id) => {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // ==============================
  // REMOVE
  // ==============================

  const removeFromCart = (id) => {
    setCart((currentCart) =>
      currentCart.filter((item) => item.id !== id)
    );
  };

  // ==============================
  // TOTAL
  // ==============================

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <>
      {/* =====================================
          NAVBAR
      ====================================== */}

      <nav className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

          {/* LOGO */}

          <NavLink to="/" className="group">
            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-xl font-black shadow-lg shadow-blue-600/20 transition group-hover:scale-105">
                E
              </div>

              <div>
                <h1 className="text-lg font-black tracking-tight text-white">
                  Elite<span className="text-blue-500">Store</span>
                </h1>

                <p className="text-[10px] uppercase tracking-[0.25em] text-slate-500">
                  Premium Shopping
                </p>
              </div>

            </div>
          </NavLink>

          {/* =====================================
              DESKTOP NAVIGATION
          ====================================== */}

          <div className="hidden items-center gap-2 md:flex">

            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `rounded-lg px-4 py-2 text-sm font-medium transition ${
                    isActive
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                      : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}

          </div>

          {/* =====================================
              RIGHT SIDE
          ====================================== */}

          <div className="flex items-center gap-2">

            {/* THEME BUTTON */}

            <button
              type="button"
              onClick={toggleTheme}
              title={
                theme === "dark"
                  ? "Switch to Light Mode"
                  : "Switch to Dark Mode"
              }
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-lg transition hover:bg-white/10"
            >
              {theme === "dark" ? "☀️" : "🌙"}
            </button>

            {/* CART */}

            <button
              type="button"
              onClick={() =>
                setCartOpen((previous) => !previous)
              }
              className="relative flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 transition hover:bg-white/10"
            >
              <span className="text-lg">
                🛒
              </span>

              <span className="hidden text-sm font-semibold text-white sm:block">
                Cart
              </span>

              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-600 px-1 text-[10px] font-bold text-white">
                {cartCount}
              </span>
            </button>

          </div>
        </div>

        {/* =====================================
            MOBILE NAVIGATION
        ====================================== */}

        <div className="flex gap-2 overflow-x-auto border-t border-white/5 px-6 py-3 md:hidden">

          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "bg-white/5 text-slate-300"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}

        </div>
      </nav>

      {/* =====================================
          CART PANEL
      ====================================== */}

      {cartOpen && (
        <div className="fixed right-5 top-20 z-[100] w-[390px] max-w-[calc(100vw-40px)] overflow-hidden rounded-2xl border border-white/10 bg-slate-900 shadow-2xl shadow-black/50">

          {/* HEADER */}

          <div className="flex items-center justify-between border-b border-white/10 p-5">

            <div>
              <h2 className="text-lg font-bold text-white">
                Shopping Cart
              </h2>

              <p className="text-sm text-slate-500">
                {cartCount} item
                {cartCount !== 1 ? "s" : ""}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setCartOpen(false)}
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white"
            >
              ✕
            </button>

          </div>

          {/* ITEMS */}

          <div className="max-h-[420px] overflow-y-auto p-4">

            {cart.length === 0 ? (
              <div className="py-12 text-center">

                <div className="text-5xl">
                  🛒
                </div>

                <h3 className="mt-4 font-bold text-white">
                  Your cart is empty
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  Add some products to get started.
                </p>

              </div>
            ) : (
              <div className="space-y-4">

                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-white/10 bg-white/[0.03] p-3"
                  >

                    <div className="flex gap-3">

                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-20 w-20 rounded-lg object-cover"
                      />

                      <div className="min-w-0 flex-1">

                        <h3 className="truncate text-sm font-bold text-white">
                          {item.name}
                        </h3>

                        <p className="mt-1 text-sm font-semibold text-blue-400">
                          Rs. {item.price.toLocaleString()}
                        </p>

                        <div className="mt-3 flex items-center justify-between">

                          {/* QUANTITY */}

                          <div className="flex items-center overflow-hidden rounded-lg border border-white/10">

                            <button
                              type="button"
                              onClick={() =>
                                decreaseQuantity(item.id)
                              }
                              className="px-3 py-1.5 text-white hover:bg-white/10"
                            >
                              −
                            </button>

                            <span className="px-3 text-sm font-bold text-white">
                              {item.quantity}
                            </span>

                            <button
                              type="button"
                              onClick={() =>
                                increaseQuantity(item.id)
                              }
                              className="px-3 py-1.5 text-white hover:bg-white/10"
                            >
                              +
                            </button>

                          </div>

                          {/* REMOVE */}

                          <button
                            type="button"
                            onClick={() =>
                              removeFromCart(item.id)
                            }
                            className="text-xs text-red-400 hover:text-red-300"
                          >
                            Remove
                          </button>

                        </div>
                      </div>
                    </div>
                  </div>
                ))}

              </div>
            )}

          </div>

          {/* FOOTER */}

          {cart.length > 0 && (
            <div className="border-t border-white/10 p-5">

              <div className="flex items-center justify-between">

                <span className="text-slate-400">
                  Total
                </span>

                <span className="text-xl font-black text-blue-400">
                  Rs. {totalPrice.toLocaleString()}
                </span>

              </div>

              <button
                type="button"
                onClick={() => setCheckoutOpen(true)}
                className="mt-4 w-full rounded-xl bg-blue-600 px-5 py-3.5 font-bold text-white transition hover:bg-blue-500 active:scale-[0.98]"
              >
                Proceed to Checkout →
              </button>

            </div>
          )}

        </div>
      )}

      {/* =====================================
          CHECKOUT MODAL
      ====================================== */}

      {checkoutOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm">

          <div className="w-full max-w-lg overflow-hidden rounded-3xl border border-white/10 bg-slate-900 shadow-2xl">

            {/* HEADER */}

            <div className="flex items-center justify-between border-b border-white/10 p-6">

              <div>
                <h2 className="text-2xl font-black text-white">
                  Checkout
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Complete your order
                </p>
              </div>

              <button
                type="button"
                onClick={() => setCheckoutOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white"
              >
                ✕
              </button>

            </div>

            {/* FORM */}

            <div className="space-y-5 p-6">

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-300">
                  Full Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your full name"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-600 focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-300">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-600 focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-300">
                  Delivery Address
                </label>

                <textarea
                  rows="3"
                  placeholder="Enter your complete address"
                  className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-600 focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-300">
                  Payment Method
                </label>

                <select className="w-full rounded-xl border border-white/10 bg-slate-800 px-4 py-3 text-white outline-none focus:border-blue-500">
                  <option>
                    Cash on Delivery
                  </option>

                  <option>
                    Bank Transfer
                  </option>
                </select>
              </div>

              {/* TOTAL */}

              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">

                <div className="flex items-center justify-between">

                  <span className="text-slate-400">
                    Order Total
                  </span>

                  <span className="text-xl font-black text-blue-400">
                    Rs. {totalPrice.toLocaleString()}
                  </span>

                </div>

              </div>

              {/* PLACE ORDER */}

              <button
                type="button"
                onClick={() => {
                  alert("Order placed successfully!");

                  setCheckoutOpen(false);
                  setCartOpen(false);
                  setCart([]);
                }}
                className="w-full rounded-xl bg-green-600 px-5 py-4 font-bold text-white transition hover:bg-green-500 active:scale-[0.98]"
              >
                ✓ Place Order
              </button>

            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;