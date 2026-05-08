import Image from "next/image";

export default function FooterSimple() {
  return (
    <footer className="bg-surface-container w-full mt-section-gap border-t-4 border-on-surface flex flex-col gap-gutter px-margin py-section-gap max-w-container-max mx-auto relative z-10 rounded-t-[60px]">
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
