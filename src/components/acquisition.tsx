"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { guides, type Guide } from "@/lib/site";

const channels = {
  instagram_bio: "Instagram (bio)",
  instagram_stories: "Instagram (Stories)",
  instagram: "Instagram",
  chatgpt: "ChatGPT",
  google: "Google",
  unknown: "",
};

function entryChannel(): keyof typeof channels {
  const params = new URLSearchParams(window.location.search);
  const source = params.get("utm_source")?.toLowerCase();
  const content = params.get("utm_content")?.toLowerCase();
  if (source === "instagram") {
    if (content === "bio") return "instagram_bio";
    if (content === "stories") return "instagram_stories";
    return "instagram";
  }
  if (source === "chatgpt.com" || source === "chatgpt") return "chatgpt";
  if (source === "google") return "google";
  if (source || !document.referrer) return "unknown";

  const host = new URL(document.referrer).hostname;
  if (host === "instagram.com" || host.endsWith(".instagram.com")) return "instagram";
  if (host === "chatgpt.com") return "chatgpt";
  if (["google.com", "www.google.com", "google.com.br", "www.google.com.br"].includes(host)) return "google";
  return "unknown";
}

// A origem dura só nesta aba durante a navegação pelo Next. Nada é gravado no navegador.
const source = typeof window === "undefined" ? "unknown" : entryChannel();
const subscribe = () => () => {};
export function useOriginLabel() {
  return useSyncExternalStore(
    subscribe,
    () => channels[source],
    () => "",
  );
}

type SiteEvent = "landing_view" | "guide_view" | "brief_copy" | "booking_start" | "whatsapp_click";
type Placement = Guide["id"] | "home" | "agenda" | "resumo";

// Apenas campos fechados. Não registrar endereços, mensagens, parâmetros livres ou dados do formulário.
export function track(event: SiteEvent, placement: Placement) {
  const browser = window as Window & { dataLayer?: object[] };
  (browser.dataLayer ??= []).push({ event, placement, source });
}

export function VisitTracker() {
  const pathname = usePathname();
  const previous = useRef("");
  useEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    const guide = guides.find((item) => item.path === pathname);
    if (guide) track("guide_view", guide.id);
    if (pathname === "/") track("landing_view", "home");
  }, [pathname]);
  return null;
}
