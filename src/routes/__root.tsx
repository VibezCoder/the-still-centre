import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Link, createRootRouteWithContext, useRouter, HeadContent, Scripts, type ErrorComponentProps } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import appCss from "../styles.css?url";
import { hotelImages } from "@/lib/site-data";
import { SiteChrome } from "@/components/site/SiteChrome";

function NotFoundComponent() {
  return (
    <main className="not-found">
      <p className="eyebrow">404</p>
      <h1>This page has moved.</h1>
      <Link className="btn btn-primary" to="/">
        Return to Ayra
      </Link>
    </main>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  const router = useRouter();
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <main className="not-found">
      <p className="eyebrow">Something went wrong.</p>
      <h1>The still centre needs a moment.</h1>
      <button
        className="btn btn-primary"
        onClick={() => {
          router.invalidate();
          reset();
        }}
      >
        Try again
      </button>
    </main>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Ayra Boutique Hotel | The city moves. Ayra stays." },
      { name: "description", content: "A calm boutique stay in Seshadripuram, close to Mantri Square, Malleshwaram and Majestic." },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Ayra Boutique Hotel — The city moves. Ayra stays." },
      { property: "og:description", content: "A calm centre in the heart of Bengaluru." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: hotelImages.hero },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN">
      <head>
        <HeadContent />
      </head>
      <body>
        <div id="page">{children}</div>
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const [queryClient] = useState(() => new QueryClient());
  return (
    <QueryClientProvider client={queryClient}>
      <SiteChrome />
    </QueryClientProvider>
  );
}
