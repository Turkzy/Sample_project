import React, { useEffect, useRef } from "react";

const PremiumCursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const positionRef = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
  const ringPositionRef = useRef({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
  const rafRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (event) => {
      positionRef.current = { x: event.clientX, y: event.clientY };

      if (!ringPositionRef.current.x && !ringPositionRef.current.y) {
        ringPositionRef.current = { x: event.clientX, y: event.clientY };
      }
    };

    const handleMouseEnter = () => {
      if (dotRef.current) dotRef.current.style.opacity = "1";
      if (ringRef.current) ringRef.current.style.opacity = "1";
    };

    const handleMouseLeave = () => {
      if (dotRef.current) dotRef.current.style.opacity = "0.85";
      if (ringRef.current) ringRef.current.style.opacity = "0.65";
    };

    const animate = () => {
      const dot = dotRef.current;
      const ring = ringRef.current;

      if (dot) {
        dot.style.transform = `translate3d(${positionRef.current.x - 4}px, ${positionRef.current.y - 4}px, 0)`;
      }

      ringPositionRef.current = {
        x: ringPositionRef.current.x + (positionRef.current.x - ringPositionRef.current.x) * 0.16,
        y: ringPositionRef.current.y + (positionRef.current.y - ringPositionRef.current.y) * 0.16,
      };

      if (ring) {
        ring.style.transform = `translate3d(${ringPositionRef.current.x - 18}px, ${ringPositionRef.current.y - 18}px, 0)`;
      }

      rafRef.current = window.requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseenter", handleMouseEnter);
    window.addEventListener("mouseleave", handleMouseLeave);
    rafRef.current = window.requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseenter", handleMouseEnter);
      window.removeEventListener("mouseleave", handleMouseLeave);
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] hidden md:block" aria-hidden="true">
      <div
        ref={ringRef}
        className="absolute h-11 w-11 rounded-full border border-cyan-300/85 bg-cyan-300/5 shadow-[0_0_30px_rgba(34,211,238,0.35)] transition-[opacity,transform] duration-75 ease-out"
        style={{ opacity: 0.65, transform: `translate3d(${window.innerWidth / 2 - 22}px, ${window.innerHeight / 2 - 22}px, 0)` }}
      />
      <div
        ref={dotRef}
        className="absolute h-3.5 w-3.5 rounded-full bg-cyan-200 shadow-[0_0_22px_rgba(103,232,249,0.95)] transition-opacity duration-150 ease-out"
        style={{ opacity: 0.85, transform: `translate3d(${window.innerWidth / 2 - 7}px, ${window.innerHeight / 2 - 7}px, 0)` }}
      />
    </div>
  );
};

export default PremiumCursor;