import { motion, useReducedMotion } from "framer-motion";

// Fades content in once when it scrolls into view. Static under reduced motion.
export const Reveal = ({ children, delay = 0, className, as = "div" }) => {
  const reduce = useReducedMotion();
  const Component = motion[as];

  return (
    <Component
      className={className}
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </Component>
  );
};

// Title and lead share one heading, the lead in muted ink (same pattern as the hero)
export const SectionHeading = ({ title, description }) => (
  <Reveal className="mb-14 md:mb-20">
    <h2 className="max-w-4xl text-4xl leading-[1.05] font-semibold tracking-[-0.035em] md:text-6xl">
      {title}.{" "}
      {description && (
        <span className="text-muted-foreground">{description}</span>
      )}
    </h2>
  </Reveal>
);
