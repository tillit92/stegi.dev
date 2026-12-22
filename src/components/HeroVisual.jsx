import { useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

import { DepthPortrait } from "./DepthPortrait";

// Cut-out of src/assets/profile/til-portrait-color.webp (background removed
// offline with MODNet, bottom edge faded). The depth map was generated once
// offline with Depth Anything V2 (white = near).
const HERO_IMAGE = {
  src: "/til-portrait-cutout.webp",
  depth: "/til-portrait-depth.png",
  width: 1122,
  height: 1252,
  alt: "Portrait of Til Stegmüller",
};

// Square headshot of the same photo for phone + tablet (same offline grade).
const AVATAR = { src: "/til-portrait-avatar.webp", size: 720 };

// Desktop: large portrait anchored to the right edge of the hero, behind the copy.
export const HeroVisual = () => {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  // Portrait drifts slower than the page for a bit of depth
  const y = useTransform(scrollY, [0, 800], [0, reduce ? 0 : 120]);

  return (
    <motion.div
      style={{ y }}
      initial={reduce ? false : { opacity: 0, scale: 1.03 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.2, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
      className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden w-[64%] lg:block"
    >
      <DepthPortrait
        src={HERO_IMAGE.src}
        depthSrc={HERO_IMAGE.depth}
        width={HERO_IMAGE.width}
        height={HERO_IMAGE.height}
        alt={HERO_IMAGE.alt}
        className="absolute top-1/2 right-[2%] h-[76%] max-w-none -translate-y-[46%]"
        imgClassName="h-full w-full object-contain object-bottom"
      />
    </motion.div>
  );
};

const GLOW_SIZE = 620;
// Resting spot behind the portrait, as a share of the hero size
const GLOW_REST = { x: 0.68, y: 0.36 };

// Blue light that trails the cursor across the hero. Rests behind the portrait
// when the pointer leaves, on touch devices, and under reduced motion.
export const CursorGlow = () => {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  // Spring gives the light a soft lag instead of sticking to the pointer
  const springX = useSpring(x, { stiffness: 70, damping: 18, mass: 0.6 });
  const springY = useSpring(y, { stiffness: 70, damping: 18, mass: 0.6 });

  useEffect(() => {
    const section = ref.current?.parentElement;
    if (!section || reduce || !window.matchMedia("(pointer: fine)").matches) {
      return;
    }

    // x/y are offsets from the resting spot set in CSS
    const follow = (event) => {
      const rect = section.getBoundingClientRect();
      x.set(event.clientX - rect.left - rect.width * GLOW_REST.x);
      y.set(event.clientY - rect.top - rect.height * GLOW_REST.y);
    };
    const rest = () => {
      x.set(0);
      y.set(0);
    };

    section.addEventListener("pointermove", follow);
    section.addEventListener("pointerleave", rest);
    return () => {
      section.removeEventListener("pointermove", follow);
      section.removeEventListener("pointerleave", rest);
    };
  }, [reduce, x, y]);

  return (
    <motion.div
      ref={ref}
      aria-hidden="true"
      style={{
        x: springX,
        y: springY,
        left: `${GLOW_REST.x * 100}%`,
        top: `${GLOW_REST.y * 100}%`,
        width: GLOW_SIZE,
        height: GLOW_SIZE,
        marginLeft: -GLOW_SIZE / 2,
        marginTop: -GLOW_SIZE / 2,
      }}
      className="pointer-events-none absolute -z-20 hidden bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--primary)_38%,transparent),transparent)] opacity-60 lg:block dark:opacity-100"
    />
  );
};

// Phone + tablet: round headshot (graded photo on a baked dark studio
// backdrop, not a floating cut-out) centred above the copy.
export const HeroVisualMobile = () => {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto size-44 rounded-full ring-[3px] ring-foreground/15 ring-offset-4 ring-offset-background sm:size-52 md:size-60 lg:hidden"
    >
      <img
        src={AVATAR.src}
        width={AVATAR.size}
        height={AVATAR.size}
        alt={HERO_IMAGE.alt}
        // React 18 only passes the lowercase attribute through to the DOM
        // eslint-disable-next-line react/no-unknown-property
        fetchpriority="high"
        className="size-full rounded-full object-cover"
      />
    </motion.div>
  );
};
