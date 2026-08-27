function About() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-20">
      <section className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-500">
          About EliteStore
        </p>

        <h1 className="mt-4 text-4xl font-black sm:text-5xl">
          Quality products.
          <br />
          Better experiences.
        </h1>

        <p className="mt-6 text-lg leading-8 text-slate-400">
          EliteStore is a modern mini e-commerce platform created to
          provide a simple, elegant and enjoyable online shopping
          experience.
        </p>
      </section>

      <div className="mt-16 grid gap-6 md:grid-cols-3">
        {[
          {
            icon: "🎯",
            title: "Our Mission",
            text: "Make quality products easy to discover and purchase.",
          },
          {
            icon: "💎",
            title: "Our Values",
            text: "Quality, transparency and customer satisfaction come first.",
          },
          {
            icon: "🚀",
            title: "Our Vision",
            text: "Build a modern shopping experience that people love.",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-8"
          >
            <div className="text-4xl">{item.icon}</div>

            <h2 className="mt-6 text-xl font-bold">
              {item.title}
            </h2>

            <p className="mt-3 leading-7 text-slate-400">
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </main>
  );
}

export default About;