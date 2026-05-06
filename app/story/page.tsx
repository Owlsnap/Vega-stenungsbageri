import Image from "next/image";
import FooterSimple from "../components/FooterSimple";

export const metadata = {
  title: "Vår historia - Wofflans Bageri",
};

const STORY_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuA6U4SVTqbQrGXiv5yN0xXbWJZr_WHoDG7YZU-YytFxFFZSAT857c7arkhEhZEpLW-ka2QFsZddzVFlXTkqgMDbDG-YjMeUE9UGdk9kcUIugdKnwC4WGFGFEO4GTS-SoItVQR9TIepl2TdkzHke0YZPB0l1un73H3fGii4yYXb68ngiPKRYHNKIA6qUZ3kGaTgvhH06Sr9NB0zrzW1FJoSH7Fi8nIJNUSet8l1wJJO1CFlAHzgov4TI_wuxyVlkCWGVXNjhGH14nVWd";

export default function StoryPage() {
  return (
    <main className="w-full relative bg-surface overflow-hidden">
      {/* Floating background icons */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <span
          className="material-symbols-outlined text-primary/30 text-6xl absolute top-32 left-10 animate-float"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          eco
        </span>
        <span
          className="material-symbols-outlined text-tertiary/20 text-8xl absolute top-96 right-20 animate-float-slow"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          eco
        </span>
        <span
          className="material-symbols-outlined text-secondary/20 text-5xl absolute top-[800px] left-1/4 animate-float-fast"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          coffee
        </span>
        <span
          className="material-symbols-outlined text-primary-container/40 text-9xl absolute top-[1200px] -right-10 animate-float-slow"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          local_cafe
        </span>
        <span
          className="material-symbols-outlined text-tertiary-container/50 text-7xl absolute top-[1800px] left-10 animate-float"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          eco
        </span>
        <span
          className="material-symbols-outlined text-primary/20 text-6xl absolute top-[2200px] right-1/3 animate-float-fast"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          coffee_maker
        </span>
      </div>

      {/* Chapter 1: The Roots */}
      <section className="relative z-10 w-full pt-32 pb-48 px-margin bg-surface-bright curved-bottom">
        <div className="max-w-[1440px] mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="w-full lg:w-1/2 flex flex-col gap-8 items-start">
            <div className="inline-flex items-center gap-2 border-4 border-on-surface rounded-full px-6 py-3 bg-primary-container text-on-surface -rotate-2 hover:rotate-0 transition-transform brutalist-shadow">
              <span
                className="material-symbols-outlined text-2xl"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                eco
              </span>
              <span className="font-label-bold text-label-bold uppercase text-lg">
                Kapitel 01
              </span>
            </div>
            <h1 className="font-display-2xl text-display-2xl text-primary leading-none">
              Rötterna.
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
              Det började med ett enda körsbärsblomträd och en djup
              uppskattning för de stilla stunderna. Vi strävade efter att blanda
              brutalistarkitekturens robusta, jordnära energi med naturens
              flyktiga, delikata skönhet.
            </p>
            <button className="mt-4 font-label-bold text-label-bold uppercase bg-tertiary-container text-on-surface px-8 py-4 border-4 border-on-surface brutalist-shadow rounded-full hover:scale-105 transition-transform duration-200 flex items-center gap-2">
              Upptäck ursprunget
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>

          <div className="w-full lg:w-1/2 relative h-[600px]">
            <div className="absolute inset-0 bg-primary-fixed rounded-full rotate-6 scale-105 opacity-50 blur-2xl" />
            <div className="relative z-10 w-full h-full -rotate-3">
              <Image
                src={STORY_IMAGE}
                alt="Cherry blossoms and roots"
                fill
                className="object-cover rounded-[100px] rounded-tl-none rounded-br-none border-8 border-surface-container-lowest shadow-2xl"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 z-20 bg-tertiary text-on-tertiary p-8 rounded-full border-4 border-surface shadow-xl rotate-12 animate-float-slow">
              <span className="font-headline-lg text-headline-lg block text-center leading-none">
                Est.
                <br />
                2024
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 2: The Brew */}
      <section className="relative z-10 w-full py-48 px-margin bg-surface-container -mt-20">
        <div className="absolute top-0 left-0 w-full overflow-hidden leading-none">
          <svg
            className="relative block w-full h-[150px]"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              className="fill-surface-bright"
              d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
            />
          </svg>
        </div>

        <div className="max-w-[1440px] mx-auto flex flex-col-reverse lg:flex-row items-center gap-16 relative z-10">
          <div className="w-full lg:w-1/2 relative h-[600px] flex justify-center items-center">
            <div className="w-[80%] h-[80%] bg-tertiary-container rounded-full absolute mix-blend-multiply filter blur-xl opacity-70 animate-float" />
            <div className="w-[70%] h-[70%] bg-primary-container rounded-full absolute mix-blend-multiply filter blur-xl opacity-70 right-0 bottom-0 animate-float-slow" />
            <div className="relative z-10 w-[80%] h-[80%]">
              <Image
                src={STORY_IMAGE}
                alt="Coffee brewing process"
                fill
                className="object-cover rounded-full border-8 border-surface-container-lowest shadow-2xl"
              />
            </div>
            <span className="material-symbols-outlined text-secondary absolute top-10 left-10 text-4xl rotate-45 animate-float-fast">
              coffee
            </span>
            <span className="material-symbols-outlined text-secondary absolute bottom-20 right-10 text-5xl -rotate-12 animate-float">
              coffee
            </span>
          </div>

          <div className="w-full lg:w-1/2 flex flex-col gap-8 items-start lg:pl-16">
            <div className="inline-flex items-center gap-2 border-4 border-on-surface rounded-full px-6 py-3 bg-surface-container-highest text-on-surface rotate-2 hover:rotate-0 transition-transform brutalist-shadow">
              <span
                className="material-symbols-outlined text-2xl"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                coffee_maker
              </span>
              <span className="font-label-bold text-label-bold uppercase text-lg">
                Kapitel 02
              </span>
            </div>
            <h2 className="font-headline-xl text-headline-xl text-tertiary leading-tight">
              Brygden.
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
              Vår process är oförsäktat. Vi använder tunga, industriella rosters
              för att extrahera djupa smaker, men avslutar varje kopp med blommiga,
              eteriska toner. Det är en ständig dialog mellan hård verklighet
              och mjuka drömmar.
            </p>
            <div className="flex gap-4 flex-wrap mt-4">
              <span className="px-6 py-3 border-4 border-on-surface bg-surface-bright font-label-bold text-label-bold uppercase rounded-full -rotate-3 hover:scale-105 transition-transform brutalist-shadow">
                Hantverksrostning
              </span>
              <span className="px-6 py-3 border-4 border-on-surface bg-primary-container font-label-bold text-label-bold uppercase rounded-full rotate-3 hover:scale-105 transition-transform brutalist-shadow">
                Kronbladsinfusion
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 3: The Space */}
      <section className="relative z-10 w-full py-48 px-margin bg-primary-fixed curved-bottom">
        <div className="max-w-[1440px] mx-auto flex flex-col items-center text-center gap-12">
          <div className="inline-flex items-center gap-2 border-4 border-on-surface rounded-full px-6 py-3 bg-surface-container-lowest text-on-surface -rotate-1 hover:rotate-0 transition-transform brutalist-shadow">
            <span
              className="material-symbols-outlined text-2xl"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              local_cafe
            </span>
            <span className="font-label-bold text-label-bold uppercase text-lg">
              Kapitel 03
            </span>
          </div>
          <h2 className="font-headline-xl text-headline-xl text-on-surface leading-tight">
            Utrymmet.
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl text-center">
            Betonväggar möter mjukt rosa ljus. En brutalistisk-lite fristad
            utformad för att främja kontakt. Vi byggde ett utrymme som kräver
            din uppmärksamhet men tröstar din själ.
          </p>

          <div className="relative w-full max-w-4xl h-[500px] mt-12">
            <div className="absolute left-0 top-0 w-[60%] h-[350px] z-10 -rotate-6">
              <Image
                src={STORY_IMAGE}
                alt="Interior concrete"
                fill
                className="object-cover rounded-[40px] border-8 border-surface-container-lowest shadow-2xl"
              />
            </div>
            <div className="absolute right-0 bottom-0 w-[55%] h-[350px] z-20 rotate-3">
              <Image
                src={STORY_IMAGE}
                alt="Soft pink lighting"
                fill
                className="object-cover rounded-full border-8 border-primary shadow-2xl"
              />
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 bg-tertiary-fixed text-on-tertiary-fixed p-6 rounded-full border-4 border-on-surface brutalist-shadow animate-float">
              <span className="material-symbols-outlined text-4xl">
                favorite
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA: Join the Story */}
      <section className="w-full bg-on-surface text-surface py-[160px] px-margin border-t-8 border-primary-container relative overflow-hidden -mt-24 pt-48 z-0">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_#ffb7c5_0%,_transparent_70%)] pointer-events-none" />
        <div className="max-w-[1440px] mx-auto flex flex-col items-center text-center relative z-10">
          <h2 className="font-display-2xl text-display-2xl text-primary-fixed leading-none uppercase mb-8">
            Gå med i historien
          </h2>
          <p className="font-body-lg text-body-lg text-surface-dim max-w-2xl mb-16">
            Bli en del av vår berättelse. Upplev sammanställningen av tung
            betong och delikata kronblad. Prenumerera för exklusiva släpp och
            intima evenemang.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 w-full max-w-xl">
            <div className="relative flex-grow">
              <label className="sr-only" htmlFor="email">
                E-postadress
              </label>
              <input
                id="email"
                type="email"
                placeholder="DIN E-POST"
                className="w-full bg-surface-container-lowest text-on-surface font-label-bold text-label-bold uppercase px-6 py-4 border-4 border-surface-container-lowest focus:border-primary-container outline-none transition-colors brutalist-shadow rounded-full placeholder:text-outline"
              />
            </div>
            <button
              type="submit"
              className="font-label-bold text-label-bold uppercase bg-primary-container text-on-primary-container px-8 py-4 border-4 border-primary-container brutalist-shadow rounded-full hover:scale-105 transition-all duration-200 whitespace-nowrap"
            >
              Prenumerera
            </button>
          </form>
        </div>
      </section>
      <FooterSimple />
    </main>
  );
}
