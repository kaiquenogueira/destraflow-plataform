# Destraflow Tech — Site institucional

Landing page e páginas legais da Destraflow Tech, hospedadas na Vercel. A identidade vem de `@destraflow/brand@0.1.0`; veja [docs/s41-f7-consumo-da-marca.md](docs/s41-f7-consumo-da-marca.md) para atualização e rollback da versão fixada.

## Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- Vercel (deploy)

## Desenvolvimento

```bash
npm ci
npm run check:brand
npm run check:ui
npm run dev
```

## Build

```bash
npm run build
npm start
```

## Deploy na Vercel

1. Conecte o repositório ao projeto Vercel e configure os domínios `destraflow.com.br` e `www.destraflow.com.br`.
2. Configure `destraflow.com.br` como domínio primário. `www.destraflow.com.br` deve redirecionar permanentemente para ele, preservando caminho e query.
3. Antes do aceite em produção, confirme resolução DNS dos dois hosts, certificado TLS, canonical, sitemap, robots e retorno do login ao CRM.

## DNS na Cloudflare

Use os valores DNS exibidos pela Vercel para cada domínio. O registro de apex (`@`) também precisa existir: o código da landing e a fonte de marca definem `https://destraflow.com.br` como endereço canônico. Mantenha o proxy do Cloudflare desligado (DNS only) para os registros apontados à Vercel.

## Páginas

| Rota                       | Descrição                  |
|----------------------------|----------------------------|
| `/`                        | Página comercial e simulação do CRM |
| `/guias/briefing-cotacao-viagem` | Perguntas de qualificação e ficha para copiar |
| `/guias/cotacao-orlando` | Exemplo de atendimento e cotação para uma família |
| `/guias/follow-up-proposta-viagem` | Acompanhamento de propostas no WhatsApp |
| `/politica-de-privacidade` | Política de Privacidade    |
| `/termos-de-uso`           | Termos de Uso              |
| `/termos-de-servico`       | Redirect permanente → /termos-de-uso |
| `/exclusao-de-dados`       | Exclusão de Dados          |
| `/politica-de-reembolso`   | Política de Reembolso      |

## Campanhas e demonstração

- [Bio do Instagram](https://destraflow.com.br/?utm_source=instagram&utm_medium=organic_social&utm_campaign=crm_orlando&utm_content=bio)
- [Stories com o modelo de briefing](https://destraflow.com.br/guias/briefing-cotacao-viagem?utm_source=instagram&utm_medium=organic_social&utm_campaign=briefing_orlando&utm_content=stories#modelo)

Para testar antes da publicação, troque o domínio por `http://127.0.0.1:3000`. A origem inicial acompanha os links internos do Next.js em memória. Uma nova carga da página volta a identificar a origem pela URL e pela referência do navegador.

O botão de contato prepara uma mensagem para o WhatsApp. Pelo agendamento, a pessoa informa perfil, horário e contato. A equipe recebe a solicitação quando o visitante envia a mensagem e precisa confirmar o horário. O link da agenda da equipe inclui só a data e a hora. O servidor do site não grava pedidos.

O navegador disponibiliza os eventos `landing_view`, `guide_view`, `brief_copy`, `booking_start` e `whatsapp_click` em `window.dataLayer`, com `source` e `placement` definidos em `src/components/acquisition.tsx`. O site não carrega um coletor de métricas. O clique no WhatsApp indica uma tentativa de abrir o aplicativo. Confirme o recebimento, o comparecimento e a venda no atendimento comercial.

## Placeholders

Os seguintes placeholders foram preenchidos com os dados do CNPJ:

| Placeholder | Valor |
|---|---|
| `[RAZÃO SOCIAL]` | Kaique Nogueira Meneses Consultoria em Tecnologia da Informação LTDA |
| `[CNPJ]` | 59.459.911/0001-24 |
| `[ENDEREÇO COMPLETO]` | Av. Paulista, 1106, Sala 01 Andar 16, Bela Vista, São Paulo - SP, CEP 01.310-914 |
| `[EMAIL DE CONTATO]` | contato@destraflow.com.br |
| `[EMAIL DE PRIVACIDADE]` | privacidade@destraflow.com.br |
| `[CIDADE/UF]` | São Paulo/SP |

Ainda pendente: nenhum — todos os placeholders preenchidos.

## Produto

O CRM em produção está em `https://crm.destraflow.com.br`. O botão "Entrar" aponta para o login do produto.
