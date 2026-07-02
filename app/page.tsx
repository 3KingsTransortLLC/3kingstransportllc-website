export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <section className="px-6 py-24 text-center">
        <p className="text-sm font-bold uppercase tracking-[0.35em] text-yellow-400">
          3 Kings Transport LLC
        </p>

        <h1 className="mt-6 text-5xl font-black md:text-7xl">
          Reliable Freight.
          <br />
          <span className="text-yellow-400">Royal Service.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-300">
          Dependable freight transportation throughout California and
          surrounding states with safety, professionalism, and on-time service.
        </p>

        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <a href="tel:9166680805" className="rounded-full bg-yellow-400 px-8 py-4 font-bold text-black">
            Call (916) 668-0805
          </a>
          <a href="mailto:3kingstransport3@gmail.com" className="rounded-full border border-yellow-400 px-8 py-4 font-bold text-yellow-400">
            Request a Quote
          </a>
        </div>
      </section>

      <section className="bg-white px-6 py-20 text-black">
        <h2 className="text-center text-4xl font-bold">Transportation You Can Trust</h2>

        <div className="mx-auto mt-12 grid max-w-6xl gap-6 md:grid-cols-3">
          {["Dry Van Freight", "Expedited Shipping", "Regional Transport", "Dedicated Routes", "Commercial Deliveries", "Logistics Support"].map((service) => (
            <div key={service} className="rounded-2xl border p-6 shadow-sm">
              <h3 className="text-xl font-bold">{service}</h3>
              <p className="mt-3 text-gray-600">
                Professional service designed to move your freight safely and efficiently.
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 text-center">
        <h2 className="text-4xl font-bold text-yellow-400">Why Choose 3 Kings Transport?</h2>
        <p className="mx-auto mt-6 max-w-3xl text-lg text-gray-300">
          Safe handling, clear communication, dependable scheduling, and professional service from pickup to delivery.
        </p>

        <div className="mx-auto mt-10 grid max-w-5xl gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-yellow-400/40 p-6">
            <h3 className="font-bold text-yellow-400">On-Time Delivery</h3>
            <p className="mt-3 text-gray-300">Your freight matters.</p>
          </div>
          <div className="rounded-2xl border border-yellow-400/40 p-6">
            <h3 className="font-bold text-yellow-400">USDOT 3978161</h3>
            <p className="mt-3 text-gray-300">Professional and compliant.</p>
          </div>
          <div className="rounded-2xl border border-yellow-400/40 p-6">
            <h3 className="font-bold text-yellow-400">California Service</h3>
            <p className="mt-3 text-gray-300">Serving California and surrounding states.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-yellow-400/30 px-6 py-10 text-center text-gray-400">
        <p className="font-bold text-white">3 Kings Transport LLC</p>
        <p className="mt-2">(916) 668-0805</p>
        <p>3kingstransport3@gmail.com</p>
        <p>USDOT 3978161</p>
      </footer>
    </main>
  );
}