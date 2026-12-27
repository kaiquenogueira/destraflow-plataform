import Link from "next/link";
import { GuidePage } from "@/components/guide-page";
import { guideMetadata, guides } from "@/lib/site";

const guide = guides[1];
export const metadata = guideMetadata(guide);

const fields = [
  ["Destino e período", "Orlando, de 10 a 20 de dezembro de 2027. Dez noites."],
  ["Grupo", "Dois adultos e uma criança que terá 7 anos na viagem."],
  ["Hospedagem", "Um quarto com cozinha para os três."],
  ["Ingressos", "Dois dias de Universal. Confirmar os parques e as datas de visita."],
  ["Fora da proposta", "Aluguel de carro. A família já reservou."],
];

export default function OrlandoGuide() {
  return (
    <GuidePage guide={guide}>
      <p className="mt-6 text-lg leading-relaxed">
        Para cotar uma viagem a Orlando, separe o que a família confirmou das decisões que ainda estão em aberto.
        Antes de consultar fornecedores, confira as datas, a idade das crianças durante a viagem, o tipo de
        hospedagem e os parques desejados.
      </p>
      <h2 className="mt-10 text-3xl font-semibold tracking-tight">Um pedido de família pelo WhatsApp</h2>
      <p className="mt-4 text-muted">
        A Destraflow nasceu na operação da{" "}
        <Link href="/#equipe" className="site-link underline">
          Encantrip Turismo
        </Link>
        . O exemplo a seguir é uma simulação com dados fictícios.
      </p>
      <blockquote className="my-6 border-l-2 border-signature pl-5 text-lg">
        “Vamos para Orlando de 10 a 20 de dezembro de 2027. Dois adultos e uma criança de 7 anos. Queremos um
        quarto com cozinha e dois dias de Universal. Já reservamos o carro.”
      </blockquote>
      <p>
        A IA pode perguntar “A criança terá 7 anos na viagem? Quais parques vocês querem visitar nesses dois
        dias?”. Se a família confirmar a idade e ainda estiver escolhendo os parques, o consultor já pode pesquisar
        o hotel.
      </p>
      <h2 className="mt-10 text-3xl font-semibold tracking-tight">Como fica o pedido no CRM?</h2>
      <dl className="mt-5 divide-y divide-border rounded-card border border-border bg-surface px-5">
        {fields.map(([label, value]) => (
          <div key={label} className="grid gap-1 py-4 sm:grid-cols-[1fr_2fr] sm:gap-5">
            <dt className="font-semibold">{label}</dt>
            <dd className="text-muted">{value}</dd>
          </div>
        ))}
      </dl>
      <h2 className="mt-10 text-3xl font-semibold tracking-tight">O que o consultor confere antes de enviar?</h2>
      <p className="mt-4">
        Verifique se a opção de quarto acomoda os três viajantes e oferece a cozinha solicitada. Confira com o
        fornecedor quais parques e datas estão incluídos no ingresso. Se houver mais de uma alternativa, descreva o
        que muda entre elas.
      </p>
      <p className="mt-4">
        Registre o valor da proposta enviada, os itens incluídos e a próxima ação combinada. Se a família mudar o
        período depois, atualize o pedido e confira novamente a disponibilidade.
      </p>
      <Link
        className="site-link mt-6 inline-flex min-h-11 items-center font-semibold underline"
        href={guides[0].path + "#modelo"}
      >
        Copiar uma ficha em branco para a próxima viagem
      </Link>
    </GuidePage>
  );
}
