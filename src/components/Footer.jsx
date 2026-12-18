import { ArrowUp } from "lucide-react";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="overflow-hidden">
      <p
        aria-hidden="true"
        className="mx-auto max-w-6xl px-5 text-[18vw] leading-[0.8] font-semibold tracking-[-0.06em] text-foreground/[0.06] select-none md:px-8 md:text-[11rem]"
        translate="no"
      >
        Stegmüller
      </p>
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between md:px-8">
        <p>© {currentYear} Til Stegmüller</p>

        <a
          href="#hero"
          className="focus-ring inline-flex items-center gap-2 self-start rounded-full border border-border px-4 py-2 transition-colors hover:text-foreground sm:self-auto"
        >
          Back to top
          <ArrowUp className="size-4" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
};
