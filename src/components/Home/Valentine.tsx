"use client";

import { motion } from "framer-motion";
import valentine from "../../assets/illustrations/il_valentine.png"; // Adjust path accordingly

export default function Valentine() {
  return (
    <motion.img
      src={valentine.src}
      className="w-full h-full"
      alt="Jumping Image"
      animate={{
        y: [0, -20, 0], // Move up and down
      }}
      transition={{
        duration: 1, // One second per bounce
        repeat: Infinity, // Infinite bouncing
        ease: "easeInOut",
        repeatDelay: 1,
      }}
    />
  );
}
