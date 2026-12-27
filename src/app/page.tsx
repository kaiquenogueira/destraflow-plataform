import { platformBrand } from "@destraflow/brand";
import { guides, pageMetadata, homeDescription } from "@/lib/site";
import { DemoLink } from "@/components/demo-link";
import Image from "next/image";
import Link from "next/link";
import {
  CalendarDays,
  ChartNoAxesCombined,
  ArrowDown,
  ArrowUpRight,
  Car,
  CheckCircle2,
  Plane,
  Ticket,
  Users,
  FlaskConical,
  Megaphone,
  MessageCircle,
  SlidersHorizontal,
  UserRoundCheck,
} from "lucide-react";
import { BookingFunnel } from "@/components/booking-funnel";
import { CrmPreview } from "@/components/crm-preview";
import { FaqSection } from "@/components/faq-section";

export const metadata = pageMetadata(
  "/",
  "CRM para agências de viagens com IA no WhatsApp | Destraflow",
  homeDescription,
);

const publisher = { "@id": platformBrand.siteUrl + "/#empresa" };
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": platformBrand.siteUrl + "/#site",
      name: platformBrand.name,
      alternateName: platformBrand.shortName,
      url: platformBrand.siteUrl,
      inLanguage: "pt-BR",
      publisher,
    },
    {
      "@type": "SoftwareApplication",
      "@id": platformBrand.siteUrl + "/#crm",
      name: platformBrand.name,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url: platformBrand.siteUrl,
      description: homeDescription,
      publisher,
      featureList: ["Atendimento no WhatsApp", "Fila de cotações", "Funil de vendas"],
    },
  ],
};

const resources = [
  {
    icon: SlidersHorizontal,
    title: "Playbook da agência",
    description:
      "Configure produtos, perguntas de qualificação, respostas e tom de voz para que a IA siga o jeito da sua agência atender.",
  },
  {
    icon: FlaskConical,
    title: "Simulador e modo assistido",
    description:
      "Teste conversas antes de ativar o atendimento. No modo assistido, seu time pode editar e aprovar rascunhos antes do envio.",
  },
  {
    icon: CalendarDays,
    title: "Vídeo pelo Google Agenda",
    description:
      "Quando a integração está configurada, o CRM ajuda a agendar a conversa de venda, gerar o link do Meet e enviar lembretes.",
  },
  {
    icon: Megaphone,
    title: "Campanhas no WhatsApp",
    description:
      "Selecione o público e revise o conteúdo antes de enviar uma oferta. Os envios seguem as regras de mensagens do WhatsApp.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Painel da operação",
    description:
      "Acompanhe oportunidades por etapa, cotações pendentes e conversas que precisam de atenção. Consulte indicadores de vendas, atendimento e custos.",
  },
];

const setupSteps = [
  {
    title: "Mapeamos seu atendimento",
    description:
      "Entendemos os produtos que você vende, o que deve entrar no briefing e quando o consultor precisa assumir.",
  },
  {
    title: "Conectamos o WhatsApp e configuramos a IA",
    description:
      "Conectamos o número pela API oficial do WhatsApp e configuramos perguntas, produtos e regras de follow-up.",
  },
  {
    title: "Testamos o fluxo com sua equipe",
    description:
      "Simulamos pedidos típicos da agência e mostramos ao time como assumir conversas, tratar briefings e acompanhar propostas.",
  },
];

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <HeroSection />
      <CrmPreview />
      <ResourcesSection />
      <SetupSection />
      <TeamSection />
      <GuidesSection />
      <FaqSection />
      <section
        id="agendar"
        data-theme="dark"
        className="border-t border-border bg-background py-12 text-foreground sm:py-24"
        aria-labelledby="booking-title"
      >
        <div className="site-container">
          <BookingFunnel />
        </div>
      </section>
    </>
  );
}

function HeroSection() {
  return (
    <section
      data-theme="dark"
      className="landing-hero relative isolate overflow-hidden border-b border-border text-foreground"
    >
      <div className="site-container grid items-center gap-9 pb-12 pt-28 sm:gap-14 sm:py-28 sm:pt-36 lg:grid-cols-[1.06fr_1fr] lg:gap-12 lg:pt-40">
        <div>
          <p className="landing-eyebrow flex items-center gap-3 text-gold max-sm:text-[0.66rem]!">
            <span aria-hidden="true" className="hidden h-px w-8 bg-signature sm:block" /> CRM com IA para agências
            de viagens
          </p>
          <h1 className="mt-5 text-[clamp(2.125rem,10vw,4.375rem)] leading-[1.04] font-semibold tracking-[-0.062em] lg:text-[clamp(3.25rem,5.35vw,4.375rem)]">
            Do WhatsApp <br />à <span className="text-gold">fila de cotações.</span>
          </h1>
          <p className="mt-5 max-w-[30rem] text-base leading-relaxed text-muted sm:mt-7 sm:text-lg">
            A IA da Destraflow organiza os pedidos de viagem para Orlando. Sua equipe recebe os detalhes, monta a
            proposta e acompanha a venda no CRM.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 sm:mt-8">
            <DemoLink />
            <a
              href="#solucao"
              className="inline-flex min-h-11 items-center justify-center gap-2 text-sm font-semibold hover:text-gold max-sm:w-full"
            >
              Ver o CRM por dentro <ArrowDown className="size-4" aria-hidden="true" />
            </a>
          </div>
          <p className="mt-3 text-sm text-muted max-sm:text-center max-[370px]:text-xs">
            Demo gratuita de 45 min ·{" "}
            <a href="#agendar" className="text-gold underline underline-offset-4">
              Sugerir horário
            </a>
          </p>
        </div>
        <HeroExample />
      </div>
    </section>
  );
}

