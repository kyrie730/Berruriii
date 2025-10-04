import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

interface FadeInSectionProps {
  children: ReactNode;
  duration?: number;
  delay?: number;
}

const fadeInVariants: Variants = {
  hidden: { opacity: 0 },
  visible: (custom: { delay: number }) => ({
    opacity: 1,
    transition: {
      duration: custom.delay ?? 0.5,
    },
  }),
};

export default function FadeIn({
  children,
  duration = 1,
  delay = 0,
}: FadeInSectionProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration, delay }}
    >
      {children}
    </motion.div>
  );
}
