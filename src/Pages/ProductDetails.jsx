import { Link, useParams } from "react-router-dom";
import { useState } from "react";

function ProductDetails({ products, addToCart }) {
  const { id } = useParams();

  const [added, setAdded] = useState(false);

  const product = products.find(
    (item) => String(item.id) === String(id)
  );

  if (!product) {
    return (
      <main className="flex min-h-[75vh] items-center justify-center px-6">
        <div className="text-center">
          <h1 className="text-5xl font-black">
            Product Not Found
          </h1>

          <p className="mt-4 text-slate-400">
            Product ID: {id}
          </p>

          <Link
            to="/products"
            className="mt-7 inline-block rounded-xl bg-blue-600 px-6 py-3 font-bold transition hover:bg-blue-500"
          >
            Back to Products
          </Link>
        </div>
      </main>
    );
  }

  const handleAddToCart = () => {
    addToCart(product);

    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 2000);
  };

  return (
    <main className="mx-auto max-w-7xl px-6 py-16">

      {/* Back */}
      <Link
        to="/products"
        className="text-sm font-semibold text-blue-400 transition hover:text-blue-300"
      >
        ← Back to Products
      </Link>

      {/* Product */}
      <div className="mt-8 grid overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] lg:grid-cols-2">

        {/* Image */}
        <div className="overflow-hidden bg-slate-900">
          <img
            src={product.image}
            alt={product.name}
            className="h-full min-h-[500px] w-full object-cover"
          />
        </div>

        {/* Details */}
        <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-16">

          {/* Category */}
          <span className="w-fit rounded-full bg-blue-500/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-blue-400">
            {product.category}
          </span>

          {/* Name */}
          <h1 className="mt-6 text-4xl font-black leading-tight sm:text-5xl">
            {product.name}
          </h1>

          {/* Price */}
          <div className="mt-5 flex items-center gap-3">
            <span className="text-3xl font-black text-blue-400">
              ${product.price.toLocaleString()}
            </span>

            <span className="text-sm text-green-400">
              ● In Stock
            </span>
          </div>

          <div className="my-8 h-px bg-white/10" />

          {/* Description */}
          <h2 className="text-sm font-bold uppercase tracking-widest text-slate-300">
            Description
          </h2>

          <p className="mt-3 text-base leading-8 text-slate-400">
            {product.description}
          </p>

          {/* Product ID */}
          <div className="mt-8 rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <p className="text-sm text-slate-500">
              Product ID
            </p>

            <p className="mt-1 text-lg font-bold">
              #{product.id}
            </p>
          </div>

          {/* Add To Cart */}
          <button
            type="button"
            onClick={handleAddToCart}
            className={`mt-8 w-full rounded-xl px-6 py-4 font-bold text-white shadow-xl transition active:scale-[0.98] ${
              added
                ? "bg-green-600 shadow-green-600/20"
                : "bg-blue-600 shadow-blue-600/20 hover:bg-blue-500"
            }`}
          >
            {added ? "✓ Added to Cart" : "🛒 Add to Cart"}
          </button>

          {/* Small message */}
          {added && (
            <p className="mt-3 text-center text-sm text-green-400">
              {product.name} has been added to your cart.
            </p>
          )}
        </div>
      </div>
    </main>
  );
}

export default ProductDetails;