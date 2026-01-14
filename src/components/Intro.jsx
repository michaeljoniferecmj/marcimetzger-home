export default function Intro() {
  return (
    <section className="relative bg-white">
      <div className="max-w-7xl mx-auto px-10 py-36">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* LEFT: CIRCLE + HIGHLIGHT */}
          <div className="flex flex-col items-center md:items-start">
            <div className="w-full flex justify-center md:justify-start">
              {/* Circle matches Card height on md+ */}
              <div className="h-[clamp(320px,40vw,440px)] w-[clamp(320px,40vw,440px)] rounded-full overflow-hidden ring-1 ring-black/10 shadow-[0_18px_50px_rgba(0,0,0,0.10)]">
                <img
                  src="/images/profile.jpg"
                  alt="Marci Metzger"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <p className="mt-8 text-xs tracking-[0.28em] text-black/80 text-center w-[clamp(320px,40vw,440px)]">
              REALTOR FOR NEARLY 3 DECADES
            </p>
          </div>

          {/* RIGHT: CARD */}
          <div className="bg-white min-h-[clamp(320px,40vw,440px)] border border-black/10 rounded-sm p-12 shadow-[0_22px_70px_rgba(0,0,0,0.10)] flex flex-col justify-between">
            <div>
              <p className="text-xs tracking-[0.28em] text-black/60 mb-4">
                TRUSTED. DISCRETE. EXPERIENCED.
              </p>

              <h3 className="text-2xl tracking-wide mb-6">Marci Metzger</h3>

              <p className="text-black/70 leading-relaxed">
                Marci brings long-standing local expertise and a calm, strategic
                approach to every transaction—helping clients buy and sell with
                clarity, confidence, and care.
              </p>
            </div>

            <div className="mt-10 pt-6 border-t border-black/10 flex items-center gap-3">
              {/* PHONE ICON */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="h-5 w-5 text-black/70"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 6.75c0 7.87 6.38 14.25 14.25 14.25.83 0 1.5-.67 1.5-1.5v-2.3c0-.7-.49-1.3-1.18-1.43l-2.57-.51a1.5 1.5 0 0 0-1.48.53l-.97 1.17a12.07 12.07 0 0 1-5.7-5.7l1.17-.97c.42-.35.6-.9.53-1.48l-.51-2.57A1.5 1.5 0 0 0 5.8 3.75H3.75c-.83 0-1.5.67-1.5 1.5z"
                />
              </svg>

              <span className="text-xs tracking-[0.28em] text-black/80">
                (555) 123-4567
              </span>
            </div>
          </div>
        </div>
        {/* LOGOS */}
        <div className="mt-10">
          {/* DIVIDER */}
          <div className="flex justify-center mb-16"></div>

          {/* LOGO ROW */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 items-center justify-items-center">
            <img
              src="/images/logo2.jpg"
              alt="Partner Logo"
              className="h-20 object-contain opacity-80"
            />
            <img
              src="/images/logo3.jpg"
              alt="Partner Logo"
              className="h-20   object-contain opacity-80"
            />
            <img
              src="/images/logo4.jpg"
              alt="Partner Logo"
              className="h-20 object-contain opacity-80"
            />
            <img
              src="/images/logo5.jpg"
              alt="Partner Logo"
              className="h-20 object-contain opacity-80"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
