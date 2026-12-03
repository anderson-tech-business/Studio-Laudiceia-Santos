# Roteiro do Deck · Studio Laudicéia Santos

| Campo | Valor |
|---|---|
| Cliente | Laudicéia Santos, dona do Studio Laudicéia Santos (salão feminino, masculino e infantil) |
| Local | Rua Harry Dannenberg, 405 · Vila Carmosina, Itaquera · São Paulo/SP |
| MVP no ar | `https://studio-laudiceia-santos.vercel.app` |
| Estágio do negócio | Respondeu à prospecção (planilha "Base de prospecção · Zona Leste SP") |
| Data | 03/12/2026 |
| Duração do pitch | 02:00 · 7 slides |
| Oferta | R$ 1.000,00 · entrega em até 5 dias úteis · sinal de R$ 100,00 (10%) |

> **Para quem é este arquivo:** o agente que vai gerar os slides. Aplique a identidade visual do apresentador (Anderson Reis). As indicações abaixo são só de **estrutura e layout**; não definem cores nem fontes.
> **Sincronia:** cada slide corresponde a um bloco `[SLIDE N]` em `SPOKEN_PITCH_SCRIPT.md`.
> **Funcionalidades detalhadas:** `FUNCIONALIDADES_DO_PROJETO.md`.

---

## Resumo executivo

O Studio Laudicéia Santos já é encontrado on-line, pela listagem na Fresha. Só que o botão de reserva leva a cliente a **"Ligar para fazer reserva"**, a agenda é manual e não há lembrete nem página própria. O potencial existe: a procura já chega, falta transformar essa procura em horário marcado sem depender de resposta.

O pitch mostra que a solução **já existe e tem o nome dela**: uma landing page feita para o celular, um agendamento em 5 passos com lembrete no calendário do celular da cliente e um painel com faturamento, ocupação e perdas com faltas. O preço de R$ 1.000,00 é apresentado junto com quanto ele se paga: cerca de 15 atendimentos, com ticket de ~R$ 70 (hipótese a confirmar com ela). A entrada é de só R$ 100. O motivo para decidir agora é real: fechando esta semana, o sistema entra no ar **antes das festas de fim de ano**.

---

## Contexto da cliente (evidências que sustentam o roteiro)

| Ponto | Evidência | Fonte |
|---|---|---|
| Reserva on-line volta para o telefone | "Reserva na Fresha volta pro telefone ('Ligar para fazer reserva')" | Planilha de prospecção, linha Studio Laudiceia Santos |
| Agenda manual sem lembrete | "agenda manual sem lembrete; sem página própria" | Planilha de prospecção |
| Ela já demonstrou interesse | Status "Respondeu" | Planilha de prospecção |
| Horário e endereço reais | Ter–sáb, 10h–19h · R. Harry Dannenberg, 405 | `src/data/demo.ts` (dados públicos da listagem) |
| Domínio sugerido | `studiolaudiceiasantos.com.br` (ainda não registrado) | `src/data/demo.ts` |

**Atenção:** a mensagem de prospecção prometeu "lembrete no WhatsApp", mas **o MVP envia o lembrete para o calendário do celular da cliente, sem WhatsApp**. Os slides falam só do calendário.

---

## Linha do tempo

| # | Slide | Início | Fim | Duração | Gatilho principal |
|---|---|---|---|---|---|
| 1 | O que ela já tem e o que está perdendo | 00:00 | 00:15 | 15 s | Amplificação da dor · Aversão à perda |
| 2 | A solução já está pronta | 00:15 | 00:35 | 20 s | Mostrar em vez de contar · Efeito de posse |
| 3 | Pilar 1: Landing Page | 00:35 | 00:50 | 15 s | Prova concreta · Autoridade |
| 4 | Pilar 2: Agendamento | 00:50 | 01:05 | 15 s | Antes x depois · Redução de atrito |
| 5 | Pilar 3: Dashboard | 01:05 | 01:20 | 15 s | Controle · Prejuízo visível em R$ |
| 6 | Oferta, retorno e pagamento | 01:20 | 01:40 | 20 s | Ancoragem de valor · Entrada com baixo atrito |
| 7 | Autonomia e próximo passo | 01:40 | 02:00 | 20 s | Reversão de risco · Propriedade · Urgência real · CTA |
| | **Total** | | | **120 s** | |

