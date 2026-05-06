export default function FooterSimple() {
  return (
    <footer className="bg-surface-container w-full mt-section-gap border-t-4 border-on-surface flex flex-col gap-gutter px-margin py-section-gap max-w-container-max mx-auto relative z-10 rounded-t-[60px]">
      <div className="font-headline-xl text-headline-xl text-on-surface uppercase mb-8">
        SAKURA BREW
      </div>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
        <nav className="flex flex-col gap-4">
          <a
            href="#"
            className="font-headline-xl text-headline-xl text-on-surface-variant hover:text-primary transition-colors duration-300 uppercase leading-none"
          >
            Instagram
          </a>
          <a
            href="#"
            className="font-headline-xl text-headline-xl text-on-surface-variant hover:text-primary transition-colors duration-300 uppercase leading-none"
          >
            Platser
          </a>
          <a
            href="#"
            className="font-headline-xl text-headline-xl text-on-surface-variant hover:text-primary transition-colors duration-300 uppercase leading-none"
          >
            Press
          </a>
          <a
            href="#"
            className="font-headline-xl text-headline-xl text-on-surface-variant hover:text-primary transition-colors duration-300 uppercase leading-none"
          >
            Kontakt
          </a>
        </nav>
        <div className="font-body-lg text-body-lg text-on-surface max-w-md text-left md:text-right">
          <p className="mb-4">
            Skapar stunder av strukturell klarhet och delikat värme sedan 2024.
          </p>
          <p className="font-label-bold text-label-bold uppercase opacity-60">
            © 2024 SAKURA BREW. SKAPAD MED KÄRLEK OCH KRONBLAD.
          </p>
        </div>
      </div>
    </footer>
  );
}
