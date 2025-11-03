"use client";

import { useRef, useState } from "react";
import { ModeToggle } from "../dark-mode/page";

export default function Header() {
  const [hoverStyle, setHoverStyle] = useState<{
    left: number;
    width: number;
    opacity: number;
  }>({ left: 0, width: 0, opacity: 0 });

  const navRef = useRef<HTMLDivElement>(null);
  const items = ["Features", "Demos", "Documentation", "Components", "Pricing"];

  const handleMouseEnter = (e: React.MouseEvent<HTMLParagraphElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const parentRect = navRef.current?.getBoundingClientRect();
    if (!parentRect) return;

    setHoverStyle({
      left: rect.left - parentRect.left,
      width: rect.width,
      opacity: 1,
    });
  };

  const handleMouseLeave = () => {
    setHoverStyle((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div className="w-full py-6 flex items-center justify-between px-8 relative">
      <h1 className="text-3xl font-bold">Hummet</h1>

      <nav
        ref={navRef}
        className="relative flex items-center gap-6 text-md font-semibold px-2"
        onMouseLeave={handleMouseLeave}
      >
        <div
          className="absolute top-1/2 -translate-y-1/2 h-9 rounded-md bg-neutral-200 dark:bg-neutral-700 transition-all duration-300 ease-in-out z-0"
          style={{
            left: `${hoverStyle.left}px`,
            width: `${hoverStyle.width}px`,
            opacity: hoverStyle.opacity,
          }}
        />

        {items.map((item, i) => (
          <p
            key={i}
            onMouseEnter={handleMouseEnter}
            className="relative px-4 py-2 rounded-md cursor-pointer transition-colors duration-300 whitespace-nowrap z-10 hover:text-black dark:hover:text-white"
          >
            {item}
          </p>
        ))}
      </nav>
      <ModeToggle />
    </div>
  );
}
