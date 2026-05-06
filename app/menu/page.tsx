import Image from "next/image";
import Footer from "../components/Footer";

export const metadata = {
  title: "Meny - Wofflans Bageri",
};

export default function MenuPage() {
  return (
    <>
      {/* Decorative Margin Illustrations */}
      <div className="fixed top-20 left-0 w-32 h-64 opacity-20 pointer-events-none hidden lg:block z-0">
        <svg fill="none" viewBox="0 0 100 200" xmlns="http://www.w3.org/2000/svg">
          <path d="M10 50 C 40 20, 80 80, 50 120 C 20 160, -10 100, 10 50 Z" stroke="#864e5a" strokeWidth="2" />
          <circle cx="45" cy="85" fill="#ffb7c5" r="5" />
          <circle cx="65" cy="75" fill="#ffb7c5" r="3" />
          <path d="M45 85 L 60 150" stroke="#864e5a" strokeDasharray="4 4" strokeWidth="1.5" />
        </svg>
      </div>
      <div className="fixed bottom-20 right-0 w-48 h-64 opacity-10 pointer-events-none hidden lg:block z-0 rotate-180">
        <svg fill="none" viewBox="0 0 100 200" xmlns="http://www.w3.org/2000/svg">
          <path d="M10 50 C 40 20, 80 80, 50 120 C 20 160, -10 100, 10 50 Z" stroke="#864e5a" strokeWidth="3" />
          <path d="M45 85 L 60 150" stroke="#864e5a" strokeWidth="2" />
        </svg>
      </div>

      <main className="max-w-container-max mx-auto overflow-hidden px-margin pt-32 pb-section-gap relative z-10">
        {/* Section Header */}
        <div className="mb-24 text-center relative flex flex-col items-center">
          <h1 className="font-display-2xl text-display-2xl text-on-surface uppercase mb-8 transform -rotate-2">
            Utvalda <br /> erbjudanden.
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl text-center">
            Upplev våra signaturblandningar och handgjorda sötsaker. Varje produkt
            är noggrant förberedd med balans mellan strukturell intensitet och
            delikata smakprofiler.
          </p>
        </div>

        {/* Sticky Filter Bar */}
        <div className="sticky top-[88px] z-40 bg-surface/80 backdrop-blur-md py-8 flex flex-wrap justify-center gap-6 mb-32 rounded-[40px]">
          <button className="bg-primary text-on-primary border-4 border-on-surface rounded-full w-28 h-28 flex items-center justify-center font-label-bold text-label-bold uppercase shadow-[6px_6px_0px_0px_rgba(32,26,27,1)] hover:-translate-y-2 hover:shadow-[10px_10px_0px_0px_rgba(32,26,27,1)] transition-all duration-300 transform rotate-3">
            Alla
          </button>
          <button className="bg-surface-container-lowest text-on-surface border-4 border-on-surface rounded-full w-28 h-28 flex items-center justify-center font-label-bold text-label-bold uppercase shadow-[6px_6px_0px_0px_rgba(32,26,27,1)] hover:bg-surface-container hover:-translate-y-2 hover:shadow-[10px_10px_0px_0px_rgba(32,26,27,1)] transition-all duration-300 transform -rotate-2">
            Kaffe
          </button>
          <button className="bg-surface-container-lowest text-on-surface border-4 border-on-surface rounded-full w-28 h-28 flex items-center justify-center font-label-bold text-label-bold uppercase shadow-[6px_6px_0px_0px_rgba(32,26,27,1)] hover:bg-surface-container hover:-translate-y-2 hover:shadow-[10px_10px_0px_0px_rgba(32,26,27,1)] transition-all duration-300 transform rotate-6">
            Te
          </button>
          <button className="bg-surface-container-lowest text-on-surface border-4 border-on-surface rounded-full w-28 h-28 flex items-center justify-center font-label-bold text-label-bold uppercase shadow-[6px_6px_0px_0px_rgba(32,26,27,1)] hover:bg-surface-container hover:-translate-y-2 hover:shadow-[10px_10px_0px_0px_rgba(32,26,27,1)] transition-all duration-300 transform -rotate-3">
            Sötsaker
          </button>
        </div>

        {/* Item Spotlights */}
        <div className="flex flex-col gap-40">
          {/* Item 1: Sakura Latte */}
          <article className="relative w-full py-20 flex flex-col md:flex-row items-center justify-center gap-16 group">
            <div className="absolute inset-0 bg-primary-container rounded-[80px] transform -skew-y-2 scale-105 z-0 transition-transform duration-700 group-hover:scale-110 group-hover:-rotate-1" />
            <div className="relative z-10 w-full md:w-1/2 flex justify-end">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCNFFjojrWY9lkYkE0xzmptNxUUgcnx_dS8C-D5pC8we6tEnLUT2kiY20TwQW4Oa2YswThC3bC6IwcT-DXXbceb3TGMzUJ9cJi-mUHKTMWqIpn3pYaVy9nUaLX58VA3afYtDbG8lOh5gAEwUvy9r1lN--K7rdiH2U4GEKNLVsPhajk19cmT1Ix8WWiI2KustufXULWIjNG43IYGfSVJLOl7hlG36Jw8ZZ7EQULvRxDp-wlniQ76azHUdf3QDBviPE0Ku-9l-GtIKxHW"
                alt="Sakura Latte"
                width={600}
                height={500}
                className="w-[90%] object-cover rounded-[60px] border-8 border-on-surface shadow-[16px_16px_0px_0px_rgba(32,26,27,1)] transform rotate-3 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-105"
              />
              <div className="absolute -top-8 -right-8 bg-surface-container-lowest border-4 border-on-surface text-on-surface font-headline-lg px-6 py-4 rounded-full shadow-[8px_8px_0px_0px_rgba(32,26,27,1)] transform rotate-12 z-20">
                $7.50
              </div>
            </div>
            <div className="relative z-10 w-full md:w-1/2 pl-4 pr-12">
              <div className="inline-block bg-surface-container-lowest text-on-surface font-label-bold text-label-bold px-6 py-3 border-4 border-on-surface rounded-full mb-8 shadow-[4px_4px_0px_0px_rgba(32,26,27,1)] transform -rotate-3">
                SIGNATUR
              </div>
              <h2 className="font-display-2xl text-display-2xl text-on-surface mb-8 leading-none drop-shadow-md">
                Sakura
                <br />
                Latte
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-lg mb-8">
                Vår flaggskeppsdryck. En delikat balans av jordnära espresso,
                ångad havremjölk och vår hemgjorda körsbärsblomreduktion.
                Serveras med en doft av frystad torkade kronblad.
              </p>
            </div>
          </article>

          {/* Item 2: Matcha Mochi */}
          <article className="relative w-full py-20 flex flex-col md:flex-row-reverse items-center justify-center gap-16 group">
            <div className="absolute inset-0 bg-tertiary-fixed rounded-[100px] transform skew-y-3 scale-105 z-0 transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1" />
            <div className="relative z-10 w-full md:w-1/2 flex justify-start">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxFxi4Cjs8dk_3mAyL-5SYWOg4nsIuDPXOw3Svxs5Mn7H2SjxGjo8RS-bY0m0WE4IU0Fn_wmfpwfABW_9ap88jfZr3HBvNtU0SGGOklymHjLaWLiHmg87P-MNniVqgHqFW6QVdjew8lRCLjnxoV1dAscFSd6i41qaiHGjYnQbOaUzUezmfpziXk6EHFOEhWTkGYzJ0o8hKBV912dPGWC5m1iR5oMF1T7_j5WWGF7DKN8mIUpvBkio57_QYdoAHZswwfWLxTPGQNRz8"
                alt="Matcha Mochi"
                width={600}
                height={500}
                className="w-[85%] object-cover rounded-[50px] border-8 border-on-surface shadow-[16px_16px_0px_0px_rgba(32,26,27,1)] transform -rotate-2 transition-transform duration-500 group-hover:-rotate-4 group-hover:scale-105"
              />
              <div className="absolute -bottom-6 -left-6 bg-surface-container-lowest border-4 border-on-surface text-on-surface font-headline-lg px-6 py-4 rounded-full shadow-[8px_8px_0px_0px_rgba(32,26,27,1)] transform -rotate-12 z-20">
                $5.00
              </div>
            </div>
            <div className="relative z-10 w-full md:w-1/2 pr-4 pl-12 text-right flex flex-col items-end">
              <h2 className="font-display-2xl text-display-2xl text-on-surface mb-8 leading-none drop-shadow-md">
                Matcha
                <br />
                Mochi
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-lg mb-8">
                Seg, mjuk riskaka fylld med matcha av ceremoniell klass
                blandad med söt röd bönpasta.
              </p>
            </div>
          </article>

          {/* Item 3: Yuzu Tart */}
          <article className="relative w-full py-20 flex flex-col md:flex-row items-center justify-center gap-16 group">
            <div className="absolute inset-0 bg-secondary-fixed rounded-[90px] transform -skew-y-1 scale-105 z-0 transition-transform duration-700 group-hover:scale-110 group-hover:-rotate-2" />
            <div className="relative z-10 w-full md:w-1/2 flex justify-end">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD5YO3Vs_mCZxV-YHe6qSV6vvS5DsXOWLcWWaM-iS4hRSVnvLD_4fdbDYB_9zyYs181AXtHcrsZml6HIKzlPlfY48z3o6km4M2iZ_22xIttxyQYjnQ1RPYNtDIsD1drcNbR-UAG8GZEm0ina5enyFhdXa_opOYbAuebD5n1mPZuePExKfk20uL09bJc5ITLgryuVILcONKUMj5XOKSmurJwJr6gKMm51RBW8c4nTn-DU6GiWAOHfvBrLre-oL3KEEV6quPS_euOzg3Y"
                alt="Yuzu Tart"
                width={600}
                height={500}
                className="w-[80%] object-cover rounded-[70px] border-8 border-on-surface shadow-[16px_16px_0px_0px_rgba(32,26,27,1)] transform rotate-4 transition-transform duration-500 group-hover:rotate-8 group-hover:scale-105"
              />
              <div className="absolute top-1/2 -right-8 -translate-y-1/2 bg-surface-container-lowest border-4 border-on-surface text-on-surface font-headline-lg px-6 py-4 rounded-full shadow-[8px_8px_0px_0px_rgba(32,26,27,1)] transform rotate-6 z-20">
                $8.50
              </div>
            </div>
            <div className="relative z-10 w-full md:w-1/2 pl-4 pr-12">
              <h2 className="font-display-2xl text-display-2xl text-on-surface mb-8 leading-none drop-shadow-md">
                Yuzu
                <br />
                Tart
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-lg mb-8">
                En skarp, citrusig yuzukräm i ett strukturerat smörigt skal,
                krönt med flamberad maräng.
              </p>
            </div>
          </article>

          {/* Item 4: Kyoto Cold Brew */}
          <article className="relative w-full py-32 flex flex-col md:flex-row-reverse items-center justify-center gap-16 group">
            <div className="absolute inset-0 bg-primary-fixed rounded-[120px] transform skew-y-2 scale-110 z-0 transition-transform duration-700 group-hover:scale-105 group-hover:rotate-1" />
            <div className="relative z-10 w-full md:w-1/2 flex justify-start">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB3trHvRnHB2gAEWTikABgMIn4qdaozBFhC6UddSDh2G5tlWwVKb3DsN6Vz0dhTFiB5HWHki1csAyBlM7YmEzfERksvnbO5jmaaxsnTUwS3rypP3CIggIKUL5dPeXNqzHtI4xsU2mqzIPAApXb5U6E4j8FDxkhWNSLRHEht13cO6X8GJCrXAYQGxTmZNYtvpSbusBhp01ljJ_sR_Wc2c-yRL0HkxOjOJhk7nEvyt9r6GDwtM5x6OonpeUwKsUnovc1C2J1QNPYwp8jB"
                alt="Cold Brew Apparatus"
                width={600}
                height={600}
                className="w-[70%] object-cover rounded-[40px] border-8 border-on-surface shadow-[24px_24px_0px_0px_rgba(32,26,27,1)] transform -rotate-3 transition-transform duration-500 group-hover:-rotate-5 group-hover:scale-105"
              />
              <div className="absolute bottom-1/4 -left-12 bg-surface border-4 border-on-surface text-on-surface font-headline-xl px-8 py-6 rounded-full shadow-[12px_12px_0px_0px_rgba(32,26,27,1)] transform -rotate-6 z-20 font-black">
                $6.00
              </div>
            </div>
            <div className="relative z-10 w-full md:w-1/2 pr-4 pl-12 text-right flex flex-col items-end">
              <div className="inline-block bg-surface text-on-surface font-label-bold text-label-bold px-6 py-3 border-4 border-on-surface rounded-full mb-8 shadow-[4px_4px_0px_0px_rgba(32,26,27,1)] transform rotate-3">
                SPECIALITET
              </div>
              <h2 className="font-display-2xl text-display-2xl text-on-primary-fixed-variant mb-8 tracking-tighter leading-none drop-shadow-lg">
                Kyoto
                <br />
                Cold Brew
              </h2>
              <p className="font-body-lg text-body-lg text-on-primary-fixed-variant max-w-lg mb-12">
                Långsamt droppat under 12 timmar med vår specialbyggda glassapparat.
                Ger en otroligt len, lågsyrlig profil med toner av mörk choklad
                och svart körsbär.
              </p>
              <button className="bg-surface border-4 border-on-surface text-on-surface px-8 py-4 rounded-full hover:bg-primary-container hover:text-on-primary-container transition-colors shadow-[8px_8px_0px_0px_rgba(32,26,27,1)] transform -rotate-2 font-label-bold text-label-bold uppercase flex items-center gap-2 hover:scale-105">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                  add
                </span>
                Lägg till beställning
              </button>
            </div>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
