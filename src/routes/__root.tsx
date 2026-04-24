import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/ScrollProgress";
import { CursorGlow } from "@/components/CursorGlow";
import { SplashScreen } from "@/components/SplashScreen";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <p className="eyebrow text-gold mb-6">— 404</p>
        <h1 className="font-display text-7xl text-foreground">Lost in the floorplan</h1>
        <p className="mt-6 text-foreground/70">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-10">
          <Link to="/" className="eyebrow border border-foreground/30 px-6 py-3 hover:border-gold hover:text-gold transition-colors">
            Return home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "I Design — Interior Design Studio" },
      { name: "description", content: "An interior design studio crafting calm, considered residential and hospitality spaces across Europe." },
      { name: "author", content: "I Design Studio" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:title", content: "I Design — Interior Design Studio" },
      { name: "twitter:title", content: "I Design — Interior Design Studio" },
      { property: "og:description", content: "An interior design studio crafting calm, considered residential and hospitality spaces across Europe." },
      { name: "twitter:description", content: "An interior design studio crafting calm, considered residential and hospitality spaces across Europe." },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <>
      <SplashScreen />
      <ScrollProgress />
      <CursorGlow />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
