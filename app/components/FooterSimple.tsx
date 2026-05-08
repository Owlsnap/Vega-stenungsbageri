import Image from "next/image";

export default function FooterSimple() {
  return (
    <footer className="bg-surface-container w-full mt-section-gap border-t-4 border-on-surface flex flex-col gap-gutter px-margin py-section-gap max-w-container-max mx-auto relative z-10 rounded-t-[60px] overflow-hidden">
      <span className="material-symbols-outlined text-5xl absolute top-[10%] right-[4%] -rotate-12 opacity-25 text-primary-container pointer-events-none select-none">spa</span>
      <span className="material-symbols-outlined text-4xl absolute bottom-[15%] right-[10%] rotate-20 opacity-20 text-outline-variant pointer-events-none select-none">cookie</span>
      <span className="material-symbols-outlined text-6xl absolute top-[30%] left-[40%] rotate-12 opacity-20 text-tertiary pointer-events-none select-none">local_florist</span>
      <span className="material-symbols-outlined text-5xl absolute bottom-[25%] left-[50%] -rotate-30 opacity-15 text-primary pointer-events-none select-none">filter_vintage</span>
      <span className="material-symbols-outlined text-4xl absolute top-[55%] right-[35%] rotate-45 opacity-20 text-outline-variant pointer-events-none select-none">bakery_dining</span>
      <div className="mb-8">
        <Image
          src="/wofflans-logo.svg"
          alt="Wofflans Bageri"
          width={200}
          height={100}
        />
      </div>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
        <nav className="flex flex-col gap-4">
          <a
            href="#"
            className="font-headline-lg text-sm sm:text-headline-lg text-on-surface-variant hover:text-primary transition-colors duration-300 uppercase leading-none"
          >
            Instagram
          </a>

          <a
            href="mailto:info@wofflansbageri.se"
            className="font-headline-lg text-sm sm:text-headline-lg text-on-surface-variant hover:text-primary transition-colors duration-300 uppercase leading-none"
          >
            info@wofflansbageri.se
          </a>
          <a
            href="mailto:order@wofflansbageri.se"
            className="font-headline-lg text-sm sm:text-headline-lg text-on-surface-variant hover:text-primary transition-colors duration-300 uppercase leading-none"
          >
            order@wofflansbageri.se
          </a>
          <a
            href="https://maps.google.com/?q=Vega+Allé+152,+136+48+Handen"
            target="_blank"
            rel="noopener noreferrer"
            className="font-headline-lg text-sm sm:text-headline-lg text-on-surface-variant hover:text-primary transition-colors duration-300 uppercase leading-none flex items-center gap-2"
          >
            Vega Allé 152, Handen
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>location_on</span>
          </a>
        </nav>
        <div className="font-noto-serif text-body-lg text-on-surface max-w-md text-left md:text-right">
          <p className="mb-4">
            Handbakat med kärlek och riktigt bra råvaror sedan 2026.
          </p>
          <p className="font-label-bold text-label-bold uppercase opacity-60">
            © 2026 WOFFLANS. SKAPAD MED KÄRLEK OCH KRONBLAD.
          </p>
        </div>
      </div>
    </footer>
  );
}
