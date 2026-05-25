"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { easePremium, fadeUp, slideLeft, slideRight, viewport } from "@/lib/motion";

type RevealDirection = "up" | "left" | "right" | "none";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: RevealDirection;
  amount?: number;
};

const directionVariants = {
  up: fadeUp,
  left: slideLeft,
  right: slideRight,
  none: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.7, ease: easePremium },
    },
  },
};

export function Reveal({
  children,
  className,
  delay = 0,
  direction = "up",
  amount = 0.2,
}: RevealProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ ...viewport, amount }}
      variants={{
        hidden: directionVariants[direction].hidden,
        visible: {
          ...directionVariants[direction].visible,
          transition: {
            ...(typeof directionVariants[direction].visible.transition === "object"
              ? directionVariants[direction].visible.transition
              : {}),
            delay,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}
