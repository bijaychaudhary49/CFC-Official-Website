import React, { useEffect, useState } from "react";
import { GoArrowUp } from "react-icons/go";

function BackToTop() {
  const [scrollPercent, setScrollPercent] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

      if (docHeight <= 0) return;

      const percent = Math.min((scrollTop / docHeight) * 100, 100);
      setScrollPercent(percent);
      setVisible(scrollTop > 50);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div
      onClick={scrollToTop}
      className={`fixed bottom-6 right-5 z-50  cursor-pointer 
        ${
          visible
            ? "opacity-100 scale-100"
            : "opacity-0 scale-90 pointer-events-none"
        }
      `}
    >
      <div
        className="relative w-16 h-16 hover:-translate-y-4 rounded-full transition-all duration-300 box-border overflow-hidden
        bg-white/20 backdrop-blur-sm
        border-2 border-white/10
        shadow-lg shadow-black/20
        flex items-center justify-center
      "
      >
        {/* Water Fill */}
        <div
          className="absolute bottom-0 left-0 w-full bg-linear-to-br from-primary to-purple-500"
          style={{ height: `${scrollPercent}%` }}
        />

        {/* Glass highlight */}
        <div className="absolute inset-0 rounded-full bg-linear-to-br from-primary/30 to-transparent pointer-events-none" />

        {/* Arrow */}
        <GoArrowUp className="relative z-10 text-3xl text-stone-100" />
      </div>
    </div>
  );
}

export default BackToTop;
