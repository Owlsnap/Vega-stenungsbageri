import Image from "next/image";
import Link from "next/link";
import FooterSimple from "./components/FooterSimple";
import HeroImage from "./components/HeroImage";

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="relative w-full overflow-hidden flex flex-col items-center min-h-[600px] md:min-h-[921px]">
        <div
          className="absolute inset-0 w-full h-full bg-cover bg-center z-0 mix-blend-overlay opacity-40"
          style={{
            backgroundImage:
              "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBbDneJUTSrLRK337dMxQysvq7XbL31C1D_evMFT3xhbl9GKzvnCoFMPChr_X7V4BzDMBuJSdvl6L2IptT7D3i6ETqJ80nsyczyZr6VfdYNwkV2Td90sXizC7OXeK46ctmU6BEYzBbzar81_Z8Jq5CwpG3wtE6B_IDKuGd8xAh_z9qVFQPZWupyHofg-kb5MFxuTTsBOjk4J8O_lfYOdvPMBi1GrytKzb7ROobHfNa5HyfCxBs3JTL-kevotYUjjHlnjVctAORWgUKW')",
          }}
        />
        <span className="material-symbols-outlined text-6xl absolute top-[20%] left-[10%] rotate-12 opacity-80 text-primary-container">
          spa
        </span>
        <span className="material-symbols-outlined text-primary text-5xl absolute top-[40%] right-[15%] -rotate-45 opacity-60">
          local_florist
        </span>
        <span className="material-symbols-outlined text-7xl absolute bottom-[30%] left-[20%] rotate-45 opacity-70 text-outline-variant">
          filter_vintage
        </span>
        <div className="relative z-10 w-full max-w-container-max mx-auto px-margin pt-16 pb-20 md:pt-24 md:pb-48 flex flex-col md:flex-row items-center justify-center gap-12">
          <div className="flex flex-col items-center gap-8 flex-1">
            <h1 className="font-display-2xl text-headline-xl text-on-surface max-w-[700px] leading-[1] drop-shadow-md">
              Ditt lokala hantverksbageri i Vega
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface max-w-[600px] p-6 rounded-3xl backdrop-blur-md shadow-sm bg-surface-container-low/60">
              Vi tar vår deg på allvar och våra bakverk ännu allvarligare.
              Varje limpa, bulle och tart är noggrant gjord för att vara
              värd din stund.
            </p>
            <Link
              href="/menu"
              className="font-label-bold text-label-bold uppercase px-12 py-6 rounded-full shadow-lg hover:-translate-y-2 hover:shadow-xl transition-all duration-300 flex items-center gap-4 mt-8 bg-primary text-on-primary"
            >
              Se menyn
              <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
          </div>
          <HeroImage />
        </div>
        <svg
          className="absolute bottom-0 left-0 w-full h-auto text-surface"
          fill="none"
          viewBox="0 0 1440 120"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"
            fill="currentColor"
          />
        </svg>
      </section>

      {/* Featured Brews */}
      <section className="w-full bg-surface pb-32 relative overflow-hidden">
        <span className="material-symbols-outlined text-5xl absolute top-[12%] right-[6%] rotate-12 opacity-40 text-tertiary pointer-events-none">bakery_dining</span>
        <span className="material-symbols-outlined text-4xl absolute top-[55%] left-[4%] -rotate-12 opacity-35 text-primary-container pointer-events-none">cookie</span>
        <span className="material-symbols-outlined text-6xl absolute bottom-[8%] right-[10%] rotate-45 opacity-30 text-outline-variant pointer-events-none">local_cafe</span>
        <div className="w-full max-w-container-max mx-auto px-margin pt-24">
          <div className="flex flex-col items-center mb-24 text-center">
            <h2 className="font-headline-xl text-headline-xl tracking-[-0.02em] text-primary lowercase tracking-tight mb-4">
              utvalda paket.
            </h2>
            <Link
              href="/menu"
              className="font-label-bold text-label-bold tracking-[0.1em] uppercase text-on-surface flex items-center gap-2 hover:text-primary transition-colors bg-primary-container px-6 py-3 rounded-full shadow-sm hover:shadow-md"
            >
              Utforska alla{" "}
              <span className="material-symbols-outlined">east</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start relative z-10">
            {/* Card 1 */}
            <div className="bg-surface-container-lowest rounded-[40px] shadow-xl group hover:-translate-y-4 transition-transform duration-500 flex flex-col h-full overflow-hidden">
              <div className="h-[350px] w-full overflow-hidden p-6 pb-0">
                <div className="relative h-full w-full organic-shape overflow-hidden group-hover:scale-105 transition-transform duration-700 shadow-md">
                  <Image
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDax_69HoVJFfTuKYAQDqacRnJAh3Bt6Q4M1r7WvdX5sq8zQAbLRsxM76MqF5mN__hH7RWHDA0iy5wp6tPDDNB8nH3aRcwD3taTS5wx_K2n23dRlgmv19M6BLuwnnc-z6i4x2WSszYClLh7abpG9hXpaQd0oKcIMOnDhWbTIrSxexfYaQax-tl6aFDhDAj4py2WwN0sUeS0vkJ3Mf_WKqtu1Tui0RbvnpVH20281tpDMsJ3phPFVP05KsQUQzCQD81Si4VZgpMl1ws"
                    alt="Frukostpaket"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="p-10 flex flex-col flex-grow justify-between text-center items-center">
                <div>
                  <span className="inline-block px-4 py-1 rounded-full font-label-bold text-label-bold tracking-[0.1em] uppercase mb-6 bg-primary text-on-primary">
                    Klassiker
                  </span>
                  <h3 className="font-headline-lg text-headline-lg text-primary mb-4 lowercase">
                    frukostpaket
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    Det perfekta morgonvalet: nybakat bröd, krämigt smör och de pålägg som faktiskt gör morgonen värd det.
                  </p>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-surface-container-lowest rounded-[40px] shadow-xl group hover:-translate-y-4 transition-transform duration-500 flex flex-col h-full overflow-hidden mt-0 md:mt-24">
              <div className="h-[350px] w-full overflow-hidden p-6 pb-0">
                <div className="relative h-full w-full organic-shape-2 overflow-hidden group-hover:scale-105 transition-transform duration-700 shadow-md">
                  <Image
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAkTvYtyzzwp7PFUdBzZDk_hdyrEhK-I8AH8Ef9wG1cZj21sTSSVY3Q38QAqqRV8jnJI07qI1H9lHkmtuKmtMy-rrbQHnht6-DLkwWJDiCohVw0d6T9ftBFGThX2HjL3BLHMJBUTkvDkcf8MC_9biBLlpGNq9ASn0t8hSxCuMi2C7LxHqzU2nRpse32Z6LnbIx1OyUOd_H6suTirKFufJwuKfgJSxJ6rNaq8KOGmXvP9UBm-mxQZdrkjDjTtzsnZ5UT5P2UEf2kU_k"
                    alt="Surdegskorg"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="p-10 flex flex-col flex-grow justify-between text-center items-center">
                <div>
                  <span className="inline-block px-4 py-1 rounded-full font-label-bold text-label-bold tracking-[0.1em] uppercase mb-6 bg-on-surface text-surface">
                    Surdeg
                  </span>
                  <h3 className="font-headline-lg text-headline-lg text-primary mb-4 lowercase">
                    surdegskorg
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    En korg med våra bästa surdegsbröd — krispig skorpa, segt inkråm och en syra som sitter kvar.
                  </p>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-surface-container-lowest rounded-[40px] shadow-xl group hover:-translate-y-4 transition-transform duration-500 flex flex-col h-full overflow-hidden mt-0 md:-mt-12">
              <div className="h-[350px] w-full overflow-hidden p-6 pb-0">
                <div className="relative h-full w-full organic-shape overflow-hidden group-hover:scale-105 transition-transform duration-700 shadow-md">
                  <Image
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDx-GURqWjEjsL_GJNN97KGN52aRhtErJU6ZCIVSQyErOV1v5_174J_At-FZ3_9jBqC6Mni5h9OdpNw-NM_PejB0sASSGhkySsQWSpWRRx7gvQNLXH-UOj3m_v8BWFoNguClhGtQaSLdjtzpd82SOyGnp4z_tLf7LPgb2Hr2k3Gxr4BKBakPJXLsC5AONSlxN3tUeI336YhcQcNHTMtqjvOpUoVfdxm9oKlaZ2wqhByfHcf5G9jpyw1yHkM65bEfMs9d95R_nQCrnQ"
                    alt="Sötsaksbox"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="p-10 flex flex-col flex-grow justify-between text-center items-center">
                <div>
                  <span className="inline-block px-4 py-1 rounded-full font-label-bold text-label-bold tracking-[0.1em] uppercase mb-6 bg-tertiary text-on-tertiary">
                    Fika
                  </span>
                  <h3 className="font-headline-lg text-headline-lg text-primary mb-4 lowercase">
                    sötsaksbox
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    Handgjorda bullar, drömmar och småkakor — perfekt för en fika som faktiskt känns som något.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statement */}
      <section className="w-full bg-primary relative pt-16 pb-16 md:pt-32 md:pb-24 px-margin overflow-hidden">
        <span className="material-symbols-outlined text-5xl absolute top-[20%] right-[20%] -rotate-12 opacity-25 text-on-primary pointer-events-none">spa</span>
        <span className="material-symbols-outlined text-4xl absolute bottom-[20%] left-[25%] rotate-30 opacity-20 text-on-primary pointer-events-none">filter_vintage</span>
        <svg
          className="absolute top-0 left-0 w-full h-auto text-surface rotate-180"
          fill="none"
          viewBox="0 0 1440 120"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"
            fill="currentColor"
          />
        </svg>
        <div className="absolute -left-[10%] top-[10%] opacity-20 pointer-events-none rotate-45">
          <span className="material-symbols-outlined text-[400px] text-surface">
            energy_savings_leaf
          </span>
        </div>
        <div className="absolute -right-[5%] bottom-[10%] opacity-20 pointer-events-none -rotate-12">
          <span className="material-symbols-outlined text-[300px] text-surface">
            coffee
          </span>
        </div>
        <div className="max-w-container-max mx-auto text-center relative z-10 flex flex-col items-center">
          <p className="font-display-2xl text-display-2xl tracking-[-0.04em] text-on-primary lowercase tracking-tighter leading-[0.85] break-words drop-shadow-lg">
            gjort för hand.
            <br />
            säsong för säsong.
          </p>
          <div className="mt-12 inline-block bg-surface p-8 rounded-[40px] shadow-2xl transform rotate-2 max-w-[700px]">
            <p className="font-body-lg text-body-lg text-on-surface text-center leading-loose">
              Varje bulle, limpa och tårta görs för hand — ett hantverk som syns i varje skiva.
            </p>
          </div>
        </div>
      </section>
      <div className="w-full bg-surface h-[60px]" />
      <FooterSimple />
    </main>
  );
}
