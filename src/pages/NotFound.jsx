import { useLocation } from "react-router-dom";
import { MessagePage } from "@/components/MessagePage";

export const NotFound = () => {
  const { pathname } = useLocation();

  return (
    <MessagePage
      documentTitle="Page not found | Til Stegmüller"
      label="404"
      title="Page not found."
    >
      The page{" "}
      <code className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-sm break-all text-foreground">
        {pathname}
      </code>{" "}
      doesn&apos;t exist. It may have moved, or the link is wrong.
    </MessagePage>
  );
};
