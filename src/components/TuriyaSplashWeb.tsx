"use client";

import { useEffect, useState } from "react";

export function TuriyaSplashWeb({ onFinish }: { onFinish: () => void }) {
  const [activeDot, setActiveDot] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setActiveDot(1), 800);
    const t2 = setTimeout(() => setActiveDot(2), 1600);
    const t3 = setTimeout(() => setLeaving(true), 2200);
    const t4 = setTimeout(() => onFinish(), 2550);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [onFinish]);

  return (
    <div
      className={`fixed inset-0 z-[999] flex items-center justify-center bg-[#120b05] transition-opacity duration-300 ${
        leaving ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="relative h-dvh max-h-dvh aspect-9/16 max-w-full overflow-hidden bg-[#120b05]">
        <img
          src="/turiya-splash-9x16.png"
          alt="Turiya - Crafted for Generations"
          className="h-full w-full object-cover select-none"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-[4.6%] flex items-center justify-center gap-2.5">
          {[0, 1, 2].map((idx) => (
            <span
              key={idx}
              className={`h-2.5 w-2.5 rounded-full transition-transform duration-300 ${
                idx === activeDot
                  ? "scale-110 bg-[#e6b34c]"
                  : "bg-[#7e7873]/75"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
