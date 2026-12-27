"use client";

import { track, useOriginLabel } from "@/components/acquisition";
import { whatsapp } from "@/lib/site";
import React, { useState, useEffect, useMemo, useCallback, useId, useRef } from "react";
import { Check, Calendar as CalendarIcon, Clock, ArrowRight, ArrowLeft, ShieldCheck, Download, ExternalLink, X } from "lucide-react";

interface LeadData {
  perfil: string;
  data: string; // YYYY-MM-DD
  horario: string; // HH:MM
  nome: string;
  email: string;
  whatsapp: string;
  consent: boolean;
  criadoEm?: string;
}

interface AgendaModalPayload {
  n?: string;
  e?: string;
  w?: string;
  d?: string;
  h?: string;
  p?: string;
}

const CONFIG = {
  whatsapp,
  timezone: "America/Sao_Paulo",
  hourStart: 14,
  hourEnd: 20,
  slotMinutes: 60,
  durationMinutes: 45,
  daysOffered: 8,
  includeWeekends: false,
  minHoursAhead: 3,
  eventTitle: "Destraflow Tech · Demonstração do CRM",
  eventLocation: "Videochamada (link enviado por WhatsApp)",
  organizerEmail: "contato@destraflow.com.br",
  leadWebhook: "",
};

const WD = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
const MO = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

// Timezone conversion helpers
function pad(n: number) {
  return String(n).padStart(2, "0");
}

