import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";

// Shared layout for the short standalone pages: 404 and the form's thank-you
export const MessagePage = ({ documentTitle, label, title, children }) => {
  useEffect(() => {
    document.title = documentTitle;
  }, [documentTitle]);

  return (
    <main className="mx-auto flex min-h-[100dvh] max-w-6xl flex-col justify-center gap-6 px-5 md:px-8">
      <p className="text-sm font-medium text-primary">{label}</p>
      <h1 className="text-5xl font-semibold tracking-[-0.035em] md:text-7xl">
        {title}
      </h1>
      <p className="max-w-[48ch] leading-relaxed text-muted-foreground">
        {children}
      </p>
      {/* Full page load on purpose: brings back the home page's own title and meta tags */}
      <a
        href="/"
        className="focus-ring inline-flex h-11 items-center gap-2 self-start rounded-full bg-foreground px-6 text-sm font-medium text-background transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.97]"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to Home
      </a>
    </main>
  );
};
