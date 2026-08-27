import { Link } from "react-router-dom";

function Home({ products }) {
  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:py-28">

          <div>
            <span className="inline-flex rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-400">
              ✦ Premium Online Store
            </span>

            <h1 className="mt-6 text-5xl font-black leading-tight tracking-tight sm:text-6xl">
              Shop smarter.
              <br />
              <span className="text-blue-500">
                Live better.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-400">
              Discover carefully selected products designed to make your
              everyday life better. Quality, style and value in one place.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/products"
                className="rounded-xl bg-blue-600 px-6 py-3.5 font-bold shadow-xl shadow-blue-600/20 transition hover:bg-blue-500"
              >
                Explore Products →
              </Link>

              <Link
                to="/about"
                className="rounded-xl border border-white/10 bg-white/5 px-6 py-3.5 font-bold transition hover:bg-white/10"
              >
                Learn More
              </Link>
            </div>
          </div>

          {/* Hero Card */}
          <div className="relative">
            <div className="absolute -inset-10 rounded-full bg-blue-600/20 blur-3xl" />

            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-3 shadow-2xl">
              <img
                src={products[0].image}
                alt={products[0].name}
                className="h-[420px] w-full rounded-2xl object-cover"
              />

              <div className="absolute bottom-7 left-7 right-7 rounded-2xl border border-white/10 bg-slate-950/85 p-5 backdrop-blur-xl">
                <p className="text-sm text-slate-400">
                  Featured Product
                </p>

                <div className="mt-1 flex items-center justify-between">
                  <h3 className="font-bold">
                    {products[0].name}
                  </h3>

                  <span className="font-black text-blue-400">
                    ${products[0].price}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-y border-white/5 bg-white/[0.02]">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 py-10 sm:grid-cols-3 transition-transform duration-150 hover:scale-105">
          {[
            ["🚚", "Fast Delivery", "Quick and reliable shipping"],
            ["🔒", "Secure Shopping", "Safe and trusted checkout"],
            ["⭐", "Premium Quality", "Products you can trust"],
          ].map(([icon, title, text]) => (
            <div
              key={title}
              className="rounded-2xl border border-white/5 bg-white/[0.03] p-6"
            >
              <div className="text-2xl">{icon}</div>
              <h3 className="mt-4 font-bold">{title}</h3>
              <p className="mt-1 text-sm text-slate-400">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-500">
              Our Collection
            </p>

            <h2 className="mt-2 text-3xl font-black sm:text-4xl">
              Featured Products
            </h2>
          </div>

          <Link
            to="/products"
            className="hidden text-sm font-semibold text-blue-400 hover:text-blue-300 sm:block"
          >
            View all →
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.slice(0, 3).map((product) => (
            <div
              key={product.id}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition duration-300 hover:-translate-y-1 hover:border-blue-500/30"
            >
              <img
                src={product.image}
                alt={product.name}
                className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
              />

              <div className="p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                  {product.category}
                </p>

                <h3 className="mt-2 font-bold">
                  {product.name}
                </h3>

                <div className="mt-5 flex items-center justify-between">
                  <span className="text-xl font-black">
                    ${product.price}
                  </span>

                  <Link
                    to={`/products/${product.id}`}
                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-bold hover:bg-blue-500"
                  >
                    View
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Home;