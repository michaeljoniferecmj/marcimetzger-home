export default function Header() {
  return (
    <header className="w-full bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between border-b border-black/10">
        {/* LOGO */}
        <img
          src="/images/Logo.png"
          alt="Marci Metzger Logo"
          className="h-12 md:h-14 object-contain"
        />

        {/* NAVBAR */}
        <nav className="hidden md:flex items-center gap-10 text-xs tracking-[0.28em] text-black/80">
          <span className="cursor-default hover:text-black transition">
            HOME
          </span>
          <span className="cursor-default hover:text-black transition">
            LISTINGS
          </span>
          <span className="cursor-default hover:text-black transition">
            LET&apos;S MOVE
          </span>
          <span className="cursor-default hover:text-black transition">
            ABOUT US
          </span>
        </nav>
      </div>
    </header>
  );
}
