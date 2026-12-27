import type { Metadata } from "next";
import { platformBrand } from "@destraflow/brand";

export const instagram = "https://www.instagram.com/destraflow/";
export const whatsapp = "5511968260206";
export const headline = "Do WhatsApp à fila de cotações.";
export const homeDescription =
  "CRM com IA para agências de viagens que vendem Orlando. Organize pedidos do WhatsApp, priorize cotações e acompanhe propostas com sua equipe.";

export const guides = [
  {
    id: "guia",
    path: "/guias/briefing-cotacao-viagem",
    title: "Como montar um briefing de cotação de viagem pelo WhatsApp",
    description:
      "Veja o que perguntar ao viajante, confira um exemplo de Orlando e copie o modelo de briefing de cotação para usar na sua agência de viagens.",
    label: "Modelo de briefing de cotação",
    subtitle: "Perguntas para o WhatsApp e modelo para copiar.",
  },
  {
    id: "orlando",
    path: "/guias/cotacao-orlando",
    title: "Como transformar uma conversa sobre Orlando em um pedido de cotação",
    description:
      "Acompanhe um exemplo de viagem em família para Orlando. Veja o que a IA confirma no WhatsApp e como o consultor confere a cotação antes de enviar.",
    label: "Da conversa à cotação de Orlando",
    subtitle: "Um exemplo de atendimento para agências de viagens.",
  },
  {
    id: "retorno",
    path: "/guias/follow-up-proposta-viagem",
    title: "Como fazer o follow-up de uma proposta de viagem no WhatsApp",
    description:
      "Aprenda a organizar retornos depois da cotação e adaptar o contato quando o viajante responde, pede tempo ou ainda não decidiu. Veja exemplos de mensagens.",
    label: "Como acompanhar propostas de viagem",
    subtitle: "Três situações de venda e exemplos de mensagens.",
  },
] as const;

export type Guide = (typeof guides)[number];

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const guide = guides.find((item) => item.path === path);
  const image = guide ? "/api/og?pagina=" + guide.id : path === "/" ? "/api/og" : "/api/og?pagina=empresa";
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      locale: "pt_BR",
      type: guide ? "article" : "website",
      siteName: platformBrand.name,
      images: [{ url: image, width: 1200, height: 630, alt: guide?.label ?? platformBrand.name }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export function guideMetadata(guide: Guide) {
  return pageMetadata(guide.path, guide.title + " | " + platformBrand.shortName, guide.description);
}
