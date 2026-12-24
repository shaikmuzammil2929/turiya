import React, { useEffect, useRef, useState } from "react";

interface RevealOnScrollProps {
  children: React.ReactNode;
  delayMs?: number;
  variant?: "up" | "scale" | "left" | "right";
  className?: string;
}

export function RevealOnScroll({
  children,
  delayMs = 0,
  variant = "up",
  className = "",
}: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hiddenTransform =
    variant === "scale"
      ? "translate3d(0, 32px, 0) scale(0.92)"
      : variant === "left"
      ? "translate3d(-36px, 0, 0)"
      : variant === "right"
      ? "translate3d(36px, 0, 0)"
      : "translate3d(0, 42px, 0)";

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delayMs}ms`,
        transform: visible ? "translate3d(0, 0, 0) scale(1)" : hiddenTransform,
        opacity: visible ? 1 : 0,
        transitionProperty: "transform, opacity",
        transitionDuration: "750ms",
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
        willChange: "transform, opacity",
      }}
      className={className}
    >
      {children}
    </div>
  );
}
