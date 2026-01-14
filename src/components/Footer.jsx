export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 py-5 text-center">
        {/* SOCIAL ICONS */}
        <div className="flex justify-center gap-8 mb-10">
          {/* Facebook */}
          <a
            href="#"
            aria-label="Facebook"
            className="opacity-80 hover:opacity-100 transition"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              viewBox="0 0 24 24"
              className="w-5 h-5"
            >
              <path d="M22.675 0h-21.35C.597 0 0 .597 0 1.326v21.348C0 23.403.597 24 1.326 24h11.495v-9.294H9.691V11.01h3.13V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.796.715-1.796 1.763v2.31h3.587l-.467 3.696h-3.12V24h6.116C23.403 24 24 23.403 24 22.674V1.326C24 .597 23.403 0 22.675 0z" />
            </svg>
          </a>

          {/* Instagram */}
          <a
            href="#"
            aria-label="Instagram"
            className="opacity-80 hover:opacity-100 transition"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              viewBox="0 0 24 24"
              className="w-5 h-5"
            >
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.35 3.608 1.325.975.975 1.263 2.242 1.325 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.35 2.633-1.325 3.608-.975.975-2.242 1.263-3.608 1.325-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.35-3.608-1.325-.975-.975-1.263-2.242-1.325-3.608C2.175 15.747 2.163 15.367 2.163 12s.012-3.584.07-4.85c.062-1.366.35-2.633 1.325-3.608C4.533 2.583 5.8 2.295 7.166 2.233 8.432 2.175 8.812 2.163 12 2.163zm0 3.675a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.162a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z" />
            </svg>
          </a>

          {/* LinkedIn */}
          <a
            href="#"
            aria-label="LinkedIn"
            className="opacity-80 hover:opacity-100 transition"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              viewBox="0 0 24 24"
              className="w-5 h-5"
            >
              <path d="M22.23 0H1.77C.79 0 0 .774 0 1.727v20.545C0 23.227.79 24 1.77 24h20.46C23.21 24 24 23.227 24 22.273V1.727C24 .774 23.21 0 22.23 0zM7.09 20.452H3.56V9h3.53v11.452zM5.325 7.433a2.05 2.05 0 1 1 0-4.1 2.05 2.05 0 0 1 0 4.1zM20.452 20.452h-3.53v-5.568c0-1.327-.027-3.037-1.85-3.037-1.85 0-2.133 1.445-2.133 2.94v5.665h-3.53V9h3.39v1.561h.047c.472-.9 1.623-1.85 3.34-1.85 3.57 0 4.23 2.35 4.23 5.41v6.331z" />
            </svg>
          </a>

          {/* Yelp */}
          <a
            href="#"
            aria-label="Yelp"
            className="opacity-80 hover:opacity-100 transition"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              viewBox="0 0 24 24"
              className="w-5 h-5"
            >
              <path d="M21.7 13.2c-.4-.3-2.3-1.6-2.7-1.9-.4-.3-.7-.4-1.1-.3-.4.1-.6.4-.7.7-.1.3-.3 2.1-.4 2.5-.1.4.1.8.4 1.1.3.3 1.7 1.6 2.1 1.9.4.3.8.3 1.1.2.3-.1.6-.4.7-.7.1-.3.7-2.4.7-2.4.1-.4-.1-.8-.4-1.1zM10.8 19.5c-.1-.4-.5-.7-.9-.8-.4-.1-2.2-.2-2.7-.2-.5 0-.8.3-1 .6-.2.3-.9 2.2-1 2.7-.1.4.1.8.4 1 .3.2 2.1 1 2.6 1.2.5.2.9.1 1.2-.2.3-.3 1.5-1.9 1.6-2.2.1-.3 0-.7-.2-1z" />
            </svg>
          </a>
        </div>

        {/* COPYRIGHT */}
        <p className="text-xs tracking-[0.25em] text-white/70 mb-8">
          COPYRIGHT © {new Date().getFullYear()} MARCI METZGER HOMES — ALL
          RIGHTS RESERVED
        </p>

        {/* DIVIDER */}
        <div className="flex justify-center mb-8">
          <span className="block w-16 h-px bg-white/30" />
        </div>
      </div>
    </footer>
  );
}
