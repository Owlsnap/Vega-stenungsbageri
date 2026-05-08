"use client";

import { useState } from "react";

const categories = [
  { label: "Alla", rotate: "rotate-3" },
  { label: "Bröd", rotate: "-rotate-2" },
  { label: "Tårtor", rotate: "rotate-6" },
  { label: "Sötsaker", rotate: "-rotate-3" },
];

export default function MenuFilterBar() {
  const [active, setActive] = useState("Alla");

  return (
    <div className="sticky top-[88px] z-40 bg-surface/80 backdrop-blur-md py-8 flex flex-wrap justify-center gap-6 mb-32 rounded-[40px]">
      {categories.map(({ label, rotate }) => {
        const isActive = active === label;
        return (
          <button
            key={label}
            onClick={() => setActive(label)}
            className={`border-4 border-on-surface rounded-full w-28 h-28 flex items-center justify-center font-label-bold text-label-bold uppercase transition-all duration-300 transform ${rotate} ${
              isActive
                ? "bg-primary text-on-primary shadow-[2px_2px_0px_0px_rgba(32,26,27,1)] translate-y-1"
                : "bg-surface-container-lowest text-on-surface shadow-[6px_6px_0px_0px_rgba(32,26,27,1)] hover:bg-surface-container hover:-translate-y-2 hover:shadow-[10px_10px_0px_0px_rgba(32,26,27,1)]"
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
