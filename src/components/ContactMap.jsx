export default function ContactMap() {
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-6 py-32">
        {/* SECTION TITLE */}
        <div className="text-center mb-24">
          <h2 className="text-3xl tracking-[0.25em]">CALL OR VISIT</h2>
        </div>

        {/* CONTENT */}
        <div className="grid md:grid-cols-2 gap-20 items-start">
          {/* LEFT: FORM */}
          <div>
            <h3 className="text-xl mb-10">Send Message</h3>

            <div className="space-y-8">
              <div>
                <label className="block text-sm mb-2">Name</label>
                <div className="border-b border-black/20 py-2" />
              </div>

              <div>
                <label className="block text-sm mb-2">Email*</label>
                <div className="border-b border-black/20 py-2" />
              </div>

              <div>
                <label className="block text-sm mb-2">Message</label>
                <div className="border-b border-black/20 py-10" />
              </div>

              <button className="mt-10 px-12 py-3 bg-black/10 text-sm tracking-[0.25em]">
                SEND
              </button>

              <p className="text-xs text-black/50 max-w-md mt-6">
                This site is protected by reCAPTCHA and the Google Privacy
                Policy and Terms of Service apply.
              </p>
            </div>
          </div>

          {/* RIGHT: INFO + MAP */}
          <div className="space-y-12">
            {/* CONTACT INFO */}
            <div className="space-y-6">
              <p className="text-sm tracking-wide">
                Marci Metzger – THE RIDGE REALTY GROUP
              </p>

              <p className="text-sm text-black/70">
                3190 HW-160, Suite F<br />
                Pahrump, Nevada 89048
                <br />
                United States
              </p>

              <p className="text-sm text-black/70">(206) 919-6886</p>

              <div className="pt-4">
                <h4 className="text-sm tracking-wide mb-2">Office Hours</h4>
                <p className="text-sm text-black/70">
                  Open daily: 8:00 am – 7:00 pm
                </p>
                <p className="text-sm text-black/60 mt-1">
                  Appointments outside office hours available upon request.
                </p>
              </div>
            </div>

            {/* MAP */}
            <div className="w-full h-[360px] shadow-[0_20px_60px_rgba(0,0,0,0.15)]">
              <iframe
                title="Office Location Map"
                src="https://www.google.com/maps?q=3190%20HW-160,%20Pahrump,%20NV%2089048&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
