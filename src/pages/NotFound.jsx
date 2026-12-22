import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export const NotFound = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const originalTitle = document.title;
    document.title = "404 - Page Not Found | Til Stegmüller";
    return () => {
      document.title = originalTitle;
    };
  }, []);

  return (
    <main className="mx-auto flex min-h-[100dvh] max-w-6xl flex-col justify-center gap-6 px-5 md:px-8">
      <p className="text-sm font-medium text-primary">404</p>
      <h1 className="text-5xl font-semibold tracking-[-0.035em] md:text-7xl">
        Page not found.
      </h1>
      <p className="max-w-[48ch] leading-relaxed text-muted-foreground">
        The page{" "}
        <code className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-sm break-all text-foreground">
          {pathname}
        </code>{" "}
        doesn&apos;t exist. It may have moved, or the link is wrong.
      </p>
      <Link
        to="/"
        className="focus-ring inline-flex h-11 items-center gap-2 self-start rounded-full bg-foreground px-6 text-sm font-medium text-background transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.97]"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to Home
      </Link>
    </main>
  );
};
