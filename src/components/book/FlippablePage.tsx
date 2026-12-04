"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

export default function FlippablePage({
  flipped,
  z,
  front,
  back,
  onSettled
}: {
  flipped: boolean;
  z: number;
  front: ReactNode;
  back: ReactNode;
  onSettled?: () => void;
}) {
  return (
    <motion.div
      className="sheet"
      style={{ zIndex: z }}
      initial={false}
      animate={{ rotateY: flipped ? -180 : 0 }}
      transition={{ type: "spring", stiffness: 70, damping: 17, mass: 0.85 }}
      onAnimationComplete={onSettled}
    >
      <div className="face front">
        {front}
        <div className="edge" />
      </div>
      <div className="face back">{back}</div>
      <motion.div
        className="shade"
        initial={false}
        animate={{ opacity: [0, 0.5, 0] }}
        transition={{ duration: 0.75, ease: "easeInOut" }}
      />
    </motion.div>
  );
}
