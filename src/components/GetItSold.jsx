export default function GetItSold() {
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-6 py-36">
        {/* DIVIDER */}
        <div className="flex justify-center mb-24">
          <span className="block w-80 h-px bg-black/20" />
        </div>
        {/* SECTION TITLE */}
        <div className="text-center mb-28">
          <h2 className="text-4xl tracking-[0.2em]">GET IT SOLD</h2>
        </div>

        {/* GRID */}
        <div className="grid md:grid-cols-3 gap-x-20 gap-y-28 items-start">
          {/* COLUMN 1 */}
          <div className="flex flex-col gap-10">
            {/* IMAGE */}
            <div className="h-64">
              <img
                src="/images/sold-1.webp"
                alt="Top Residential Sales"
                className="w-full h-full object-cover"
              />
            </div>

            {/* TEXT */}
            <div className="h-64 flex flex-col justify-center">
              <h3 className="text-xl mb-5">
                Top Residential Sales Last 5 Years
              </h3>
              <p className="text-gray-700 leading-relaxed">
                We helped nearly 90 clients in 2021 and closed over $28.5
                million in sales. Our team continues to refine our approach to
                deliver exceptional results year after year.
              </p>
            </div>
          </div>

          {/* COLUMN 2 (REVERSED) */}
          <div className="flex flex-col gap-10">
            {/* TEXT */}
            <div className="h-64 flex flex-col justify-center">
              <h3 className="text-xl mb-5">Don&apos;t Just List It…</h3>
              <p className="text-gray-700 leading-relaxed">
                Get it SOLD! We exhaust every avenue to ensure your home reaches
                the widest possible audience—helping you achieve top dollar.
              </p>
            </div>

            {/* IMAGE */}
            <div className="h-64">
              <img
                src="/images/sold-2.webp"
                alt="Marketing Strategy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* COLUMN 3 */}
          <div className="flex flex-col gap-10">
            {/* IMAGE */}
            <div className="h-64">
              <img
                src="/images/sold-3.webp"
                alt="Guide to Buyers"
                className="w-full h-full object-cover"
              />
            </div>

            {/* TEXT */}
            <div className="h-64 flex flex-col justify-center">
              <h3 className="text-xl mb-5">Guide to Buyers</h3>
              <p className="text-gray-700 leading-relaxed">
                Nobody knows the market like we do. Enjoy having a knowledgeable
                advocate guiding you through every step of the buying process.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
