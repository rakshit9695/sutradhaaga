"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { CTA } from "@/components/ui/CTA";
import { site } from "@/lib/site";

const SilkCanvas = dynamic(() => import("./SilkCanvas"), { ssr: false });

export default function Hero() {
  const reduce = useReducedMotion();
  const [enhance, setEnhance] = useState(false);

  useEffect(() => {
    if (!reduce) setEnhance(true);
  }, [reduce]);

  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden">
      {/* 1 · CSS base — always present, complete on its own */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_-10%,#11203f_0%,#0c0a07_55%,#0c0a07_100%)]" />

      {/* 2 · WebGL enhancement */}
      {enhance && (
        <div className="absolute inset-0 opacity-70 mix-blend-screen">
          <SilkCanvas />
        </div>
      )}

      {/* 3 · veil for text legibility */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_70%_at_50%_50%,transparent_40%,rgba(12,10,7,0.5)_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />

      {/* 4 · content */}
      <div className="relative mx-auto w-full max-w-[88rem] px-5 pt-24 pb-28 sm:px-8">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.1 }}
            className="eyebrow flex items-center gap-3 text-zari"
          >
            <span className="font-deva text-base not-italic tracking-normal text-zari-light">
              {site.nameDeva}
            </span>
            <span className="h-px w-8 bg-zari/60" />
            The Atelier of Banaras
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease, delay: 0.22 }}
            className="mt-7 font-display text-[clamp(2.6rem,7vw,5.6rem)] font-light leading-[1.02] tracking-[-0.02em] text-cream"
          >
            Woven from heritage.
            <br />
            <span className="text-zari italic">Designed for tomorrow.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 0.4 }}
            className="mt-8 max-w-xl font-serif text-lg leading-relaxed text-cream-muted"
          >
            A small house of handwoven Banarasi silk. Every piece is one of
            one — and is acquired not by checkout, but by a quiet, private
            viewing.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 0.55 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <CTA href="/collection" variant="solid">
              Enter the Collection
            </CTA>
            <CTA href="/craft" variant="outline" withArrow={false}>
              Discover the craft
            </CTA>
          </motion.div>
        </div>
      </div>

      {/* scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.1 }}
        className="pointer-events-none absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex"
      >
        <span className="eyebrow text-cream-faint">Scroll</span>
        <span className="block h-10 w-px bg-gradient-to-b from-zari/70 to-transparent" />
      </motion.div>
    </section>
  );
}
