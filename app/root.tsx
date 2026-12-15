import {
  isRouteErrorResponse,
  Link,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLocation,
} from "react-router";

import "@fontsource/cinzel/latin-500.css";
import "@fontsource/cinzel/latin-700.css";
import "@fontsource-variable/manrope/wght.css";
import "./app.css";

import { getPagePath } from "./config/pages";
import { ICONS } from "./config/seo";
import { getDictionary } from "./i18n/dictionaries";
import { getLocaleFromPathname } from "./i18n/locales";
import { MotionProvider } from "./shared/motion/MotionProvider";
import type { Route } from "./+types/root";

export const links: Route.LinksFunction = () => [
  { rel: "icon", href: ICONS.ico, sizes: "48x48" },
  { rel: "icon", href: ICONS.svg, type: "image/svg+xml" },
  { rel: "icon", href: ICONS.png96, type: "image/png", sizes: "96x96" },
  { rel: "icon", href: ICONS.png192, type: "image/png", sizes: "192x192" },
  { rel: "apple-touch-icon", href: ICONS.appleTouch },
  { rel: "manifest", href: ICONS.manifest },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  const locale = getLocaleFromPathname(pathname);

  return (
    <html lang={locale}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#050505" />
        <Meta />
        <Links />
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <MotionProvider>
      <Outlet />
    </MotionProvider>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const { pathname } = useLocation();
  const locale = getLocaleFromPathname(pathname);
  const texts = getDictionary(locale).common.errorPage;
  const isNotFound = isRouteErrorResponse(error) && error.status === 404;
  const stack = import.meta.env.DEV && error instanceof Error ? error.stack : undefined;

  return (
    <main className="mx-auto flex min-h-svh max-w-3xl flex-col justify-center gap-6 px-6">
      <p className="font-display text-6xl text-gold-400">{isNotFound ? "404" : texts.code}</p>
      <h1 className="text-2xl">{isNotFound ? texts.notFound : texts.generic}</h1>
      <Link to={getPagePath("home", locale)} className="text-gold-300 underline underline-offset-4">
        {texts.back}
      </Link>
      {stack && (
        <pre className="overflow-x-auto bg-ink-900 p-4 text-xs">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