---

## SLIDE 1 · A procura já chega. A reserva ainda não.

- **Tempo:** 00:00–00:15 (15 s)
- **Gatilho:** Amplificação da dor + Aversão à perda (contado como oportunidade, sem soar como falha dela)
- **Título no slide:** Sua cliente já te encontra. Falta conseguir marcar.
- **Microtexto:**
  - Hoje: "Ligar para fazer reserva".
  - Mensagem sem resposta vira cadeira vazia.
- **Direção visual / layout:**
  - `[Recorte do botão "Ligar para fazer reserva" da listagem atual, ou mockup equivalente]`
  - `[Mockup de celular: mensagem "Tem horário sábado?" sem resposta]`
  - Layout dividido: frase grande à esquerda, mockup à direita. Sem gráficos.

---

## SLIDE 2 · Já construí. Com o nome do seu estúdio.

- **Tempo:** 00:15–00:35 (20 s)
- **Gatilho:** Mostrar em vez de contar + Efeito de posse ("já é seu")
- **Título no slide:** Studio Laudicéia Santos: já está no ar.
- **Microtexto:**
  - Site + Agenda on-line + Painel de resultados.
  - Abra agora: studio-laudiceia-santos.vercel.app
- **Direção visual / layout:**
  - `[Print real do topo da Landing Page com o selo "Terça a sábado · 10h às 19h · Vila Carmosina"]`
  - `[QR Code grande para studio-laudiceia-santos.vercel.app]`
  - `[Diagrama 3 em 1: três blocos conectados → Landing Page · Agendamento · Dashboard]`
  - **Cue:** o apresentador pede para ela abrir o link no próprio celular.

---

## SLIDE 3 · Pilar 1: Landing Page de alta conversão

- **Tempo:** 00:35–00:50 (15 s)
- **Gatilho:** Prova concreta + Autoridade
- **Título no slide:** Sua vitrine, feita para o celular.
- **Microtexto:**
  - Feminino, masculino, infantil e beleza.
  - 15 serviços com duração e preço.
  - Dúvidas, mapa e botão fixo "Agendar".
- **Direção visual / layout:**
  - `[Print mobile: seção "Cortes e beleza em geral" com os 4 cartões de categoria]`
  - `[Print mobile: rolagem horizontal "Serviços do studio" com duração e "a partir de"]`
  - `[Destaque na barra fixa inferior "Agendar meu horário"]`
  - Layout: 2 celulares lado a lado + 3 bullets curtos.

---

## SLIDE 4 · Pilar 2: Agendamento automático

- **Tempo:** 00:50–01:05 (15 s)
- **Gatilho:** Comparativo antes x depois + Redução de atrito
- **Título no slide:** Ela marca sozinha. Em 5 passos.
- **Microtexto:**
  - Só aparecem horários realmente livres.
  - Lembrete no calendário do celular dela.
  - Imprevisto? Ela mesma remarca.
- **Direção visual / layout:**
  - `[Comparativo Antes vs. Depois]`: **Antes** "Ligar → esperar → anotar no caderno" · **Depois** "Link → horário livre → confirmado".
  - `[Print do passo "Escolha data e horário" (calendário + grade de horários)]`
  - `[Print da confirmação: "Quando quer receber o aviso?" (1 dia, 3 h, 1 h ou 30 min antes)]`
  - Barra "Passo 1 de 5" como elemento gráfico.

---

## SLIDE 5 · Pilar 3: Dashboard de resultados

- **Tempo:** 01:05–01:20 (15 s)
- **Gatilho:** Controle + Aversão à perda (prejuízo em R$ na tela)
- **Título no slide:** Seu estúdio em números. Num painel só.
- **Microtexto:**
  - Faturamento, ticket médio, ocupação, faltas.
  - Quanto as faltas custaram.
  - Quem está na hora de voltar.
- **Direção visual / layout:**
  - `[Print do Dashboard: linha com os 6 indicadores]`
  - `[Zoom: "Valor perdido com faltas"]`
  - `[Zoom: tabela "Clientes para chamar de volta"]`
  - Rodapé pequeno: "Dados ilustrativos do protótipo."

