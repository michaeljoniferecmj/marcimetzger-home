export default function Hero() {
  return (
    <section className="relative h-screen overflow-hidden">
      {/* STICKY BACKGROUND (scoped to Hero only) */}
      <div className="sticky top-0 h-screen">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "url('/images/Hero.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />

        {/* OVERLAY (Hero only) */}
        <div className="absolute inset-0 bg-black/35" />

        {/* CONTENT */}
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center px-6">
            <p className="text-xs md:text-sm tracking-[0.28em] text-white/90 mb-8 drop-shadow-sm">
              MARCI METZGER – THE RIDGE REALTY GROUP
            </p>

            <h1 className="text-white text-4xl md:text-6xl lg:text-7xl leading-[1.12] tracking-[0.12em] mb-12 drop-shadow">
              PAHRUMP REALTOR
            </h1>

            <button className="bg-white text-black px-10 py-4 rounded-full text-xs tracking-[0.28em] hover:bg-white/90 transition">
              CALL NOW
            </button>
          </div>
        </div>
      </div>

      {/* SCROLL CUE */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
        <span className="block w-px h-10 bg-white/70" />
      </div>
    </section>
  );
}
