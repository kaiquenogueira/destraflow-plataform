"use client";

import { useRef, useState } from "react";
import { track } from "@/components/acquisition";
import { Copy } from "lucide-react";

const template = [
  "Destino e período (datas fixas ou flexíveis) —",
  "Adultos e crianças (idades na viagem) —",
  "Serviços a cotar e preferências —",
  "O que já está reservado ou fica de fora —",
  "Dúvidas a confirmar com o viajante —",
  "Próxima ação, responsável e prazo combinado —",
].join("\n");

export function CopyBrief() {
  const templateRef = useRef<HTMLParagraphElement>(null);
  const [status, setStatus] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(template);
      setStatus("Modelo copiado.");
      track("brief_copy", "guia");
    } catch {
      if (templateRef.current) window.getSelection()?.selectAllChildren(templateRef.current);
      setStatus("Selecione e copie o texto acima pelo menu do navegador.");
    }
  }

  return (
    <div className="mt-5 rounded-card border border-border bg-surface p-5 sm:p-7">
      <p className="whitespace-pre-line leading-8" ref={templateRef}>
        {template}
      </p>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button type="button" className="site-button site-button-primary cursor-pointer" onClick={copy}>
          <Copy className="size-4" aria-hidden="true" /> Copiar modelo
        </button>
        <span role="status" className="text-sm text-muted">
          {status}
        </span>
      </div>
    </div>
  );
}
