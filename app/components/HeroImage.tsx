"use client";

import Image from "next/image";
import { useRef, useState } from "react";

export default function HeroImage() {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState("rotate(2deg)");
  const [shadow, setShadow] = useState("-16px -16px 0px 0px rgba(32,26,27,1)");

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const rotateX = (-y * 18).toFixed(1);
    const rotateY = (x * 18).toFixed(1);
    const shadowX = (-x * 24 - 16).toFixed(0);
    const shadowY = (-y * 24 - 16).toFixed(0);
    setTransform(
      `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.04)`
    );
    setShadow(`${shadowX}px ${shadowY}px 0px 0px rgba(32,26,27,1)`);
  }

  function handleMouseLeave() {
    setTransform("rotate(2deg)");
    setShadow("-16px -16px 0px 0px rgba(32,26,27,1)");
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex-shrink-0 hidden md:block cursor-pointer"
      style={{ transition: "transform 0.15s ease, box-shadow 0.15s ease" }}
    >
      <Image
        src="/storefront.webp"
        alt="Wofflans Stenugnsbageri storefront"
        width={340}
        height={420}
        priority
        className="rounded-[40px] border-8 border-on-surface object-cover"
        style={{
          transform,
          boxShadow: shadow,
          transition: "transform 0.15s ease, box-shadow 0.15s ease",
        }}
      />
    </div>
  );
}
