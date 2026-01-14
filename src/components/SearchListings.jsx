export default function SearchListings() {
  return (
    <section
      className="relative w-full py-32"
      style={{
        backgroundImage: "url('/images/search-bg.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* OVERLAY */}
      <div className="absolute inset-0 bg-black/25" />

      {/* CONTENT */}
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="bg-white p-12 md:p-16 shadow-[0_30px_80px_rgba(0,0,0,0.25)]">
          {/* EYEBROW */}
          <p className="text-xs tracking-[0.3em] text-gray-500 mb-4">
            FIND YOUR DREAM HOME
          </p>

          {/* TITLE */}
          <h2 className="text-3xl md:text-4xl tracking-wide mb-12">
            Search Listings
          </h2>

          {/* FORM GRID */}
          <div className="grid md:grid-cols-3 gap-x-10 gap-y-8 mb-12">
            {/* ROW 1 */}
            <div>
              <label className="block text-sm mb-2">Location</label>
              <div className="border border-gray-300 px-4 py-3 text-gray-400">
                Select Location
              </div>
            </div>

            <div>
              <label className="block text-sm mb-2">Type</label>
              <div className="border border-gray-300 px-4 py-3 text-gray-400">
                Select Type
              </div>
            </div>

            <div>
              <label className="block text-sm mb-2">Sort By</label>
              <div className="border border-gray-300 px-4 py-3 text-gray-400">
                Default
              </div>
            </div>

            {/* ROW 2 */}
            <div>
              <label className="block text-sm mb-2">Bedrooms</label>
              <div className="border border-gray-300 px-4 py-3 text-gray-400">
                Any Number
              </div>
            </div>

            <div>
              <label className="block text-sm mb-2">Baths</label>
              <div className="border border-gray-300 px-4 py-3 text-gray-400">
                Any Number
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm mb-2">Min Price</label>
                <div className="border border-gray-300 px-4 py-3 text-gray-400">
                  —
                </div>
              </div>

              <div>
                <label className="block text-sm mb-2">Max Price</label>
                <div className="border border-gray-300 px-4 py-3 text-gray-400">
                  —
                </div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="flex justify-end">
            <button
              disabled
              className="bg-gray-200 text-gray-500 px-14 py-4 tracking-[0.25em] text-xs cursor-not-allowed"
            >
              SEARCH NOW
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
