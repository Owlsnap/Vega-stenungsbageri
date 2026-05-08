"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import OrderModal from "./OrderModal";

export default function Header() {
  const [modalOpen, setModalOpen] = useState(false);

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
          <button className="md:hidden flex items-center justify-center p-2 text-primary">
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </header>
      <OrderModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
