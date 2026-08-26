"use client";

import { motion, type Variants } from "motion/react";

const variants: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
  },

  visible: {
    opacity: 1,
    y: 0,
  },
};

interface FadeInImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

export function FadeInImage({
  src,
  alt,
  width,
  height,
}: FadeInImageProps) {
  return (
    <motion.img
      src={src}
      alt={alt}
      width={width}
      height={height}
      variants={variants}
      initial="hidden"
      animate="visible"
      transition={{
        duration: 0.5,
        ease: "easeOut",
      }}
    />
  );
}
