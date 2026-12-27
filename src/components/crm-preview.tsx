"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { QuoteDemo } from "@/components/quote-demo";
import { guides } from "@/lib/site";
import { ClipboardList, Columns3, MessageCircle, ArrowRight, Maximize2, X } from "lucide-react";

const screens = [
  {
    id: "atendimento",
    label: "Atendimento",
    brief: [
      ["Viajante", "Vamos a Orlando em família."],
      ["Equipe", "Quais são as datas da viagem?"],
      ["Viajante", "De 10 a 20 de dezembro. Dois adultos e uma criança de 7 anos."],
    ],
    frame: [294, 414, 546, 239],
    icon: MessageCircle,
    title: "Qualifique o pedido na própria conversa.",
    description:
      "A IA usa o playbook da agência para responder dúvidas e coletar o que falta. Seu time acompanha as mensagens e a ficha do viajante no mesmo lugar.",
    details: ["Histórico da conversa e ficha do viajante", "Transcrição de áudios e leitura de imagens recebidas"],
    alt: "No WhatsApp, a família informa que viaja com uma criança de 7 anos e quer hotel com cozinha e ingressos para Orlando.",
  },
  {
    id: "cotacoes",
    label: "Cotações",
    frame: [184, 216, 880, 310],
    icon: ClipboardList,
    title: "Comece a cotação com o pedido em mãos.",
    description:
      "A IA reúne datas, viajantes, produtos e itens que o cliente dispensou. Seu consultor recebe o briefing na fila por prioridade, monta a proposta e registra o envio.",
    details: ["Fila de briefings com prioridade", "Histórico de cotações enviadas e canceladas"],
    alt: "Na fila de cotações, o pedido inclui hotel e ingressos e avisa que a família já reservou o carro.",
  },
  {
    id: "funil",
    label: "Funil",
    brief: [
      ["Mariana Costa", "Preparar cotação"],
      ["Rafael Almeida", "Avançar negociação"],
      ["Beatriz Lima", "Iniciar atendimento"],
      ["Lucas Ferreira", "Acompanhar proposta"],
    ],
    frame: [186, 201, 874, 320],
    icon: Columns3,
    title: "Veja qual oportunidade precisa de atenção.",
    description:
      "Acompanhe o estágio, a última atividade e o próximo passo sugerido. Configure cadências de follow-up por etapa para retomar conversas conforme as regras do canal.",
    details: ["Funil em quadro ou lista, com filtros", "Follow-up configurável por etapa"],
    alt: "Funil do CRM em lista, com filtros, prioridade e próximos passos sugeridos para cada negociação.",
  },
];

