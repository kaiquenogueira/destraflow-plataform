import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { platformBrand } from "@destraflow/brand";
import { guides, type Guide } from "@/lib/site";
import { DemoLink } from "@/components/demo-link";

export function GuidePage({ guide, children }: { guide: Guide; children: React.ReactNode }) {
  const url = platformBrand.siteUrl + guide.path;
  const author = {
    "@type": "Organization",
    "@id": platformBrand.siteUrl + "/#empresa",
    name: platformBrand.name,
    url: platformBrand.siteUrl,
  };
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    author,
    publisher: author,
    image: platformBrand.siteUrl + "/api/og?pagina=" + guide.id,
    mainEntityOfPage: url,
    url,
    inLanguage: "pt-BR",
  };

  return (
    <article className="mx-auto max-w-3xl px-5 pt-28 pb-16 sm:px-8 sm:pt-36 sm:pb-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Link href="/#guias" className="site-link inline-flex min-h-11 items-center gap-2 text-sm">
        <ArrowLeft className="size-4" aria-hidden="true" /> Guias para agências
      </Link>
      <h1 className="landing-heading mt-4">{guide.title}</h1>
      <p className="mt-5 text-sm text-gold">Equipe Destraflow Tech</p>
      {children}
      <section className="mt-12 border-t border-border pt-8">
        <h2 className="text-3xl font-semibold tracking-tight">Como a Destraflow organiza o pedido?</h2>
        <p className="mt-4 mb-6">
          A IA segue as perguntas da agência no WhatsApp e reúne as respostas na{" "}
          <Link href="/#solucao" className="site-link underline">
            fila de cotações do CRM
          </Link>
          . O consultor confere o pedido, consulta fornecedores, define os valores e envia a proposta.
        </p>
        <DemoLink guide={guide.id} />
        <p className="mt-3 text-sm text-muted">
          Demonstração gratuita de 45 minutos. A equipe confirma o horário pelo WhatsApp.
        </p>
      </section>
      <nav className="mt-10 border-t border-border pt-6" aria-label="Outros guias">
        <h2 className="mb-2 text-xl font-semibold">Continue lendo</h2>
        {guides
          .filter((item) => item !== guide)
          .map((item) => (
            <Link
              key={item.id}
              href={item.path}
              className="site-link flex min-h-11 items-center justify-between gap-3 py-2"
            >
              {item.label}
              <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
            </Link>
          ))}
      </nav>
    </article>
  );
}
