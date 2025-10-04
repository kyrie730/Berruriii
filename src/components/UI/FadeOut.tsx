import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function FadeOut({ children }: { children: React.ReactNode }) {
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest("a");
      if (
        !anchor ||
        anchor.target === "_blank" ||
        anchor.hasAttribute("data-skip-fade")
      )
        return;

      e.preventDefault();

      const href = anchor.getAttribute("href");
      if (href) {
        setIsFadingOut(true);
        setTimeout(() => {
          window.location.href = href;
        }, 500); // match fade duration
      }
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className={isFadingOut ? "pointer-events-none" : ""}
    >
      {children}
    </motion.div>
  );
}
