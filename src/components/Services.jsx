export default function Services() {
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-6 py-32">
        {/* SECTION TITLE */}
        <div className="text-center mb-20">
          <h2 className="text-3xl tracking-[0.25em]">OUR SERVICES</h2>
        </div>

        {/* GRID */}
        <div className="grid md:grid-cols-3 gap-x-16 gap-y-16 text-center">
          {/* SERVICE 1 */}
          <div className="flex flex-col items-center">
            {/* IMAGE */}
            <div className="w-56 h-56 rounded-full overflow-hidden mb-8">
              <img
                src="/images/Services1.jpg"
                alt="Real Estate Done Right"
                className="w-full h-full object-cover"
              />
            </div>

            {/* TITLE */}
            <h3 className="text-lg mb-4">Real Estate Done Right</h3>

            {/* DESCRIPTION */}
            <p className="text-gray-700 leading-relaxed max-w-sm">
              Nervous about your property adventure? Don’t be. Whether you’re
              buying, selling, investing, or just exploring the market, our team
              ensures you get the best experience possible.
            </p>
          </div>

          {/* SERVICE 2 */}
          <div className="flex flex-col items-center">
            <div className="w-56 h-56 rounded-full overflow-hidden mb-8">
              <img
                src="/images/Services2.jpg"
                alt="Commercial and Residential"
                className="w-full h-full object-cover"
              />
            </div>

            <h3 className="text-lg mb-4">Commercial & Residential</h3>

            <p className="text-gray-700 leading-relaxed max-w-sm">
              Large or small, condo or mansion—we can help. From fixer-uppers to
              luxury homes, we live and work in this community and know how to
              find the right fit for you.
            </p>
          </div>

          {/* SERVICE 3 */}
          <div className="flex flex-col items-center">
            <div className="w-56 h-56 rounded-full overflow-hidden mb-8">
              <img
                src="/images/Services3.jpg"
                alt="Rely on Expertise"
                className="w-full h-full object-cover"
              />
            </div>

            <h3 className="text-lg mb-4">Rely on Expertise</h3>

            <p className="text-gray-700 leading-relaxed max-w-sm">
              From affordability and credit questions to loan options, we
              connect you with the right people and make sure you feel confident
              and informed every step of the way.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
