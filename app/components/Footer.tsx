import Image from "next/image";

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 shrink-0">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
);

const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 shrink-0">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

export default function Footer() {
  return (
    <footer className="bg-primary w-full relative overflow-hidden">
      <span className="material-symbols-outlined text-6xl absolute top-[15%] right-[8%] rotate-12 opacity-20 text-on-primary pointer-events-none select-none">bakery_dining</span>
      <span className="material-symbols-outlined text-5xl absolute bottom-[20%] left-[5%] -rotate-20 opacity-15 text-on-primary pointer-events-none select-none">local_florist</span>
      <span className="material-symbols-outlined text-8xl absolute top-[40%] right-[2%] rotate-45 opacity-10 text-on-primary pointer-events-none select-none">filter_vintage</span>
      {/* Wave curve — absolute, rotated 180°, filled with surface color to cut into the footer top */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none z-0 rotate-180 pointer-events-none">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="w-full h-[50px] block"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            className="fill-surface"
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,115.93,197.64,101.4,238.64,92.44,280.4,74.65,321.39,56.44Z"
          />
        </svg>
      </div>

      <div className="relative z-10 flex flex-col gap-gutter px-margin py-section-gap max-w-container-max mx-auto mt-8">
        <div className="font-display-2xl text-display-2xl text-on-primary uppercase mb-12 text-center lg:text-left drop-shadow-[6px_6px_0px_rgba(32,26,27,1)]">
          WOFFLANS BAGERI
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-on-primary/10 rounded-[40px] p-12 border-4 border-on-surface brutalist-shadow">
          <nav className="flex flex-wrap gap-x-8 gap-y-6 justify-center lg:justify-start content-start">
            <a
              href="https://www.instagram.com/wofflansstenugnsbageri/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-headline-lg text-sm sm:text-headline-lg text-on-primary hover:text-tertiary-fixed transition-colors duration-300 w-max bg-surface-tint px-6 py-2 rounded-2xl border-2 border-on-surface shadow-[4px_4px_0px_0px_rgba(32,26,27,1)] flex items-center gap-2"
            >
              <InstagramIcon />
              Instagram
            </a>
            <a
              href="https://www.facebook.com/wofflansstenugnsbageri/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-headline-lg text-sm sm:text-headline-lg text-on-primary hover:text-tertiary-fixed transition-colors duration-300 w-max bg-surface-tint px-6 py-2 rounded-2xl border-2 border-on-surface shadow-[4px_4px_0px_0px_rgba(32,26,27,1)] flex items-center gap-2"
            >
              <FacebookIcon />
              Facebook
            </a>
            <a
              href="mailto:info@wofflansbageri.se"
              className="font-headline-lg text-sm sm:text-headline-lg text-on-primary hover:text-tertiary-fixed transition-colors duration-300 w-max bg-surface-tint px-6 py-2 rounded-2xl border-2 border-on-surface shadow-[4px_4px_0px_0px_rgba(32,26,27,1)]"
            >
              info@wofflansbageri.se
            </a>
            <a
              href="mailto:order@wofflansbageri.se"
              className="font-headline-lg text-sm sm:text-headline-lg text-on-primary hover:text-tertiary-fixed transition-colors duration-300 w-max bg-surface-tint px-6 py-2 rounded-2xl border-2 border-on-surface shadow-[4px_4px_0px_0px_rgba(32,26,27,1)]"
            >
              order@wofflansbageri.se
            </a>
            <a
              href="https://maps.google.com/?q=Vega+Allé+152,+136+48+Handen"
              target="_blank"
              rel="noopener noreferrer"
              className="font-headline-lg text-sm sm:text-headline-lg text-tertiary-fixed font-bold hover:scale-105 transition-transform duration-300 w-max flex items-center gap-2 bg-on-surface px-6 py-2 rounded-2xl border-2 border-transparent shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)]"
            >
              Vega Allé 152, Handen
              <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>location_on</span>
            </a>
          </nav>

          <div className="flex flex-col justify-between items-center lg:items-end gap-8 text-center lg:text-right -m-12 lg:-mt-12 lg:-mr-12 p-12">
            <Image
              src="/wofflans-logo.svg"
              alt="Wofflans Bageri"
              width={360}
              height={360}
              className="w-full max-w-[180px] sm:max-w-[360px] hover:scale-105 transition-all duration-300"
            />
            <p className="font-body-lg text-body-lg text-on-primary font-bold bg-on-surface px-6 py-3 rounded-xl">
              © 2026 WOFFLANS BAGERI.<br />
              <span className="inline-flex items-center gap-1">
                <span className="material-symbols-outlined text-base" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
                SKAPAD MED KÄRLEK OCH KRONBLAD.
              </span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
