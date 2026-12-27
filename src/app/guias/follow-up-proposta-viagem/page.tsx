import { GuidePage } from "@/components/guide-page";
import { guideMetadata, guides } from "@/lib/site";

const guide = guides[2];
export const metadata = guideMetadata(guide);

const situations = [
  {
    title: "O viajante pediu tempo para decidir",
    action:
      "Anote o dia combinado e quem vai retomar o contato. Se a família disse que vai conversar no fim de semana, espere até a data que vocês acertaram.",
    message:
      "Oi, Lucas! Como combinamos, voltei para saber se vocês conseguiram comparar os hotéis. Querem que eu detalhe a diferença de localização?",
  },
  {
    title: "A família respondeu com uma mudança",
    action:
      "Leia a resposta antes de seguir a sequência de mensagens. Registre a alteração no pedido, preserve o que continua valendo e confirme se falta algum detalhe.",
    message:
      "Oi, Beatriz! Vou procurar uma opção mais perto do parque. A cozinha continua sendo indispensável para vocês?",
  },
  {
    title: "Ainda não houve resposta",
    action:
      "Confira o histórico para evitar dois contatos da equipe no mesmo dia. Escolha uma pergunta que ajude o viajante a decidir. Se ele pedir para interromper o contato, encerre a sequência.",
    message:
      "Oi, Rafael! Você prefere comparar os dois hotéis pelo custo total ou pelo tempo de deslocamento até os parques?",
  },
];

export default function FollowUpGuide() {
  return (
    <GuidePage guide={guide}>
      <p className="mt-6 text-lg leading-relaxed">
        Depois de enviar uma proposta de viagem, registre no CRM a data do envio, a versão da cotação e o próximo
        contato combinado. Antes de falar com o viajante, confira se ele já respondeu. Uma mudança no pedido exige
        uma resposta diferente de um simples lembrete.
      </p>
      <h2 className="mt-10 text-3xl font-semibold tracking-tight">Três exemplos de retorno pelo WhatsApp</h2>
      <p className="mt-4 text-muted">
        Adapte os exemplos ao histórico de cada conversa. Fora da janela de atendimento do WhatsApp, use um modelo
        aprovado pela Meta. As mensagens abaixo são ilustrativas.
      </p>
      {situations.map(({ title, action, message }) => (
        <section key={title} className="mt-8 border-t border-border pt-6">
          <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
          <p className="mt-3">{action}</p>
          <blockquote className="mt-4 border-l-2 border-signature pl-5 text-muted">“{message}”</blockquote>
        </section>
      ))}
      <h2 className="mt-10 text-3xl font-semibold tracking-tight">Como organizar a fila de amanhã?</h2>
      <p className="mt-4">
        Revise primeiro as respostas recebidas que pedem uma ação da equipe. Em seguida, separe as propostas com
        retorno combinado para o dia. Para cada uma, indique um responsável e uma ação concreta, como confirmar o
        novo hotel ou consultar o preço das novas datas.
      </p>
    </GuidePage>
  );
}