function HeroExample() {
  return (
    <figure className="relative mx-auto w-full max-w-[34rem]">
      <svg
        aria-hidden="true"
        viewBox="0 0 580 430"
        className="pointer-events-none absolute -inset-x-[9%] top-0 -z-10 w-[118%] text-gold"
      >
        <path
          d="M35 324C-30 172 178 175 315 185S563 97 514 82C450 62 454 188 582 74"
          fill="none"
          stroke="currentColor"
          strokeDasharray="4 6"
        />
      </svg>
      <Plane
        aria-hidden="true"
        className="absolute top-[12%] -right-[6%] size-8 rotate-12 fill-current text-gold max-xl:hidden"
      />
      <div className="relative w-[93%] rounded-overlay rounded-bl-none border border-border-strong/30 bg-surface-raised px-5 pt-4 pb-8 shadow-(--shadow-md) sm:w-[82%] sm:px-6 sm:pt-5 sm:pb-10">
        <p className="flex items-center gap-2 text-sm font-semibold text-success">
          <MessageCircle className="size-4" aria-hidden="true" /> Viajante · WhatsApp
        </p>
        <blockquote className="mt-2 text-sm leading-relaxed sm:text-base">
          “Orlando, de 10 a 20/12/2027. Dois adultos e uma criança de 7 anos. Hotel com cozinha e dois dias de
          Universal. Já temos carro.”
        </blockquote>
      </div>
      <div
        data-theme="light"
        className="relative -mt-4 ml-auto w-[93%] rounded-overlay bg-background text-foreground shadow-(--shadow-md) sm:-mt-6 sm:w-[86%]"
      >
        <div className="flex items-center justify-between gap-2 px-4 pt-4 pb-3 sm:px-6 sm:pt-6 sm:pb-5">
          <div>
            <p className="text-xs font-medium text-muted">Pedido no CRM</p>
            <p className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">Orlando</p>
          </div>
          <p className="flex items-center gap-1.5 rounded-full max-[370px]:px-2 max-[370px]:text-[0.68rem] bg-success-subtle px-2.5 py-1.5 text-xs font-semibold text-success">
            <CheckCircle2 className="size-4" aria-hidden="true" /> Pronto para cotar
          </p>
        </div>
        <div
          data-theme="dark"
          className="relative mx-4 border-t border-dashed border-border-strong/60 sm:mx-6"
          aria-hidden="true"
        >
          <span className="absolute -left-4 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-background sm:-left-6" />
          <span className="absolute -right-4 size-4 translate-x-1/2 -translate-y-1/2 rounded-full bg-background sm:-right-6" />
        </div>
        <dl className="grid gap-3 p-4 text-sm sm:gap-4 sm:p-6">
          {(
            [
              [CalendarDays, "Viagem", "10 a 20 dez. 2027"],
              [Users, "Viajantes", "2 adultos e 1 criança (7 anos)"],
              [Ticket, "Cotar", "Hotel com cozinha e 2 dias de Universal"],
              [Car, "Dispensado", "Aluguel de carro"],
            ] as const
          ).map(([Icon, label, value]) => (
            <div key={label} className="grid grid-cols-[40%_1fr] items-baseline gap-1 max-sm:text-xs">
              <dt className="flex items-center gap-2 text-muted">
                <Icon aria-hidden="true" className="size-4 shrink-0 text-gold" /> {label}
              </dt>
              <dd className="font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <figcaption className="mt-4 text-right text-xs text-muted">
        Exemplo ilustrativo com dados fictícios
      </figcaption>
    </figure>
  );
}

function ResourcesSection() {
  return (
    <section id="entregas" data-theme="dark" className="bg-background py-16 text-foreground sm:py-24 lg:py-28">
      <div className="site-container">
        <div className="max-w-2xl">
          <p className="landing-eyebrow text-gold">Recursos do CRM</p>
          <h2 className="landing-heading mt-3">Configure como a IA atende e quando sua equipe entra.</h2>
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3">
          <article className="flex flex-col justify-between gap-8 rounded-card border border-signature/30 bg-primary-subtle p-5 sm:p-7">
            <UserRoundCheck className="size-6 text-gold" aria-hidden="true" />
            <div>
              <h3 className="text-lg font-semibold">Sua equipe pode assumir a conversa</h3>
              <p className="mt-2 text-base leading-relaxed text-muted">
                Assuma o atendimento pelo CRM. Se o número estiver conectado em modo de coexistência, a equipe
                também pode responder pelo app WhatsApp Business e pausar a IA.
              </p>
            </div>
          </article>
          {resources.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="flex flex-col justify-between gap-8 rounded-card border border-border bg-surface p-5 sm:p-7"
            >
              <Icon className="size-6 text-gold" aria-hidden="true" />
              <div>
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-base leading-relaxed text-muted">{description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function SetupSection() {
  return (
    <section id="como" className="border-t border-border bg-background py-16 text-foreground sm:py-24">
      <div className="site-container grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
        <div>
          <p className="landing-eyebrow text-gold">Implantação</p>
          <h2 className="landing-heading mt-3">Do seu processo atual ao CRM.</h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
            Na demonstração, usamos um exemplo de atendimento para mostrar como a plataforma pode se encaixar na
            sua operação.
          </p>
          <a href="#agendar" className="site-button site-button-primary mt-6 min-h-12 max-sm:w-full">
            Agendar demonstração
          </a>
        </div>
        <ol className="space-y-5">
          {setupSteps.map(({ title, description }, index) => (
            <li key={title} className="flex gap-4 border-t border-border pt-5 sm:gap-6">
              <span
                aria-hidden="true"
                className="flex size-10 shrink-0 items-center justify-center rounded-full border border-signature/40 text-sm font-semibold text-gold"
              >
                {index + 1}
              </span>
              <div>
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-1 leading-relaxed text-muted">{description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function TeamSection() {
  return (
    <section id="equipe" className="border-y border-border bg-surface-raised py-14 sm:py-20 lg:py-28">
      <div className="site-container">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-gold">Quem somos</p>
          <h2 className="site-heading mt-3 text-2xl text-foreground sm:mt-4 sm:text-4xl lg:text-5xl">
            O CRM nasceu na operação da Encantrip.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted sm:mt-5 sm:leading-8">
            A plataforma combina a experiência de operação de uma agência com o trabalho de engenharia de software
            e inteligência artificial.
          </p>
        </div>
        <div className="mt-8 grid gap-6 sm:mt-12 md:grid-cols-2">
          <TeamMember
            image="/images/eduardo.png"
            name="Eduardo"
            role="Turismo e estratégia"
            alt="Eduardo, fundador da Encantrip Turismo"
            bio="Fundador da Encantrip Turismo, atua na operação de viagens para Orlando e traz essa experiência para a configuração do produto."
            objectPosition="center 42%"
          />
          <TeamMember
            image="/images/kaique.png"
            name="Kaique"
            role="Tecnologia e inteligência artificial"
            alt="Kaique, responsável pela tecnologia da Destraflow Tech"
            bio="Trabalha na arquitetura do CRM, nas integrações e nos fluxos de inteligência artificial da Destraflow Tech."
            objectPosition="center 25%"
          />
        </div>
      </div>
    </section>
  );
}

function TeamMember({
  image,
  name,
  role,
  alt,
  bio,
  objectPosition = "center",
}: {
  image: string;
  name: string;
  role: string;
  alt: string;
  bio: string;
  objectPosition?: string;
}) {
  return (
    <figure className="grid grid-cols-[5.5rem_1fr] overflow-hidden rounded-card border border-border bg-surface sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
      <div className="relative max-sm:mt-5 max-sm:ml-4 max-sm:aspect-square max-sm:overflow-hidden max-sm:rounded-full sm:min-h-52">
        <Image
          src={image}
          alt={alt}
          fill
          className="object-cover"
          style={{ objectPosition }}
          sizes="(max-width: 640px) 72px, 260px"
        />
      </div>
      <figcaption className="flex flex-col justify-center p-5 sm:p-8">
        <h3 className="text-xl font-medium tracking-tight text-foreground sm:text-2xl">{name}</h3>
        <p className="mt-1 text-xs font-medium text-gold sm:text-sm">{role}</p>
        <p className="mt-3 text-xs leading-relaxed text-muted sm:mt-5 sm:text-sm sm:leading-7">{bio}</p>
      </figcaption>
    </figure>
  );
}

function GuidesSection() {
  return (
    <section id="guias" className="bg-background py-14 sm:py-20">
      <div className="site-container grid items-start gap-7 lg:grid-cols-[0.65fr_1.35fr] lg:gap-16">
        <div>
          <p className="landing-eyebrow text-gold">Na prática</p>
          <h2 className="landing-heading mt-3">Guias para agências</h2>
        </div>
        <ul className="divide-y divide-border border-y border-border">
          {guides.map((guide, index) => (
            <li key={guide.id}>
              <Link href={guide.path} className="group flex items-center gap-4 py-5 sm:gap-6">
                <span className="text-sm font-medium text-gold" aria-hidden="true">
                  0{index + 1}
                </span>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold tracking-tight group-hover:text-gold sm:text-xl">
                    {guide.label}
                  </h3>
                  <p className="mt-1 text-sm text-muted">{guide.subtitle}</p>
                </div>
                <ArrowUpRight className="size-5 shrink-0 text-gold" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
