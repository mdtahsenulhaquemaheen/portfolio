"use client";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  const reduce = useReducedMotion();
  const item = (i: number) => reduce ? {} : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: 0.12 * i, ease: [0.22, 1, 0.36, 1] as const } };
  return (
    <section id="top" className="mx-auto grid min-h-[100svh] max-w-6xl items-center gap-12 px-6 pb-16 pt-28 md:grid-cols-12">
      <div className="md:col-span-7">
        <motion.p {...item(0)} className="mb-6 text-sm text-mute">MD Tahsenul Haque Maheen</motion.p>
        <motion.h1 {...item(1)} className="font-display text-5xl leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
          I read machine-written answers closely, and judge them fairly.
        </motion.h1>
        <motion.p {...item(2)} className="mt-8 max-w-xl text-lg leading-relaxed text-mute">
          Computer Science and Engineering undergraduate in Bangladesh. I compare AI responses against clear criteria for relevance, accuracy, clarity and consistency, and I&apos;m looking for entry-level remote work in AI training and evaluation.
        </motion.p>
        <motion.div {...item(3)} className="mt-10 flex flex-wrap gap-4">
          <a href="#focus" className="rounded-full bg-ink px-7 py-3 text-paper transition hover:bg-brass">Explore My Work</a>
          <a href="#contact" className="rounded-full border border-ink px-7 py-3 transition hover:border-brass hover:text-brass">Get In Touch</a>
        </motion.div>
      </div>
      <motion.div {...item(2)} className="relative md:col-span-5 md:translate-y-6">
        <div className="absolute -bottom-4 -left-4 h-full w-full border border-brass" aria-hidden />
        <div className="relative aspect-[3/4] overflow-hidden bg-ink">
          <Image src="/maheen.jpg" alt="Portrait of MD Tahsenul Haque Maheen in a navy suit and glasses" fill priority sizes="(min-width:768px) 40vw, 90vw" className="object-cover object-top transition-transform duration-700 hover:scale-[1.03]" />
        </div>
      </motion.div>
      <a href="#about" aria-label="Scroll to About" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-mute md:block"><ArrowDown className="animate-bounce" size={20} /></a>
    </section>
  );
}
