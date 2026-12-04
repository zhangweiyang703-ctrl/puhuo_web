"use client";

import { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";

const DeskScene = dynamic(() => import("./experience/DeskScene"), { ssr: false });
const BookViewer = dynamic(() => import("./book/BookViewer"), { ssr: false });

type Phase = "desk" | "book";

export default function BrochureApp() {
  const [phase, setPhase] = useState<Phase>("desk");
  const [veil, setVeil] = useState(false);

  const desk = useMemo(() => <DeskScene onOpened={() => setPhase("book")} />, []);

  function transition(next: Phase) {
    setVeil(true);
    setTimeout(() => {
      setPhase(next);
      setTimeout(() => setVeil(false), 120);
    }, 420);
  }

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <main className="fixed inset-0 overflow-hidden bg-night">
      <AnimatePresence mode="wait">
        {phase === "desk" ? (
          <motion.div
            key="desk"
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            {desk}
          </motion.div>
        ) : (
          <motion.div
            key="book"
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <BookViewer onClosed={() => transition("desk")} />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {veil && (
          <motion.div
            className="pointer-events-none absolute inset-0 z-50 bg-night"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          />
        )}
      </AnimatePresence>
    </main>
  );
}
