import { useEffect } from "react";
import { useNavigate } from "react-router";
import { getPagePath } from "~/config/pages";
import { toAbsoluteUrl } from "~/config/site";
import { DEFAULT_LOCALE } from "~/i18n/locales";

const TARGET_PATH = getPagePath("home", DEFAULT_LOCALE);

/**
 * « / » redirige vers la page d'accueil française.
 * En production, Nginx effectue une redirection 301 avant même d'atteindre
 * ce fichier ; cette page reste un filet de sécurité (meta refresh + JS).
 */
export function meta() {
  return [
    { title: "HIRA COMPANY" },
    { name: "robots", content: "noindex" },
    { httpEquiv: "refresh", content: `0;url=${TARGET_PATH}` },
    { tagName: "link", rel: "canonical", href: toAbsoluteUrl(TARGET_PATH) },
  ];
}

export default function RootRedirect() {
  const navigate = useNavigate();

  useEffect(() => {
    navigate(TARGET_PATH, { replace: true });
  }, [navigate]);

  return (
    <p className="p-6">
      <a href={TARGET_PATH}>HIRA COMPANY</a>
    </p>
  );
}