export function CrmPreview() {
  const id = useId();
  const zoom = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState(1);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const navigation: Partial<Record<string, number>> = {
      ArrowLeft: (index + screens.length - 1) % screens.length,
      ArrowRight: (index + 1) % screens.length,
      Home: 0,
      End: screens.length - 1,
    };
    const nextIndex = navigation[event.key];

    if (nextIndex === undefined) return;

    event.preventDefault();
    setSelected(nextIndex);
    tabs.current[nextIndex]?.focus();
  }

  return (
    <section
      id="solucao"
      className="border-t border-border bg-surface-raised py-12 text-foreground sm:py-16"
      aria-labelledby={`${id}-title`}
    >
      <div className="site-container">
        <div className="grid items-end gap-6 lg:grid-cols-[1fr_auto]">
          <div id="problema" className="max-w-3xl scroll-mt-24">
            <p className="landing-eyebrow text-gold">O CRM por dentro</p>
            <h2 id={`${id}-title`} className="landing-heading mt-3">
              O pedido na tela da sua equipe.
            </h2>
            <p className="mt-4 hidden max-w-xl text-base leading-relaxed text-muted sm:block sm:text-lg">
              Veja como o consultor recebe o pedido e acompanha cada proposta.
            </p>
          </div>
          <div
            role="tablist"
            aria-labelledby={`${id}-title`}
            className="grid w-full max-w-md grid-cols-[1.3fr_1fr_0.75fr] sm:grid-cols-3 gap-1 rounded-card border border-border bg-background p-1.5 lg:w-[26rem]"
          >
            {screens.map(({ id: screenId, icon: Icon, label }, index) => (
              <button
                key={screenId}
                ref={(button) => {
                  tabs.current[index] = button;
                }}
                id={`${id}-tab-${screenId}`}
                type="button"
                role="tab"
                aria-selected={selected === index}
                aria-controls={`${id}-panel-${screenId}`}
                tabIndex={selected === index ? 0 : -1}
                onClick={() => setSelected(index)}
                onKeyDown={(event) => handleKeyDown(event, index)}
                className="flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-control px-1 text-xs min-[380px]:text-sm font-semibold text-muted transition-colors hover:bg-primary-subtle aria-selected:bg-primary aria-selected:text-primary-foreground sm:px-3"
              >
                <Icon className="hidden size-4 sm:block" aria-hidden="true" />
                {label}
              </button>
            ))}
          </div>
        </div>

        {screens.map(
          (
            { id: screenId, title, description, details, alt, label, brief, frame: [x, y, width, height] },
            index,
          ) => {
            // Coordenadas dos detalhes na captura de referência de 1080 × 750.
            const src = `/images/crm/${screenId}.webp`;

            const detail = (
              <div className="relative overflow-hidden" style={{ aspectRatio: width / height }}>
                <Image
                  unoptimized
                  src={src}
                  alt={alt}
                  width={1584}
                  height={1100}
                  className="absolute h-auto max-w-none"
                  style={{
                    width: (1080 / width) * 100 + "%",
                    left: (-x / width) * 100 + "%",
                    top: (-y / height) * 100 + "%",
                  }}
                />
              </div>
            );

            return (
              <div
                key={screenId}
                role="tabpanel"
                id={`${id}-panel-${screenId}`}
                aria-labelledby={`${id}-tab-${screenId}`}
                tabIndex={0}
                hidden={selected !== index}
                className="mt-4 rounded-overlay border border-border bg-surface p-3 sm:mt-5 sm:p-6 lg:p-7"
              >
                <div className="grid items-center gap-4 sm:gap-6 lg:grid-cols-[0.72fr_1.28fr] lg:gap-8">
                  <div className="max-sm:contents sm:py-1 lg:py-4 lg:pl-3">
                    <h3 className="max-w-sm text-xl leading-tight font-semibold tracking-tight text-balance sm:text-3xl">
                      {title}
                    </h3>
                    <p className="max-w-md text-base leading-relaxed text-muted max-sm:order-2 sm:mt-3">
                      {description}
                    </p>
                    <ul className="space-y-2.5 text-sm font-medium text-foreground max-sm:order-3 sm:mt-5">
                      {details.map((detail) => (
                        <li key={detail} className="flex gap-2.5">
                          <span
                            className="mt-[0.52em] size-1.5 shrink-0 rounded-full bg-gold"
                            aria-hidden="true"
                          />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <figure className="min-w-0 overflow-hidden rounded-card border border-border bg-surface max-sm:order-1">
                    {screenId === "cotacoes" ? (
                      <QuoteDemo />
                    ) : (
                      <>
                        <dl className="divide-y divide-border px-4 text-sm sm:hidden">
                          {brief?.map(([key, value], line) => (
                            <div key={line} className="flex items-baseline justify-between gap-3 py-3">
                              <dt className="shrink-0 text-muted">{key}</dt>
                              <dd className="text-right font-medium">{value}</dd>
                            </div>
                          ))}
                        </dl>
                        {selected === index && <div className="hidden sm:block">{detail}</div>}
                      </>
                    )}
                    <figcaption className="flex flex-wrap items-center justify-between gap-x-2 border-t border-border bg-background px-4 py-1 text-xs text-muted max-sm:pt-3">
                      <span>Exemplo com dados fictícios</span>
                      <button
                        type="button"
                        aria-haspopup="dialog"
                        onClick={() => zoom.current?.showModal()}
                        className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-sm font-semibold text-gold hover:underline"
                      >
                        <Maximize2 className="size-4" aria-hidden="true" /> Ver trecho da tela
                      </button>
                    </figcaption>
                    {selected === index && (
                      <dialog
                        ref={zoom}
                        aria-label={"Detalhe do CRM — " + label}
                        className="m-auto w-[96vw] max-w-6xl rounded-overlay border border-border bg-surface text-foreground shadow-(--shadow-md) backdrop:bg-foreground/65"
                      >
                        <div className="flex items-center justify-between gap-2 border-b border-border p-3">
                          <span className="text-sm font-semibold">{label} · dados fictícios</span>
                          <button
                            type="button"
                            onClick={() => zoom.current?.close()}
                            aria-label="Fechar detalhe"
                            className="grid size-11 cursor-pointer place-items-center rounded-control border border-border-strong"
                          >
                            <X className="size-5" aria-hidden="true" />
                          </button>
                        </div>
                        <div
                          tabIndex={0}
                          role="region"
                          aria-label="Captura ampliada do CRM"
                          className="overflow-auto focus-visible:-outline-offset-2"
                        >
                          <div style={{ minWidth: width * 1.25 }}>{detail}</div>
                        </div>
                        <p className="border-t border-border p-3 text-xs text-muted">
                          Trecho da tela real. Role para os lados se necessário.
                        </p>
                      </dialog>
                    )}
                  </figure>
                </div>
              </div>
            );
          },
        )}
        <Link
          href={guides[0].path + "#modelo"}
          className="site-link mt-5 inline-flex min-h-11 items-center gap-2 font-semibold"
        >
          Copiar o modelo de briefing de cotação <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