---

## SLIDE 6 · 3 sistemas, 5 dias, R$ 100 para começar

- **Tempo:** 01:20–01:40 (20 s)
- **Gatilho:** Ancoragem de valor (preço junto com retorno) + Entrada com baixo atrito
- **Título no slide:** 3 sistemas integrados. No ar em até 5 dias úteis.
- **Microtexto:**
  - Investimento: **R$ 1.000,00**. Se paga com ~15 atendimentos.
  - Comece com **R$ 100 de sinal** (10%).
  - Cartão, boleto ou Pix parcelado.
- **Direção visual / layout:**
  - `[Pilha de valor: Landing Page + Agendamento + Dashboard = Ecossistema completo]`
  - `[Bloco de preço: R$ 1.000,00 em destaque; abaixo, menor: "Sinal de R$ 100 para começar"]`
  - `[Linha do tempo Dia 1 → Dia 5 (ver plano abaixo)]`
  - `[3 ícones de pagamento: cartão · boleto · Pix]`
  - **Não** mostrar preço riscado, desconto ou valor abaixo de R$ 1.000,00.

**Retorno do investimento (anotação do apresentador; não vai para o slide):**

| Cenário | Atendimentos recuperados/mês* | Receita extra/mês (ticket R$ 70) | Se paga em |
|---|---|---|---|
| Conservador | 2 | R$ 140 | ~7 meses |
| Moderado | 4 | R$ 280 | ~3,5 meses |
| Otimista | 8 | R$ 560 | ~2 meses |

*Atendimentos que hoje se perdem por mensagem sem resposta, falta sem lembrete ou cliente que esqueceu de voltar.
**Premissas:** o ticket de R$ 70 é **hipótese** (preço ilustrativo do corte feminino no protótipo). Confirme o ticket real com ela antes do pitch e refaça a conta: 1.000 ÷ ticket = atendimentos para se pagar. Não há custo mensal de mensalidade no escopo apresentado.

**Plano de entrega (proposta; ajustar com a cliente):**

| Dia | Etapa | Entrega |
|---|---|---|
| 1 | Base | Registro do domínio, criação do e-mail do estúdio, coleta de fotos, equipe, serviços e preços reais |
| 2–3 | Personalização | Conteúdo real no site, agenda configurada com a equipe e os horários, dados salvos em servidor |
| 4 | Validação | Laudicéia testa o agendamento e o painel; ajustes finais |
| 5 | No ar | Site no domínio próprio, entrega de todos os acessos e orientação de uso |

---

## SLIDE 7 · 100% seu. E no ar antes das festas.

- **Tempo:** 01:40–02:00 (20 s)
- **Gatilho:** Reversão de risco + Autonomia/Propriedade + Urgência real (fim de ano) + Chamada para ação
- **Título no slide:** Tudo no seu nome. Todos os acessos com você.
- **Microtexto:**
  - Seu domínio: studiolaudiceiasantos.com.br
  - E-mail do estúdio, com tudo ligado a ele.
  - Sinal hoje, no ar antes das festas.
- **Direção visual / layout:**
  - `[Diagrama de propriedade 100% da cliente: centro "Laudicéia" → Domínio · E-mail do estúdio · Site · Agenda · Dashboard]`
  - `[Checklist: ✓ Domínio ✓ E-mail ✓ Senhas e acessos entregues no dia 5]`
  - `[CTA grande: "Começar com R$ 100"]` + `[QR Code do MVP repetido]`

---

## Observações para o agente de slides

1. **Até 18 palavras visíveis por slide.** Nada de blocos de texto.
2. Prints: usar **telas reais** do MVP (`/`, `/agendar`, `/agendar/confirmado`, `/admin/dashboard`). O login da área interna é simulado: qualquer e-mail e senha, perfil "Administradora".
3. Equipe (Rafael e Priscila), preços, fotos, depoimentos e números do painel são **ilustrativos** no protótipo. Não apresentá-los como dados reais do estúdio.
4. Não usar cores e fontes do site do salão; usar a identidade visual do apresentador.
5. Preço único de R$ 1.000,00. Sem planos alternativos e sem desconto no deck.
