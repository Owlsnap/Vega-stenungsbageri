"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import OrderModal from "./OrderModal";

export default function Header() {
  const [modalOpen, setModalOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="bg-surface sticky w-full top-0 z-50">
        <div className="flex justify-between items-center w-full px-margin py-6 max-w-container-max mx-auto">
          <Link href="/" aria-label="Wofflans Bageri">
            <Image
              src="/wofflans-logo.svg"
              alt="Wofflans Bageri"
              width={120}
              height={61}
              priority
            />
          </Link>
          <nav className="hidden md:flex gap-gutter items-center">
            <Link
              href="/menu"
              className="font-label-bold text-label-bold tracking-[0.1em] text-on-surface hover:text-primary transition-colors duration-200"
            >
              Meny
            </Link>
            <Link
              href="/visit"
              className="font-label-bold text-label-bold tracking-[0.1em] text-on-surface hover:text-primary transition-colors duration-200"
            >
              Besök oss
            </Link>
            <Link
              href="/story"
              className="font-label-bold text-label-bold tracking-[0.1em] text-on-surface hover:text-primary transition-colors duration-200"
            >
              Vår historia
            </Link>
          </nav>
          <button
            onClick={() => setModalOpen(true)}
            className="hidden md:block bg-primary text-on-primary font-label-bold text-label-bold tracking-[0.1em] px-8 py-4 rounded-full shadow-lg hover:-translate-y-1 hover:shadow-xl transition-all duration-200"
          >
            Beställ nu
          </button>
          <button
            className="md:hidden flex items-center justify-center p-2 text-primary"
            onClick={() => setMenuOpen(true)}
            aria-label="Öppna meny"
          >
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-[60] bg-surface flex flex-col md:hidden">
          <div className="flex justify-between items-center px-5 py-6 border-b-2 border-outline-variant">
            <Link href="/" onClick={() => setMenuOpen(false)} aria-label="Wofflans Bageri">
              <Image src="/wofflans-logo.svg" alt="Wofflans Bageri" width={100} height={50} />
            </Link>
            <button
              onClick={() => setMenuOpen(false)}
              className="text-primary p-2"
              aria-label="Stäng meny"
            >
              <span className="material-symbols-outlined text-3xl">close</span>
            </button>
          </div>
          <nav className="flex flex-col gap-8 px-8 pt-12">
            <Link
              href="/menu"
              onClick={() => setMenuOpen(false)}
              className="font-headline-lg text-3xl text-on-surface hover:text-primary transition-colors"
            >
              Meny
            </Link>
            <Link
              href="/visit"
              onClick={() => setMenuOpen(false)}
              className="font-headline-lg text-3xl text-on-surface hover:text-primary transition-colors"
            >
              Besök oss
            </Link>
            <Link
              href="/story"
              onClick={() => setMenuOpen(false)}
              className="font-headline-lg text-3xl text-on-surface hover:text-primary transition-colors"
            >
              Vår historia
            </Link>
          </nav>
          <div className="px-8 pt-12">
            <button
              onClick={() => {
                setMenuOpen(false);
                setModalOpen(true);
              }}
              className="w-full bg-primary text-on-primary font-label-bold text-label-bold tracking-[0.1em] px-8 py-4 rounded-full shadow-lg"
            >
              Beställ nu
            </button>
          </div>
        </div>
      )}

      <OrderModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
