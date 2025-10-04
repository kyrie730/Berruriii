"use client";

import { motion } from "framer-motion";
import cooking from "../../assets/illustrations/il_cooking_cat.png";

export default function Cooking() {
  return (
    <motion.img
      src={cooking.src}
      className="w-full h-full"
      alt="Jumping Image"
      animate={{
        y: [0, -20, 0], // Move up and down
      }}
      transition={{
        duration: 1, // One second per bounce
        repeat: Infinity, // Infinite bouncing
        ease: "easeInOut",
        repeatDelay: 2,
      }}
    />
  );
}
