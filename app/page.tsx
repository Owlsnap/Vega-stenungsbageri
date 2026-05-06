import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="relative w-full bg-primary-container overflow-hidden flex flex-col items-center min-h-[921px]">
        <div
          className="absolute inset-0 w-full h-full bg-cover bg-center z-0 mix-blend-overlay opacity-40"
          style={{
            backgroundImage:
              "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBbDneJUTSrLRK337dMxQysvq7XbL31C1D_evMFT3xhbl9GKzvnCoFMPChr_X7V4BzDMBuJSdvl6L2IptT7D3i6ETqJ80nsyczyZr6VfdYNwkV2Td90sXizC7OXeK46ctmU6BEYzBbzar81_Z8Jq5CwpG3wtE6B_IDKuGd8xAh_z9qVFQPZWupyHofg-kb5MFxuTTsBOjk4J8O_lfYOdvPMBi1GrytKzb7ROobHfNa5HyfCxBs3JTL-kevotYUjjHlnjVctAORWgUKW')",
          }}
        />
        <span className="material-symbols-outlined text-surface text-6xl absolute top-[20%] left-[10%] rotate-12 opacity-80">
          spa
        </span>
        <span className="material-symbols-outlined text-primary text-5xl absolute top-[40%] right-[15%] -rotate-45 opacity-60">
          local_florist
        </span>
        <span className="material-symbols-outlined text-surface text-7xl absolute bottom-[30%] left-[20%] rotate-45 opacity-70">
          filter_vintage
        </span>
        <div className="relative z-10 w-full max-w-container-max mx-auto px-margin pt-24 pb-48 flex flex-col items-center text-center gap-8">
          <h1 className="font-display-2xl text-display-2xl tracking-[-0.04em] text-on-surface max-w-[1000px] leading-[0.9] drop-shadow-md">
            STEEPED IN BEAUTY
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface max-w-[600px] bg-surface/40 p-6 rounded-3xl backdrop-blur-md shadow-sm">
            Experience the brutal elegance of perfectly extracted espresso
            meeting the delicate notes of spring blossoms. We craft moments,
            not just beverages.
          </p>
          <Link
            href="/menu"
            className="bg-surface text-primary font-label-bold text-label-bold tracking-[0.1em] uppercase px-12 py-6 rounded-full shadow-lg hover:-translate-y-2 hover:shadow-xl transition-all duration-300 flex items-center gap-4 mt-8"
          >
            View Menu
            <span className="material-symbols-outlined">arrow_forward</span>
          </Link>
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
      <section className="w-full bg-surface pb-32 relative">
        <div className="w-full max-w-container-max mx-auto px-margin pt-24">
          <div className="flex flex-col items-center mb-24 text-center">
            <h2 className="font-headline-xl text-headline-xl tracking-[-0.02em] text-primary lowercase tracking-tight mb-4">
              featured brews.
            </h2>
            <Link
              href="/menu"
              className="font-label-bold text-label-bold tracking-[0.1em] uppercase text-on-surface flex items-center gap-2 hover:text-primary transition-colors bg-primary-container px-6 py-3 rounded-full shadow-sm hover:shadow-md"
            >
              Explore All{" "}
              <span className="material-symbols-outlined">east</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start relative z-10">
            {/* Card 1 */}
            <div className="bg-surface-container-lowest rounded-[40px] shadow-xl group hover:-translate-y-4 transition-transform duration-500 flex flex-col h-full overflow-hidden">
              <div className="h-[350px] w-full overflow-hidden p-6 pb-0">
                <div className="relative h-full w-full organic-shape overflow-hidden group-hover:scale-105 transition-transform duration-700 shadow-md">
                  <Image
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAxjkA7b9kHrwQJfnulOMa5Gy-I3MuLMBpDAEGcbfODjy8EXSLLGDotTMPq_HKN3rAuOLEqkIcutYF3H9s0x5YGHhphTVdetcgOmi8HrBvmyFrngawsKKqWU-DvNeoxSV60fXzUqJx17-GroCi60K04OjQIrQRGQzVbg9QgSpF7Pzs-ECBy5A4GwhNKiQZKnvqgLA3PVbVnun6q6N7UVbnfnSqts84HC2qQlBDgfnr2lKkgmb5yuaO5htJRX9YHiy_JiygUh7AzReV2"
                    alt="Tokyo Rose Latte"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="p-10 flex flex-col flex-grow justify-between text-center items-center">
                <div>
                  <span className="inline-block px-4 py-1 rounded-full font-label-bold text-label-bold tracking-[0.1em] uppercase mb-6 bg-primary text-on-primary">
                    Signature
                  </span>
                  <h3 className="font-headline-lg text-headline-lg text-primary mb-4 lowercase">
                    tokyo rose latte
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    Espresso cut with oat milk and infused with our house-made
                    cherry blossom syrup. Finished with dried edible petals.
                  </p>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-surface-container-lowest rounded-[40px] shadow-xl group hover:-translate-y-4 transition-transform duration-500 flex flex-col h-full overflow-hidden mt-0 md:mt-24">
              <div className="h-[350px] w-full overflow-hidden p-6 pb-0">
                <div className="relative h-full w-full organic-shape-2 overflow-hidden group-hover:scale-105 transition-transform duration-700 shadow-md">
                  <Image
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuC9t-6XA8gIItJ3DvI3IiYQiiEa_QXJSQLgfzgoGGPcAr3XGFbGvKxXzCWrJpyhw3lSNjy2bjx2nKVdGPyu9Vb-SYC_-kTME8n0WHV_PJnrLCyrQJnq-0QaqdJm_RYZWNItB5DbHK5ccWK79v9vL2aO9X9VouyY3yz3V_DpOCn6K9IIytxtvv6nwDTb_K0Zv-K0JdxcWxxi5bA5VaLV4bOoZ5CFVv9I8yoVGYhsjQwrow-V4ZzSE3jO8a80ECO3C3_oS2BeruTLZDhd"
                    alt="Kyoto Black"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="p-10 flex flex-col flex-grow justify-between text-center items-center">
                <div>
                  <span className="inline-block px-4 py-1 rounded-full font-label-bold text-label-bold tracking-[0.1em] uppercase mb-6 bg-on-surface text-surface">
                    Pour Over
                  </span>
                  <h3 className="font-headline-lg text-headline-lg text-primary mb-4 lowercase">
                    kyoto black
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    A single-origin dark roast with notes of dark chocolate,
                    volcanic soil, and a surprisingly clean, sharp finish.
                  </p>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-surface-container-lowest rounded-[40px] shadow-xl group hover:-translate-y-4 transition-transform duration-500 flex flex-col h-full overflow-hidden mt-0 md:-mt-12">
              <div className="h-[350px] w-full overflow-hidden p-6 pb-0">
                <div className="relative h-full w-full organic-shape overflow-hidden group-hover:scale-105 transition-transform duration-700 shadow-md">
                  <Image
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDCLEQMCxERPFZiwPYUTBhhYw0_rdMEhe2augCu7fMewVnuMJcGx9skrLMDy6f9O7W0IKIgDe5JgPW2lfwzAvMBPKFRN2nuJaDRp63MDWv8Kyyy3JTTbvIiTvUyMuoa54HVdVlyNUfJOZbV8j4H4GYa7It-Y7kVptDpeYEhMzwfg9TgHtNE3--73lCVrTdix7X7xjh7nv_xkSlijJTczlLAXn9Kyb68T-eFoZuDI8S6Svjxt0N1DZBWbrbK6zDNIW3hXX3d9aIKEJpQ"
                    alt="Matcha Spring"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="p-10 flex flex-col flex-grow justify-between text-center items-center">
                <div>
                  <span className="inline-block px-4 py-1 rounded-full font-label-bold text-label-bold tracking-[0.1em] uppercase mb-6 bg-tertiary text-on-tertiary">
                    Iced
                  </span>
                  <h3 className="font-headline-lg text-headline-lg text-primary mb-4 lowercase">
                    matcha spring
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    Ceremonial grade matcha whisked over ice, topped with a
                    float of sweet blossom cream. A vivid clash of green and
                    pink.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statement */}
      <section className="w-full bg-primary relative pt-32 pb-24 px-margin overflow-hidden">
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
            unapologetically
            <br />
            refined.
          </p>
          <div className="mt-12 inline-block bg-surface p-8 rounded-[40px] shadow-2xl transform rotate-2 max-w-[700px]">
            <p className="font-body-lg text-body-lg text-on-surface text-center">
              We don&apos;t do quiet luxury. We do bold, structural flavor
              wrapped in soft, botanical aesthetics. Welcome to the collision of
              concrete and petals.
            </p>
          </div>
        </div>
      </section>
      <div className="w-full bg-surface h-[60px]" />
    </main>
  );
}
