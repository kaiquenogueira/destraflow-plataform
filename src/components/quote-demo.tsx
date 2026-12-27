"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const requests = [
  {
    name: "Mariana Costa",
    dates: "10 a 20 dez.",
    status: "Urgente",
    stage: "Pendentes",
    action: "Preparar cotação",
    time: "16 min",
    details: "Dois adultos e uma criança de 7 anos. Hotel com cozinha e dois dias de Universal.",
    note: "Deixe o carro fora da proposta. A família já reservou.",
    style: "bg-danger-subtle text-danger",
  },
  {
    name: "Rafael Almeida",
    dates: "14 a 22 jan.",
    status: "Pendente",
    stage: "Pendentes",
    action: "Conferir pedido",
    time: "1 h",
    details: "Dois adultos. Hotel próximo aos parques e traslado de ida e volta.",
    note: "Confirme os horários dos voos antes de cotar o traslado.",
    style: "bg-signature/15 text-gold",
  },
  {
    name: "Beatriz Lima",
    dates: "6 a 11 fev.",
    status: "Respondeu",
    stage: "Enviadas",
    action: "Revisar hospedagem",
    time: "8 min",
    details: "Família de quatro pessoas. A proposta enviada ontem inclui hospedagem e ingressos.",
    note: "A família pediu uma opção mais perto do parque. Revise o hotel antes de responder.",
    style: "bg-success-subtle text-success",
  },
  {
    name: "Lucas Ferreira",
    dates: "2 a 9 mar.",
    status: "Aguardando",
    stage: "Enviadas",
    action: "Retomar contato",
    time: "2 dias",
    details: "Dois adultos. O casal recebeu uma comparação entre dois hotéis.",
    note: "O casal pediu até sexta para decidir. Aguarde o dia combinado para retomar a conversa.",
    style: "bg-primary-subtle text-muted",
  },
];

const filters = ["Todas", "Pendentes", "Enviadas"] as const;

export function QuoteDemo() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("Todas");
  const [current, setCurrent] = useState<(typeof requests)[number] | null>(requests[0]);
  const visible = filter === "Todas" ? requests : requests.filter((row) => row.stage === filter);

  return (
    <div className="bg-background p-2 sm:p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-1 px-1">
        <h4 className="font-semibold tracking-tight">Fila de cotações</h4>
        <span className="text-xs text-muted">Simulação · Orlando</span>
      </div>
      <div
        role="group"
        aria-label="Filtrar cotações de exemplo"
        className="mb-3 grid grid-cols-[0.8fr_1.1fr_1fr] gap-1 rounded-card bg-primary-subtle p-1"
      >
        {filters.map((label) => (
          <button
            key={label}
            type="button"
            aria-pressed={filter === label}
            onClick={() => {
              setFilter(label);
              setCurrent(requests.find((row) => label === "Todas" || row.stage === label) ?? null);
            }}
            className="min-h-11 cursor-pointer rounded-control text-xs font-semibold text-muted hover:text-foreground aria-pressed:bg-surface aria-pressed:text-foreground sm:text-sm"
          >
            {label}
            <span className="ml-1 max-[420px]:hidden">
              {label === "Todas" ? requests.length : requests.filter((row) => row.stage === label).length}
            </span>
          </button>
        ))}
      </div>
      <ul className="grid gap-2">
        {visible.map((row) => (
          <li
            key={row.name}
            className={
              "overflow-hidden rounded-card border bg-surface " +
              (current === row ? "border-signature" : "border-border")
            }
          >
            <button
              type="button"
              aria-expanded={current === row}
              onClick={() => setCurrent(current === row ? null : row)}
              className="group grid min-h-14 w-full cursor-pointer grid-cols-[1fr_auto_auto] items-center gap-2 px-2.5 py-3 text-left text-sm hover:bg-background focus-visible:-outline-offset-3 aria-expanded:bg-signature/10 sm:grid-cols-[1fr_1fr_auto_auto] sm:px-4"
            >
              <span className="font-semibold">
                {row.name}
                <span className="block text-xs font-normal text-muted">{row.dates}</span>
              </span>
              <span className="max-sm:hidden">
                {row.action}
                <span className="block text-xs text-muted">Há {row.time}</span>
              </span>
              <span className={"rounded-control px-2 py-1 text-xs font-medium " + row.style}>{row.status}</span>
              <ChevronDown className="size-4 text-muted group-aria-expanded:rotate-180" aria-hidden="true" />
            </button>
            {current === row && (
              <div className="space-y-1.5 px-3 py-3 text-sm sm:px-4">
                <p className="font-semibold sm:hidden">
                  {row.action} · há {row.time}
                </p>
                <p className="text-muted">{row.details}</p>
                <p className="font-medium">{row.note}</p>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
