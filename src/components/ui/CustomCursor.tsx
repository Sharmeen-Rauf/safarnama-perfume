"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useCursorStore } from "@/store/useCursorStore";

export default function CustomCursor() {
  const { cursorMode, cursorText } = useCursorStore();
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    // Detect touch capability
    if (window.matchMedia("(pointer: coarse)").matches) {
      setIsTouchDevice(true);
      return;
    }

    const onMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
    };
  }, [isVisible]);

  if (isTouchDevice || !isVisible) return null;

  const isExpanded = cursorMode !== "default";

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-[9999] flex items-center justify-center rounded-full mix-blend-difference"
      animate={{
        x: mousePosition.x - (isExpanded ? 36 : 8),
        y: mousePosition.y - (isExpanded ? 36 : 8),
        width: isExpanded ? 72 : 16,
        height: isExpanded ? 72 : 16,
        backgroundColor:
          cursorMode === "view" || cursorMode === "explore"
            ? "rgba(212, 175, 55, 0.9)"
            : "rgba(244, 241, 234, 0.9)",
      }}
      transition={{
        type: "spring",
        stiffness: 400,
        damping: 28,
        mass: 0.2,
      }}
    >
      {cursorText && (
        <span className="text-[10px] font-semibold tracking-widest text-[#070709] uppercase">
          {cursorText}
        </span>
      )}
    </motion.div>
  );
}
