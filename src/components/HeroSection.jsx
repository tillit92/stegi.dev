import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { CursorGlow, HeroVisual, HeroVisualMobile } from "./HeroVisual";

const ease = [0.16, 1, 0.3, 1];

export const HeroSection = () => {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
  };
  const item = {
    hidden: reduce ? { opacity: 1 } : { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
  };

  return (
    <section
      id="hero"
      className="relative isolate flex min-h-[100dvh] items-center overflow-hidden"
    >
      <CursorGlow />
      <HeroVisual />

      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-10 px-5 pt-28 pb-16 text-center md:px-8 lg:items-start lg:gap-12 lg:pt-16 lg:text-left">
        <HeroVisualMobile />

        <motion.div
          className="flex flex-col items-center gap-6 md:max-w-[40rem] lg:max-w-[36rem] lg:items-start"
          variants={container}
          initial="hidden"
          animate="visible"
        >
          <motion.h1
            variants={item}
            className="text-[2.75rem] leading-[1.02] font-semibold tracking-[-0.035em] sm:text-6xl lg:text-[4.25rem]"
          >
            I&apos;m Til.{" "}
            <span className="text-muted-foreground">
              I build full-stack web apps.
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="max-w-[52ch] text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            I&apos;m a passionate IT apprentice at Coop, one of Switzerland&apos;s
            biggest companies, and I turn ideas into web and mobile
            apps. I mostly work with Angular, TypeScript and Java, and I&apos;m
            always up for learning something new.
          </motion.p>

          <motion.div variants={item} className="flex flex-wrap justify-center gap-3 pt-2 lg:justify-start">
            <a
              href="#projects"
              className="focus-ring group inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-medium text-background transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.97]"
            >
              View Projects
              <ArrowRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href="#contact"
              className="focus-ring inline-flex h-11 items-center rounded-full border border-border bg-card px-6 text-sm font-medium transition-[transform,border-color] duration-150 hover:border-foreground/30 active:scale-[0.97]"
            >
              Contact
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
