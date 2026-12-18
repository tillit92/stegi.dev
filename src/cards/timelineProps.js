// Shared props so both timelines render the card itself without the library's box
export const timelineElementProps = {
  contentStyle: { background: "transparent", boxShadow: "none", padding: 0 },
  contentArrowStyle: { borderRight: "7px solid var(--border)" },
  iconStyle: { background: "var(--card)" },
};

export const tiltProps = {
  tiltMaxAngleX: 4,
  tiltMaxAngleY: 4,
  transitionSpeed: 1200,
  className: "rounded-3xl",
};

export const cardClass =
  "rounded-3xl border border-border bg-card p-6 transition-colors duration-200 hover:border-foreground/20 md:p-7";
