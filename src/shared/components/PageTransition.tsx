"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";

import type { ReactNode } from "react";

interface PageTransitionProps {
  children: ReactNode;
}

const pageVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 30,
  },

  visible: {
    opacity: 1,
    y: 0,
  },
};

const childVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
  },

  visible: {
    opacity: 1,
    y: 0,
  },
};

export function PageTransition({
  children
}: PageTransitionProps) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      variants={pageVariants}
      initial={reduced ? false : "hidden"}
      animate="visible"
      transition={{
        duration: reduced ? 0 : 0.5,
        ease: "easeOut",
        staggerChildren: reduced ? 0 : 0.1,
      }}
    >
      <motion.div
        variants={childVariants}
        transition={{
          duration: reduced ? 0 : 0.4,
          ease: "easeOut",
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
