"use client";

import { ArrowUpRight, MessageCircle } from "lucide-react";
import { track, useOriginLabel } from "@/components/acquisition";
import { type Guide, whatsapp } from "@/lib/site";

const context = {
  guia: "Li o guia de briefing de cotação.",
  orlando: "Vi o exemplo de cotação para Orlando.",
  retorno: "Li o guia de acompanhamento de propostas.",
};

export function DemoLink({ guide }: { guide?: Guide["id"] }) {
  const origin = useOriginLabel();
  const text = [
    "Olá, Destraflow! Quero ver uma demonstração do CRM para minha agência.",
    guide && context[guide],
    origin && "Vim pelo " + origin + ".",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <a
      href={"https://wa.me/" + whatsapp + "?text=" + encodeURIComponent(text)}
      onClick={() => track("whatsapp_click", guide ?? "home")}
      target="_blank"
      rel="noopener noreferrer"
      className="site-button site-button-primary min-h-12 max-sm:w-full"
    >
      <MessageCircle className="size-5" aria-hidden="true" /> Pedir demo no WhatsApp
      <ArrowUpRight className="size-4" aria-hidden="true" />
    </a>
  );
}
