import { GuidePage } from "@/components/guide-page";
import { CopyBrief } from "@/components/copy-brief";
import { guideMetadata, guides } from "@/lib/site";

const guide = guides[0];
export const metadata = guideMetadata(guide);

const questions = [
  ["Destino e período", "Para onde vocês querem ir? Já definiram as datas ou posso comparar outras semanas?"],
  ["Grupo", "Quantos adultos e crianças vão viajar? Que idade cada criança terá na data da viagem?"],
  ["Serviços", "O que vocês querem incluir na proposta? Têm alguma preferência de hotel, ingresso ou transporte?"],
  ["Itens dispensados", "Vocês já reservaram alguma parte da viagem por conta própria?"],
  [
    "Próximo contato",
    "Quando vocês pretendem decidir? Qual é o melhor horário para conversarmos sobre as opções?",
  ],
];

export default function Guide() {
  return (
    <GuidePage guide={guide}>
      <p className="mt-6 text-lg leading-relaxed">
        O briefing de cotação é o resumo do pedido que o consultor usa para consultar fornecedores. Registre
        destino, datas, viajantes, serviços desejados e o que já foi reservado. Antes de pesquisar preços, confirme
        o resumo com o viajante.
      </p>
      <a href="#modelo" className="site-button site-button-secondary mt-6">
        Ir ao modelo para copiar
      </a>
      <h2 className="mt-12 text-3xl font-semibold tracking-tight">O que perguntar no WhatsApp?</h2>
      <p className="mt-4 text-muted">
        Leia as mensagens e faça só as perguntas que ainda faltam. Se o cliente já informou a idade dos filhos, por
        exemplo, confirme apenas se ela muda até a viagem.
      </p>
      <ol className="mt-5">
        {questions.map(([label, question], i) => (
          <li key={label} className="border-t border-border py-4">
            <h3 className="font-semibold">
              <span className="mr-2 text-gold">0{i + 1}</span>
              {label}
            </h3>
            <p className="mt-1 text-muted">{question}</p>
          </li>
        ))}
      </ol>
      <h2 className="mt-10 text-3xl font-semibold tracking-tight">Exemplo de pedido para Orlando</h2>
      <blockquote className="my-5 border-l-2 border-signature pl-5 text-lg">
        “Vamos para Orlando de 10 a 20 de dezembro. Somos dois adultos e uma criança de 7 anos. Só hotel e
        ingressos, já temos carro.”
      </blockquote>
      <p>
        <strong>O que registrar.</strong> Nesta simulação, a família quer dez noites de hospedagem e ingressos para
        três pessoas. O carro fica fora da cotação.
      </p>
      <p className="mt-4">
        <strong>O que falta confirmar.</strong> Ainda faltam o ano da viagem, os parques, os dias de visita e as
        preferências de hospedagem. Deixe esses campos em aberto até receber as respostas.
      </p>
      <p className="mt-4">
        <strong>Como responder.</strong> “Anotei hotel e ingressos para vocês três, sem carro. A viagem é em
        dezembro de qual ano? Quais parques vocês querem visitar?”
      </p>
      <section id="modelo" className="mt-12">
        <h2 className="text-3xl font-semibold tracking-tight">Modelo de briefing de cotação</h2>
        <p className="mt-3 text-muted">
          Copie a ficha para o CRM ou para a ferramenta que sua equipe usa. Anote o que ficou pendente e quem vai
          retomar a conversa.
        </p>
        <CopyBrief />
      </section>
    </GuidePage>
  );
}