function tzOffsetAt(utcMs: number, tz: string) {
  const dtf = new Intl.DateTimeFormat("en-US", {
    timeZone: tz,
    hour12: false,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  const p: Record<string, number> = {};
  for (const part of dtf.formatToParts(new Date(utcMs))) {
    if (part.type !== "literal") p[part.type] = +part.value;
  }
  return Date.UTC(p.year, p.month - 1, p.day, p.hour % 24, p.minute, p.second) - utcMs;
}

function zonedTime(y: number, m: number, d: number, hh: number, mm: number, tz: string) {
  const guess = Date.UTC(y, m - 1, d, hh, mm, 0, 0);
  const off1 = tzOffsetAt(guess, tz);
  const off2 = tzOffsetAt(guess - off1, tz);
  return new Date(guess - off2);
}

function todayInTZ(tz: string) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: tz,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const p: Record<string, number> = {};
  parts.forEach((part) => {
    if (part.type !== "literal") p[part.type] = +part.value;
  });
  return { y: p.year, m: p.month, d: p.day };
}

function digits(v: string) {
  return String(v).replace(/\D/g, "");
}

function b64url(txt: string) {
  if (typeof window === "undefined") return "";
  const bytes = new TextEncoder().encode(txt);
  let bin = "";
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function unb64url(txt: string) {
  if (typeof window === "undefined") return "";
  const bin = atob(txt.replace(/-/g, "+").replace(/_/g, "/"));
  return new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
}

function icsEsc(v: string) {
  return String(v ?? "")
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\, ")
    .replace(/\n/g, "\\n");
}

export function BookingFunnel() {
  const origin = useOriginLabel();
  const [lead, setLead] = useState<LeadData>({
    perfil: "",
    data: "",
    horario: "",
    nome: "",
    email: "",
    whatsapp: "",
    consent: false,
  });

  const [nowMs, setNowMs] = useState<number>(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [icsDownloadUrl, setIcsDownloadUrl] = useState<string | null>(null);
  const [modalAgendaData, setModalAgendaData] = useState<AgendaModalPayload | null>(null);

  const nameId = useId();
  const emailId = useId();
  const phoneId = useId();
  const consentId = useId();

  // Toast handler
  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3800);
  };

  const path = ["perfil", "agenda", "dados"];
  const currentStepId = isSuccess ? "sucesso" : path[stepIndex] || "perfil";
  const progressPercent = isSuccess ? 100 : Math.round(((stepIndex + 1) / path.length) * 100);

  const stepContainer = useRef<HTMLDivElement>(null);
  const previousStep = useRef(currentStepId);
  useEffect(() => {
    if (previousStep.current === currentStepId) return;
    previousStep.current = currentStepId;
    const panel = stepContainer.current;
    if (!panel) return;
    panel.querySelector("h3")?.focus({ preventScroll: true });
    if (window.matchMedia("(max-width: 63.99rem)").matches) {
      panel.scrollIntoView({ block: "start" });
    }
  }, [currentStepId]);

  useEffect(() => {
    if (!icsDownloadUrl) return;
    return () => URL.revokeObjectURL(icsDownloadUrl);
  }, [icsDownloadUrl]);

  // Initialize client-side timestamp and check for ?agenda=... param
  useEffect(() => {
    const timer = setTimeout(() => {
      setNowMs(Date.now());

      try {
        const params = new URLSearchParams(window.location.search);
        const rawAgenda = params.get("agenda");
        if (rawAgenda) {
          const decoded = JSON.parse(unb64url(rawAgenda)) as AgendaModalPayload;
          if (
            typeof decoded?.d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(decoded.d) &&
            typeof decoded.h === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(decoded.h) &&
            [decoded.n, decoded.e, decoded.w, decoded.p].every((value) =>
              value === undefined || (typeof value === "string" && !/[\r\n]/.test(value))
            )
          ) {
            setModalAgendaData(decoded);
          }
        }
      } catch {
        // ignore
      }
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  // Compute available days (8 business days in Sao Paulo timezone)
  const availableDays = useMemo(() => {
    if (!nowMs) return [];
    const hoje = todayInTZ(CONFIG.timezone);
    const d = new Date(hoje.y, hoje.m - 1, hoje.d);
    const result = [];
    let added = 0;
    let guard = 0;

    while (added < CONFIG.daysOffered && guard++ < 60) {
      const dow = d.getDay();
      const isWeekend = dow === 0 || dow === 6;
      const lastSlot = zonedTime(d.getFullYear(), d.getMonth() + 1, d.getDate(), CONFIG.hourEnd, 0, CONFIG.timezone);
      const tooLateToday = lastSlot.getTime() - nowMs < CONFIG.minHoursAhead * 3600e3;

      if ((CONFIG.includeWeekends || !isWeekend) && !tooLateToday) {
        const iso = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
        result.push({
          iso,
          dow: WD[dow],
          day: pad(d.getDate()),
          month: MO[d.getMonth()],
        });
        added++;
      }
      d.setDate(d.getDate() + 1);
    }
    return result;
  }, [nowMs]);

  // Compute available hours for currently selected day
  const availableHours = useMemo(() => {
    if (!lead.data || !nowMs) return [];
    const [y, m, dd] = lead.data.split("-").map(Number);
    const hours = [];

    for (let h = CONFIG.hourStart; h <= CONFIG.hourEnd; h += CONFIG.slotMinutes / 60) {
      const slot = zonedTime(y, m, dd, Math.floor(h), (h % 1) * 60, CONFIG.timezone);
      if (slot.getTime() - nowMs < CONFIG.minHoursAhead * 3600e3) continue;
      const label = `${pad(Math.floor(h))}:${pad((h % 1) * 60)}`;
      hours.push(label);
    }
    return hours;
  }, [lead.data, nowMs]);

  // Compute formatted event dates & times
  const eventDetails = useMemo(() => {
    if (!lead.data || !lead.horario) return null;
    const [y, m, d] = lead.data.split("-").map(Number);
    const [hh, mm] = lead.horario.split(":").map(Number);
    const start = zonedTime(y, m, d, hh, mm, CONFIG.timezone);
    const end = new Date(start.getTime() + CONFIG.durationMinutes * 60000);

    const wall = (extraMin: number) => {
      const t = hh * 60 + mm + extraMin;
      const dd = new Date(Date.UTC(y, m - 1, d));
      dd.setUTCMinutes(dd.getUTCMinutes() + t);
      return (
        dd.getUTCFullYear() +
        pad(dd.getUTCMonth() + 1) +
        pad(dd.getUTCDate()) +
        "T" +
        pad(dd.getUTCHours()) +
        pad(dd.getUTCMinutes()) +
        "00"
      );
    };

    const utc = (dt: Date) =>
      dt.getUTCFullYear() +
      pad(dt.getUTCMonth() + 1) +
      pad(dt.getUTCDate()) +
      "T" +
      pad(dt.getUTCHours()) +
      pad(dt.getUTCMinutes()) +
      pad(dt.getUTCSeconds()) +
      "Z";

    const dtObj = new Date(y, m - 1, d);
    const humanDateStr = `${WD[dtObj.getDay()]}, ${pad(d)}/${pad(m)}/${y}`;

    return {
      start,
      end,
      startStr: wall(0),
      endStr: wall(CONFIG.durationMinutes),
      startUTC: utc(start),
      endUTC: utc(end),
      humanDateStr,
    };
  }, [lead.data, lead.horario]);

  const eventDescription = useMemo(() => {
    return [
      "Demonstração do CRM Destraflow Tech.",
      "",
      `Nome: ${lead.nome}`,
      `E-mail: ${lead.email}`,
      `WhatsApp: ${lead.whatsapp}`,
      "",
      `Perfil da agência: ${lead.perfil}`,
    ]
      .filter(Boolean)
      .join("\n");
  }, [lead]);

  const googleCalendarUrl = useMemo(() => {
    if (!eventDetails) return "#";
    const p = new URLSearchParams({
      action: "TEMPLATE",
      text: `${CONFIG.eventTitle} · ${lead.nome}`,
      dates: `${eventDetails.startStr}/${eventDetails.endStr}`,
      ctz: CONFIG.timezone,
      details: eventDescription,
      location: CONFIG.eventLocation,
    });
    return `https://calendar.google.com/calendar/render?${p.toString()}`;
  }, [eventDetails, eventDescription, lead.nome]);

  const generateIcsUrl = (customData?: AgendaModalPayload | LeadData) => {
    const dataToUse = customData || lead;
    const rawData = "data" in dataToUse ? dataToUse.data : dataToUse.d;
    const rawHorario = "horario" in dataToUse ? dataToUse.horario : dataToUse.h;
    const rawNome = "nome" in dataToUse ? dataToUse.nome : dataToUse.n;
    const rawEmail = "email" in dataToUse ? dataToUse.email : dataToUse.e;

    if (!rawData || !rawHorario) return "#";

    const [y, m, d] = rawData.split("-").map(Number);
    const [hh, mm] = rawHorario.split(":").map(Number);
    const start = zonedTime(y, m, d, hh, mm, CONFIG.timezone);
    const end = new Date(start.getTime() + CONFIG.durationMinutes * 60000);

    const utc = (dt: Date) =>
      dt.getUTCFullYear() +
      pad(dt.getUTCMonth() + 1) +
      pad(dt.getUTCDate()) +
      "T" +
      pad(dt.getUTCHours()) +
      pad(dt.getUTCMinutes()) +
      pad(dt.getUTCSeconds()) +
      "Z";

    const lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Destraflow Tech//Agendamento//PT-BR",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      `UID:${Date.now()}-${Math.random().toString(36).slice(2, 8)}@destraflow`,
      `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").split(".")[0]}Z`,
      `DTSTART:${utc(start)}`,
      `DTEND:${utc(end)}`,
      `SUMMARY:${icsEsc(`${CONFIG.eventTitle} · ${rawNome || "Reunião"}`)}`,
      `LOCATION:${icsEsc(CONFIG.eventLocation)}`,
      `DESCRIPTION:${icsEsc("data" in dataToUse ? eventDescription : CONFIG.eventTitle)}`,
    ];

    if (CONFIG.organizerEmail) {
      lines.push(`ORGANIZER;CN=Destraflow Tech:mailto:${CONFIG.organizerEmail}`);
    }
    if (rawEmail) {
      lines.push(`ATTENDEE;CN=${icsEsc(rawNome || "")};RSVP=TRUE:mailto:${rawEmail}`);
    }
    lines.push("END:VEVENT", "END:VCALENDAR");

    return URL.createObjectURL(new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" }));
  };

  const addToCalendarLink = useCallback(() => {
    if (typeof window === "undefined" || window.location.protocol === "file:") return "";
    // O link de calendário pode circular fora da conversa. Inclua apenas o horário.
    const dados = { d: lead.data, h: lead.horario };
    return `${window.location.origin}${window.location.pathname}?agenda=${b64url(JSON.stringify(dados))}`;
  }, [lead.data, lead.horario]);

  const whatsappUrl = useMemo(() => {
    if (!eventDetails) return "#";
    const oneTouchLink = addToCalendarLink();
    const text = [
      "Olá, Destraflow! Gostaria de agendar uma demonstração do CRM.",
      origin && "Vim pelo " + origin + ".",
      "",
      `Nome: ${lead.nome}`,
      `E-mail: ${lead.email}`,
      `WhatsApp: ${lead.whatsapp}`,
      "",
      `Perfil da agência: ${lead.perfil}`,
      "",
      `Dia e horário escolhidos: ${eventDetails.humanDateStr} às ${lead.horario} (horário de Brasília)`,
      "",
      "Gostaria de confirmar o agendamento da reunião.",
      oneTouchLink ? `\n— — —\nDestraflow, para lançar na agenda em 1 toque:\n${oneTouchLink}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
  }, [lead, eventDetails, addToCalendarLink, origin]);

  const selectProfile = (perfil: string) => {
    if (!lead.perfil) track("booking_start", "agenda");
    setLead((prev) => ({ ...prev, perfil }));
    setStepIndex(1);
  };

  const handleNext = () => {
    const current = path[stepIndex];
    if (current === "agenda" && (!lead.data || !lead.horario)) {
      showToast("Por favor, selecione um dia e um horário.");
      return;
    }
    setStepIndex((curr) => Math.min(curr + 1, path.length - 1));
  };

  const handlePrev = () => {
    setStepIndex((curr) => Math.max(curr - 1, 0));
  };

  const handlePhoneChange = (val: string) => {
    const number = digits(val);
    const d = (number.length > 11 && number.startsWith("55") ? number.slice(2) : number).slice(0, 11);
    const formatted =
      d.length > 10
        ? d.replace(/(\d{2})(\d{5})(\d{0,4})/, "($1) $2-$3")
        : d.length > 6
        ? d.replace(/(\d{2})(\d{4})(\d{0,4})/, "($1) $2-$3")
        : d.length > 2
        ? d.replace(/(\d{2})(\d{0,5})/, "($1) $2")
        : d;
    setLead((prev) => ({ ...prev, whatsapp: formatted }));
  };

  const validateContact = () => {
    if (!lead.nome.trim() || lead.nome.trim().length < 2) {
      showToast("Informe seu nome completo.");
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(lead.email.trim())) {
      showToast("Informe um e-mail válido.");
      return false;
    }
    if (digits(lead.whatsapp).length < 10) {
      showToast("Informe um WhatsApp válido com DDD.");
      return false;
    }
    if (!lead.consent) {
      showToast("Marque a autorização para entrarmos em contato.");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateContact()) return;
    if (!lead.data || !lead.horario) {
      showToast("Volte uma etapa e escolha o dia e o horário.");
      return;
    }

    const now = Date.now();
    if (!eventDetails || eventDetails.start.getTime() - now < CONFIG.minHoursAhead * 3600e3) {
      setNowMs(now);
      setLead((prev) => ({ ...prev, data: "", horario: "" }));
      setStepIndex(1);
      showToast("Esse horário passou. Escolha um novo horário para a demonstração.");
      return;
    }
    setIsSubmitting(true);

    try {
      const updatedLead = { ...lead, criadoEm: new Date(now).toISOString() };
      setLead(updatedLead);

      // Webhook integration (if configured)
      if (CONFIG.leadWebhook) {
        fetch(CONFIG.leadWebhook, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updatedLead),
        }).catch(() => {});
      }

      // Prepare ICS download
      const blobUrl = generateIcsUrl(updatedLead);
      setIcsDownloadUrl(blobUrl);

      setIsSuccess(true);

      track("whatsapp_click", "agenda");
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    } catch {
      showToast("Ocorreu um erro ao registrar seu agendamento. Tente novamente.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative mx-auto w-full max-w-5xl overflow-hidden rounded-card border border-border bg-surface p-3.5 sm:p-8 lg:p-12">

      {/* Toast Notification (above mobile sticky bar) */}
      {toastMsg && (
        <div role="alert" className="fixed bottom-20 sm:bottom-10 left-1/2 z-50 -translate-x-1/2 max-w-[92vw] text-center rounded-card border border-signature bg-surface px-4 py-3 text-xs sm:text-sm font-medium text-foreground shadow-[var(--shadow-md)] transition-all">
          {toastMsg}
        </div>
      )}

      {/* 1-Click Calendar Modal for Destraflow Team (from URL ?agenda=...) */}
      {modalAgendaData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/90 p-3 sm:p-4 backdrop-blur-md">
          <div className="w-full max-w-md rounded-overlay border border-signature/30 bg-surface p-5 sm:p-7 text-foreground shadow-[var(--shadow-md)] relative">
            <button
              onClick={() => setModalAgendaData(null)}
              className="absolute right-3 top-3 inline-flex h-11 w-11 items-center justify-center rounded-control text-muted hover:text-foreground"
              aria-label="Fechar"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="flex h-12 w-12 items-center justify-center rounded-card bg-signature/15 text-gold mb-4">
              <CalendarIcon className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold">Lançar reunião na agenda</h3>
            <div className="my-4 rounded-card border border-signature/20 bg-signature/5 p-4 text-sm leading-relaxed text-foreground">
              <b className="text-foreground">{modalAgendaData.n}</b>
              <br />
              Data e horário: <b className="text-gold">{modalAgendaData.d} às {modalAgendaData.h}</b> (Brasília)
              <br />
              {modalAgendaData.w && <span>WhatsApp: {modalAgendaData.w}<br /></span>}
              {modalAgendaData.e && <span>E-mail: {modalAgendaData.e}<br /></span>}
              {modalAgendaData.p && <span>Perfil da agência: {modalAgendaData.p}</span>}
            </div>
            <button
              onClick={() => {
                const url = generateIcsUrl(modalAgendaData);
                const a = document.createElement("a");
                a.href = url;
                a.download = `reuniao-destraflow-${modalAgendaData.d}.ics`;
                document.body.appendChild(a);
                a.click();
                a.remove();
                setTimeout(() => URL.revokeObjectURL(url), 1000);
                showToast("Convite baixado para sua agenda.");
                setModalAgendaData(null);
              }}
              className="site-button site-button-primary w-full"
            >
              <Download className="h-4 w-4" />
              Adicionar à minha agenda
            </button>
          </div>
        </div>
      )}

      <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] items-start gap-6 sm:gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14">
        {/* Left column: context */}
        <div className="space-y-4 sm:space-y-6">
          <h2 id="booking-title" className="landing-heading text-foreground">Agende uma demonstração.</h2>
          <p className="text-base leading-relaxed text-muted">
            Escolha um horário e envie a mensagem preparada no WhatsApp. Nossa equipe confirma a demonstração por lá.
          </p>

          <ul className="space-y-2.5 sm:space-y-3.5 text-xs sm:text-sm text-foreground">
            <li className="flex items-start gap-2.5 sm:gap-3">
              <span className="flex h-5 w-5 sm:h-6 sm:w-6 shrink-0 items-center justify-center rounded-full bg-signature/15 text-xs text-gold">
                <Clock className="h-3 sm:h-3.5 w-3 sm:w-3.5" />
              </span>
              <span>Videochamada de 45 minutos</span>
            </li>
            <li className="flex items-start gap-2.5 sm:gap-3">
              <span className="flex h-5 w-5 sm:h-6 sm:w-6 shrink-0 items-center justify-center rounded-full bg-signature/15 text-xs text-gold">
                <ShieldCheck className="h-3 sm:h-3.5 w-3 sm:w-3.5" />
              </span>
              <span>Demonstração gratuita e sem compromisso</span>
            </li>
            <li className="flex items-start gap-2.5 sm:gap-3">
              <span className="flex h-5 w-5 sm:h-6 sm:w-6 shrink-0 items-center justify-center rounded-full bg-signature/15 text-xs text-gold">
                <Check className="h-3 sm:h-3.5 w-3 sm:w-3.5" />
              </span>
              <span>Segunda a sexta, das 14h às 20h (Brasília)</span>
            </li>
          </ul>
        </div>

        {/* Right column: Interactive Funnel Card */}
        <div ref={stepContainer} className="min-w-0 scroll-mt-24 rounded-card border border-border bg-background p-3.5 sm:p-7">
          {/* Progress bar */}
          <div className="mb-5 sm:mb-6 space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-faint">
              <span aria-live="polite">{isSuccess ? "Resumo pronto" : `Etapa ${stepIndex + 1} de ${path.length}`}</span>
              <span className="text-gold">{progressPercent}%</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-primary-subtle">
              <div
                className="h-full rounded-full bg-signature transition-all duration-300 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* STEP 1: Perfil */}
          {currentStepId === "perfil" && (
            <div className="space-y-4 sm:space-y-5">
              <div>
                <h3 tabIndex={-1} className="text-lg font-bold text-foreground focus:outline-none sm:text-2xl">
                  Sua agência vende viagens para Orlando?
                </h3>
                <p className="mt-1 text-xs text-muted sm:text-sm">
                  Vamos adaptar a demonstração à sua agência.
                </p>
              </div>
              <div className="grid gap-2 sm:gap-2.5">
                {[
                  { value: "Sim, especializada em Orlando", label: "Sim, somos especializados em Orlando" },
                  { value: "Vende Orlando, sem ser o foco", label: "Vendemos Orlando, mas não é o foco único" },
                  { value: "Outros destinos", label: "Hoje vendemos outros destinos" },
                  { value: "Começando agora", label: "Estou começando agora a agência" },
                  { value: "Não tenho agência", label: "Ainda não tenho agência montada" },
                ].map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => selectProfile(opt.value)}
                    className={`flex min-h-[48px] w-full items-center justify-between rounded-control border p-3.5 sm:p-4 text-left text-xs sm:text-sm font-semibold transition-all ${
                      lead.perfil === opt.value
                        ? "border-gold bg-signature/15 text-foreground"
                        : "border-border bg-surface-raised text-foreground hover:border-signature/50 hover:bg-primary-subtle"
                    }`}
                  >
                    <span>{opt.label}</span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-gold ml-2" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 2: Agenda (Dias e Horários) */}
          {currentStepId === "agenda" && (
            <div className="space-y-4 sm:space-y-5">
              <div>
                <h3 tabIndex={-1} className="text-lg font-bold text-foreground focus:outline-none sm:text-2xl">
                  Qual dia e horário você prefere?
                </h3>
                <p className="mt-1 text-xs text-muted sm:text-sm">
                  Atendemos das 14h às 20h (horário de Brasília). Selecione a janela ideal para você.
                </p>
              </div>

              <div>
                <span className="block text-[11px] font-bold uppercase tracking-widest text-faint mb-2.5">
                  1. Escolha o dia
                </span>
                <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2 scrollbar-none touch-pan-x sm:mx-0 sm:px-0">
                  {availableDays.map((d) => {
                    const isSelected = lead.data === d.iso;
                    return (
                      <button
                        key={d.iso}
                        aria-pressed={isSelected}
                        type="button"
                        onClick={() => setLead((prev) => ({ ...prev, data: d.iso, horario: "" }))}
                        className={`flex min-h-[58px] min-w-[62px] sm:min-w-[72px] shrink-0 flex-col items-center justify-center rounded-control border px-2 sm:px-3 py-2 sm:py-2.5 transition-all ${
                          isSelected
                            ? "border-gold bg-signature/20 text-foreground"
                            : "border-border bg-surface-raised text-faint hover:border-signature/40 hover:text-foreground"
                        }`}
                      >
                        <span className="text-[10px] uppercase font-bold tracking-wider">{d.dow}</span>
                        <span className="text-base sm:text-lg font-extrabold text-foreground my-0.5">{d.day}</span>
                        <span className="text-[10px] uppercase tracking-wider">{d.month}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="block text-[11px] font-bold uppercase tracking-widest text-faint mb-2.5">
                  2. Escolha o horário (14:00 às 20:00)
                </span>
                {lead.data ? (
                  <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                    {availableHours.map((hr) => {
                      const isSelected = lead.horario === hr;
                      return (
                        <button
                          key={hr}
                          aria-pressed={isSelected}
                          type="button"
                          onClick={() => setLead((prev) => ({ ...prev, horario: hr }))}
                          className={`min-h-[44px] flex items-center justify-center rounded-control border py-2 text-center text-xs sm:text-sm font-semibold transition-all ${
                            isSelected
                              ? "site-button site-button-primary !py-2 !shadow-none !border-transparent"
                              : "border-border bg-surface-raised text-foreground hover:border-signature/40 hover:text-foreground"
                          }`}
                        >
                          {hr}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-xs text-faint italic">
                    Escolha um dia acima para visualizar os horários disponíveis.
                  </p>
                )}
              </div>

              <div className="flex items-center justify-between gap-3 pt-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="inline-flex min-h-11 items-center gap-1.5 px-3 py-2 text-xs font-semibold text-faint transition-colors hover:text-foreground"
                >
                  <ArrowLeft className="h-3.5 w-3.5" /> Voltar
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  disabled={!lead.data || !lead.horario}
                  className="site-button site-button-primary min-h-11 flex-1 sm:flex-initial !py-2.5 !px-5 !text-xs disabled:opacity-40 disabled:pointer-events-none"
                >
                  Continuar
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Contato */}
          {currentStepId === "dados" && (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <h3 tabIndex={-1} className="text-lg font-bold text-foreground focus:outline-none sm:text-2xl">
                  Para fechar, seus dados.
                </h3>
                <p className="mt-1 text-xs text-muted sm:text-sm">
                  Eles entram no resumo enviado ao time para confirmar a conversa.
                </p>
              </div>

              <div className="space-y-1.5">
                <label htmlFor={nameId} className="block text-[11px] font-bold uppercase tracking-wider text-faint">
                  Nome completo
                </label>
                <input
                  id={nameId}
                  autoComplete="name"
                  type="text"
                  required
                  placeholder="Seu nome completo"
                  value={lead.nome}
                  onChange={(e) => setLead((prev) => ({ ...prev, nome: e.target.value }))}
                  className="w-full min-h-[48px] rounded-control border border-border-strong/35 bg-surface-raised px-3.5 py-2.5 sm:px-4 text-base sm:text-sm text-foreground placeholder:text-faint focus:border-signature"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor={emailId} className="block text-[11px] font-bold uppercase tracking-wider text-faint">
                  E-mail corporativo
                </label>
                <input
                  id={emailId}
                  autoComplete="email"
                  type="email"
                  required
                  placeholder="voce@suaagencia.com.br"
                  value={lead.email}
                  onChange={(e) => setLead((prev) => ({ ...prev, email: e.target.value }))}
                  className="w-full min-h-[48px] rounded-control border border-border-strong/35 bg-surface-raised px-3.5 py-2.5 sm:px-4 text-base sm:text-sm text-foreground placeholder:text-faint focus:border-signature"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor={phoneId} className="block text-[11px] font-bold uppercase tracking-wider text-faint">
                  WhatsApp com DDD
                </label>
                <input
                  id={phoneId}
                  autoComplete="tel-national"
                  type="tel"
                  required
                  placeholder="(11) 99999-9999"
                  value={lead.whatsapp}
                  onChange={(e) => handlePhoneChange(e.target.value)}
                  className="w-full min-h-[48px] rounded-control border border-border-strong/35 bg-surface-raised px-3.5 py-2.5 sm:px-4 text-base sm:text-sm text-foreground placeholder:text-faint focus:border-signature"
                />
              </div>

              <div className="pt-1">
                <label htmlFor={consentId} className="flex min-h-[44px] items-start gap-2.5 py-1 text-xs text-muted cursor-pointer">
                  <input
                    id={consentId}
                    type="checkbox"
                    required
                    checked={lead.consent}
                    onChange={(e) => setLead((prev) => ({ ...prev, consent: e.target.checked }))}
                    className="mt-0.5 h-4 w-4 shrink-0 rounded border-border-strong/30 bg-surface-raised text-gold focus:ring-0"
                  />
                  <span>
                    Autorizo a Destraflow Tech a usar meus dados de contato exclusivamente para agendar e confirmar esta demonstração.
                  </span>
                </label>
              </div>

              <div className="flex items-center justify-between gap-3 pt-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="inline-flex min-h-11 items-center gap-1.5 px-3 py-2 text-xs font-semibold text-faint transition-colors hover:text-foreground"
                >
                  <ArrowLeft className="h-3.5 w-3.5" /> Voltar
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="site-button site-button-primary min-h-[48px] flex-1 sm:flex-initial !py-3 !px-5 sm:!px-6 !text-xs sm:!text-sm"
                >
                  {isSubmitting ? "Preparando..." : "Continuar no WhatsApp"}
                </button>
              </div>
            </form>
          )}

          {/* Resumo da solicitação */}
          {currentStepId === "sucesso" && (
            <div className="space-y-5 text-left">
              <div className="flex h-12 w-12 items-center justify-center rounded-card bg-success-subtle text-success border border-success/30">
                <Check className="h-6 w-6" />
              </div>

              <div>
                <h3 tabIndex={-1} className="text-lg font-bold text-foreground focus:outline-none sm:text-2xl">
                  Envie sua solicitação no WhatsApp
                </h3>
                <p className="mt-1 text-xs text-muted sm:text-sm">
                  A mensagem está pronta. Envie para nossa equipe confirmar o horário e compartilhar o link da videochamada.
                </p>
              </div>

              <div className="rounded-card border border-signature/20 bg-signature/10 p-4 text-xs leading-relaxed text-foreground space-y-1">
                <p><b className="text-foreground">{lead.nome}</b></p>
                <p>Dia e horário: <b className="text-gold">{eventDetails?.humanDateStr} às {lead.horario}</b> (Brasília)</p>
                <p>Duração: 45 minutos, por videochamada</p>
                <p>Perfil da agência: {lead.perfil}</p>
              </div>

              <a
                href={whatsappUrl}
                onClick={() => track("whatsapp_click", "resumo")}
                target="_blank"
                rel="noopener noreferrer"
                className="site-button site-button-primary min-h-[48px] w-full text-center"
              >
                Abrir WhatsApp
              </a>

              <button
                type="button"
                onClick={() => {
                  setIsSuccess(false);
                  setIcsDownloadUrl(null);
                }}
                className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-sm font-semibold text-gold hover:underline"
              >
                <ArrowLeft aria-hidden="true" className="size-4" /> Editar solicitação
              </button>
              <div className="flex flex-col sm:flex-row gap-3 pt-2 text-xs">
                {icsDownloadUrl && (
                  <a
                    href={icsDownloadUrl}
                    download="destraflow-reuniao.ics"
                    className="inline-flex min-h-11 items-center gap-1.5 text-gold hover:underline"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Adicionar à agenda (Zoho, Outlook, Apple)
                  </a>
                )}
                <a
                  href={googleCalendarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 text-gold hover:underline"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Adicionar ao Google Agenda
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
