function Contact() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-20">
      <div className="grid gap-12 lg:grid-cols-2">

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-500">
            Get In Touch
          </p>

          <h1 className="mt-4 text-4xl font-black sm:text-5xl">
            We would love to hear from you.
          </h1>

          <p className="mt-6 max-w-lg leading-8 text-slate-400">
            Have a question about our products? Send us a message and
            our team will get back to you.
          </p>

          <div className="mt-10 space-y-5">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <p className="text-sm text-slate-500">Email</p>
              <p className="mt-1 font-semibold">
                support@elitestore.com
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <p className="text-sm text-slate-500">Phone</p>
              <p className="mt-1 font-semibold">
                03237857794
              </p>
            </div>
          </div>
        </div>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium">
                Your Name
              </label>

              <input
                type="text"
                placeholder="Zohaib Shahzaib"
                className="w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 outline-none placeholder:text-slate-600 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Email
              </label>

              <input
                type="email"
                placeholder="za178713@gmail.com"
                className="w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 outline-none placeholder:text-slate-600 focus:border-blue-500"
              />
            </div>
          </div>

          <div className="mt-5">
            <label className="mb-2 block text-sm font-medium">
              Subject
            </label>

            <input
              type="text"
              placeholder="How can we help?"
              className="w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 outline-none placeholder:text-slate-600 focus:border-blue-500"
            />
          </div>

          <div className="mt-5">
            <label className="mb-2 block text-sm font-medium">
              Message
            </label>

            <textarea
              rows="6"
              placeholder="Write your message..."
              className="w-full resize-none rounded-xl border border-white/10 bg-slate-900 px-4 py-3 outline-none placeholder:text-slate-600 focus:border-blue-500"
            />
          </div>

          <button
            type="submit"
            className="mt-6 w-full rounded-xl bg-blue-600 px-6 py-3.5 font-bold transition hover:bg-blue-500"
          >
            Send Message
          </button>
        </form>
      </div>
    </main>
  );
}

export default Contact;