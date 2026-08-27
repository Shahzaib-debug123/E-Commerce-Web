import { Link } from "react-router-dom";
import { useState } from "react";

function Products({ products }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = [
    "All",
    ...new Set(products.map((product) => product.category)),
  ];

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <main className="mx-auto max-w-7xl px-6 py-16">
      <div className="text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-500">
          Our Store
        </p>

        <h1 className="mt-3 text-4xl font-black sm:text-5xl">
          All Products
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-slate-400">
          Explore our collection of premium products carefully selected
          for quality and style.
        </p>
      </div>

      {/* Filters */}
      <div className="mt-12 flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 md:flex-row">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-blue-500"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none focus:border-blue-500"
        >
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      {/* Products */}
      {filteredProducts.length > 0 ? (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition duration-300 hover:-translate-y-1 hover:border-blue-500/40"
            >
              <div className="overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-72 w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-6">
                <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-400">
                  {product.category}
                </span>

                <h2 className="mt-4 text-xl font-bold">
                  {product.name}
                </h2>

                <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-400">
                  {product.description}
                </p>

                <div className="mt-6 flex items-center justify-between">
                  <span className="text-2xl font-black">
                    ${product.price}
                  </span>

                  <Link
                    to={`/products/${product.id}`}
                    className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold transition hover:bg-blue-500"
                  >
                    Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.03] p-16 text-center">
          <div className="text-5xl">🔎</div>

          <h2 className="mt-5 text-xl font-bold">
            No products found
          </h2>

          <p className="mt-2 text-slate-400">
            Try another search or category.
          </p>
        </div>
      )}
    </main>
  );
}

export default Products;
