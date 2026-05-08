import Image from "next/image";
import Footer from "../components/Footer";

export const metadata = {
  title: "Besök oss — Wofflans Bageri",
};

export default function VisitPage() {
  return (
    <main>
      {/* Find Us / Hero */}
      <section className="relative w-full min-h-[800px] bg-primary-container overflow-hidden flex items-center justify-center py-section-gap">
        <span className="material-symbols-outlined text-6xl absolute top-[15%] left-[8%] rotate-12 opacity-50 text-primary pointer-events-none z-10">local_cafe</span>
        <span className="material-symbols-outlined text-5xl absolute top-[40%] right-[10%] -rotate-30 opacity-40 text-on-primary-container pointer-events-none z-10">local_florist</span>
        <span className="material-symbols-outlined text-7xl absolute bottom-[25%] left-[15%] rotate-45 opacity-30 text-outline-variant pointer-events-none z-10">spa</span>
        {/* Map background */}
        <div className="absolute inset-0 w-full h-full z-0 opacity-40 mix-blend-color-burn">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBeEMgC_hpDYGQqrlPktyJh-dcMtrJIUYVcJBqBccOjOoV4VkSq7e5DGo7PkEBQgIBXf7tL5bXHuhajcO7sPLjmIdgxcsM9AevsLt2bBBYFImp15nrnV0SxbJaZ-F5AuuEwgQVjYe8o1HxkpMr9elklMIMff1pBTGxQR4zUSb02UgX_-H9ZBTzJJrw7NHP17_mn3eSvA8RD2RKwNnIhNlYjFkIemgUOk8j6fjIoljYtdA3CSA5X6HA-ZG0Czo0-UDJ64zoAjlay7Fhp"
            alt="Stylized map of Shibuya"
            fill
            className="object-cover"
          />
        </div>

        {/* Wave shape at bottom */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-10">
          <svg
            className="relative block w-full h-[150px]"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              className="fill-surface"
              d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,115.93,197.64,101.4,238.64,92.44,280.4,74.65,321.39,56.44Z"
            />
          </svg>
        </div>

        <div className="relative z-20 w-full max-w-container-max mx-auto px-margin flex flex-col lg:flex-row items-center gap-16">
          {/* Address card */}
          <div className="flex-1 bg-surface rounded-[40px] border-4 border-on-surface brutalist-shadow-lg p-6 md:p-12 lg:p-16 flex flex-col gap-8 text-center lg:text-left transform rotate-[-2deg] hover:rotate-0 transition-transform duration-300">
            <h1 className="font-display-2xl text-display-2xl text-on-surface uppercase leading-[0.9] tracking-tighter text-stroke-primary">
              Hitta<br />
              <span className="text-primary" style={{ WebkitTextStroke: "0" }}>
                oss
              </span>
            </h1>
            <address className="font-body-lg text-body-lg text-on-surface-variant not-italic flex flex-col gap-2 mt-4">
              <span className="font-headline-lg text-headline-lg text-on-surface mb-2 block">
                Wofflans Bageri
              </span>
              Vega Allé 152,<br />
              136 48 Handen
              <div className="flex flex-col gap-1 mt-2">
                <a href="tel:+4683105050" className="hover:text-primary transition-colors">08-31 05 05</a>
                <a href="mailto:info@wofflansbageri.se" className="hover:text-primary transition-colors">info@wofflansbageri.se</a>
                <a href="mailto:order@wofflansbageri.se" className="hover:text-primary transition-colors">order@wofflansbageri.se</a>
              </div>
            </address>
            <div className="flex justify-center lg:justify-start">
              <button className="w-max mt-6 bg-primary text-on-primary font-label-bold text-label-bold uppercase px-8 py-6 rounded-full border-4 border-on-surface shadow-[6px_6px_0px_0px_rgba(32,26,27,1)] hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[10px_10px_0px_0px_rgba(32,26,27,1)] transition-all duration-200 flex items-center gap-4 group">
                Vägbeskrivning
                <span
                  className="material-symbols-outlined group-hover:translate-x-2 transition-transform"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  arrow_forward
                </span>
              </button>
            </div>
          </div>

          {/* Hours card */}
          <div className="flex-1 w-full max-w-md bg-tertiary-container rounded-[40px] border-4 border-on-surface brutalist-shadow-lg p-6 md:p-10 lg:p-14 flex flex-col gap-8 transform rotate-[2deg] hover:rotate-0 transition-transform duration-300">
            <div className="flex items-center justify-center gap-4 border-b-4 border-on-surface pb-6">
              <span className="material-symbols-outlined text-6xl text-primary">schedule</span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface uppercase leading-none">
                Öppettider
              </h2>
            </div>
            <ul className="font-body-lg text-body-lg text-on-surface flex flex-col gap-6 font-bold">
              <li className="flex justify-between items-center bg-primary px-6 py-4 rounded-2xl border-2 border-on-surface shadow-[4px_4px_0px_0px_rgba(32,26,27,1)] text-on-primary">
                <span className="font-label-bold text-label-bold uppercase">Måndag</span>
                <span>Stängt</span>
              </li>
              <li className="flex justify-between items-center bg-surface px-6 py-4 rounded-2xl border-2 border-on-surface shadow-[4px_4px_0px_0px_rgba(32,26,27,1)]">
                <span className="font-label-bold text-label-bold uppercase">Tis — Tor</span>
                <span>07:30 — 16:30</span>
              </li>
              <li className="flex justify-between items-center bg-surface px-6 py-4 rounded-2xl border-2 border-on-surface shadow-[4px_4px_0px_0px_rgba(32,26,27,1)]">
                <span className="font-label-bold text-label-bold uppercase">Fredag</span>
                <span>07:00 — 16:30</span>
              </li>
              <li className="flex justify-between items-center bg-surface px-6 py-4 rounded-2xl border-2 border-on-surface shadow-[4px_4px_0px_0px_rgba(32,26,27,1)]">
                <span className="font-label-bold text-label-bold uppercase">Lördag</span>
                <span>08:00 — 15:00</span>
              </li>
              <li className="flex justify-between items-center bg-surface px-6 py-4 rounded-2xl border-2 border-on-surface shadow-[4px_4px_0px_0px_rgba(32,26,27,1)]">
                <span className="font-label-bold text-label-bold uppercase">Söndag</span>
                <span>09:00 — 15:00</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section className="w-full max-w-container-max mx-auto px-margin py-section-gap flex flex-col gap-12 bg-surface relative overflow-hidden">
        <span className="material-symbols-outlined text-5xl absolute top-[5%] right-[4%] -rotate-12 opacity-30 text-primary-container pointer-events-none">filter_vintage</span>
        <span className="material-symbols-outlined text-4xl absolute bottom-[10%] left-[2%] rotate-20 opacity-25 text-tertiary pointer-events-none">cookie</span>
        <div className="flex flex-col items-center text-center gap-6 mb-8">
          <h2 className="font-display-2xl text-display-2xl text-primary uppercase leading-none tracking-tighter drop-shadow-[4px_4px_0px_rgba(32,26,27,1)]">
            Gemenskap
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface max-w-2xl">
            Tagga oss i dina foton för en chans att vinna veckans gratis bakverk.
            Vi väljer ut den bästa bilden — och du väljer vilket bakverk du tar hem.
          </p>
          <a
            href="https://www.instagram.com/wofflansstenugnsbageri/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-headline-lg text-headline-lg text-on-surface bg-primary-container px-8 py-4 rounded-full border-4 border-on-surface shadow-[6px_6px_0px_0px_rgba(32,26,27,1)] hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_rgba(32,26,27,1)] transition-all flex items-center gap-4 group"
          >
            @wofflan
            <span className="material-symbols-outlined text-4xl group-hover:rotate-45 transition-transform">
              north_east
            </span>
          </a>
        </div>

        {/* Community Gallery — 3-col grid: col 3 spans 2 rows */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
          {/* Col 1, Row 1 — cafe interior */}
          <div className="rounded-[32px] border-4 border-on-surface brutalist-shadow relative overflow-hidden group">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCPVKTOH_GmKmkw2SEDg8xSLA75z4dY6mseij8_lGdoc-qpAzqt8b_wQ95uPd5IYWIEpBpw-zJgF50FybQDY8i8MvAE7y25Wp0DMRvJa1sy2XYbIKag443Y47QOavrb_WZDi0RjwPSeClQbbVE6L3qpT6i3a3KpYd2QTHXSrM2khx7LaxwxlzHaciKpaS4UHC0nOBr-cpQNTQtCi-Yiu8sEAPHvxaI6HyeY1YvWFe-OYSUPnKOp6CVMNMRdvKW8YifBzgPNgZ-lt2Zz"
              alt="Cafe interior"
              width={800}
              height={600}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute bottom-6 left-6 bg-surface border-4 border-on-surface rounded-full px-6 py-2 font-label-bold text-label-bold uppercase shadow-[4px_4px_0px_0px_rgba(32,26,27,1)]">
              Morgonrush
            </div>
          </div>

          {/* Col 2, Row 1 — matcha latte */}
          <div className="rounded-[32px] border-4 border-on-surface brutalist-shadow relative overflow-hidden group">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1Y2JQRRi_6Lh4gEysh4sDUE44Q7gLdX8rXMF0M1u95_hx86-k6jHEp51bkjnBgJxTl8vudjMltqJ3C95XoRGKUF92BNdoSffV5S54lqvxF6uHPaWktOyGvqgB8z3dY3f-3uyOIICsH6Kd554kvfJBNqBZutbAz57JrcRQMuXywP2mXdsitRhyjENQZNMcgq5rv5I_TLo4R7f5ORSb1dkfTv2DyIobtfOsq6qJSqu0bNrYTd1AfVMXS8uLnojaDrG1EjnmqrwX8Sff"
              alt="Matcha latte"
              width={800}
              height={600}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute top-6 right-6 bg-primary text-on-primary border-4 border-on-surface rounded-full px-6 py-2 font-label-bold text-label-bold uppercase shadow-[4px_4px_0px_0px_rgba(32,26,27,1)]">
              Hantverk
            </div>
          </div>

          {/* Col 3, Rows 1–2 — callout (row-span-2) */}
          <div className="lg:row-span-2 rounded-[32px] border-4 border-on-surface brutalist-shadow bg-inverse-surface p-12 text-center flex flex-col justify-center items-center gap-6 min-h-[350px]">
            <h3 className="font-headline-xl text-headline-xl text-inverse-on-surface uppercase leading-none">
              Visa oss<br />ditt bästa
            </h3>
            <p className="font-body-lg text-body-lg text-surface-variant">
              Tagga #Wofflans och din morgonrutin kan bli allas morgoninspo.
              Plus ett gratis bakverk — för att du förtjänar det.
            </p>
            <div className="mt-4 text-primary text-6xl font-black">↓</div>
          </div>

          {/* Col 1, Row 2 — quote */}
          <div className="rounded-[32px] border-4 border-on-surface brutalist-shadow bg-tertiary-fixed p-12 text-center flex flex-col justify-center items-center gap-6 min-h-[300px] hover:-translate-y-2 transition-transform duration-300">
            <span className="material-symbols-outlined text-6xl text-primary">format_quote</span>
            <p className="font-headline-lg text-headline-lg text-on-surface italic leading-snug">
              &ldquo;Kom för en bulle, stannade i en timme. Det händer varje gång.&rdquo;
            </p>
            <p className="font-label-bold text-label-bold uppercase mt-4">@tokyoeats</p>
          </div>

          {/* Col 2, Row 2 — graphic box */}
          <div className="rounded-[32px] border-4 border-on-surface brutalist-shadow bg-primary-container p-12 flex items-center justify-center min-h-[300px] overflow-hidden relative hover:bg-primary transition-colors duration-500 group">
            <div className="absolute -right-8 -top-8 w-48 h-48 bg-surface rounded-full mix-blend-overlay opacity-50 blob-shape animate-[spin_10s_linear_infinite]" />
            <div className="absolute -left-8 -bottom-8 w-32 h-32 bg-tertiary-container rounded-full mix-blend-multiply opacity-50 blob-shape" />
            <span
              className="material-symbols-outlined text-[120px] text-on-surface group-hover:text-surface transition-colors duration-500 drop-shadow-[8px_8px_0px_rgba(32,26,27,1)]"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              local_cafe
            </span>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
