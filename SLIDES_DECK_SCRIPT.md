# Roteiro do Deck · Studio Laudicéia Santos

> **Para quem é este arquivo:** o agente que vai gerar os slides. Aplique a identidade visual do apresentador (Anderson Reis). As indicações abaixo são só de **estrutura e layout**; não definem cores nem fontes.
> **Sincronia:** cada slide corresponde a um bloco `[SLIDE N]` em `SPOKEN_PITCH_SCRIPT.md`.
> **Duração total:** 02:00 (7 slides).
> **MVP no ar:** `https://studio-laudiceia-santos.vercel.app`

---

## Linha do tempo

| # | Slide | Início | Fim | Duração | Gatilho principal |
|---|---|---|---|---|---|
| 1 | Gancho: o custo escondido | 00:00 | 00:15 | 15 s | Amplificação da dor / Aversão à perda |
| 2 | A solução já está pronta | 00:15 | 00:35 | 20 s | Prova (mostrar, não contar) / Efeito de posse |
| 3 | Pilar 1: Landing Page | 00:35 | 00:50 | 15 s | Prova concreta / Autoridade |
| 4 | Pilar 2: Agendamento | 00:50 | 01:05 | 15 s | Antes x depois / Redução de atrito |
| 5 | Pilar 3: Dashboard | 01:05 | 01:20 | 15 s | Controle / Aversão à perda (dinheiro visível) |
| 6 | Oferta e pagamento | 01:20 | 01:40 | 20 s | Ancoragem de valor / Entrada com baixo atrito |
| 7 | Autonomia e próximo passo | 01:40 | 02:00 | 20 s | Reversão de risco / Propriedade / CTA |
| | **Total** | | | **120 s** | |

---

## SLIDE 1 · O custo escondido da agenda no WhatsApp

- **Tempo:** 00:00–00:15 (15 s)
- **Gatilho:** Amplificação da dor + Aversão à perda
- **Título no slide:** Cada mensagem sem resposta é uma cadeira vazia.
- **Microtexto (bullets):**
  - Hoje: cliente liga, manda mensagem e espera.
  - Agenda manual, sem lembrete, sem números.
- **Direção visual / layout:**
  - `[Mockup de celular com conversa de WhatsApp: "Tem horário sábado?" sem resposta]`
  - `[Ícone de cadeira de salão vazia ou relógio, em segundo plano]`
  - Layout dividido: frase grande à esquerda, mockup à direita. Sem dados nem gráficos neste slide.

---

## SLIDE 2 · O sistema do seu estúdio já existe

- **Tempo:** 00:15–00:35 (20 s)
- **Gatilho:** Mostrar em vez de contar + Efeito de posse ("já é seu")
- **Título no slide:** Já construí. Com o nome do seu estúdio.
- **Microtexto (bullets):**
  - Site + Agenda online + Painel de resultados.
  - No ar agora: studio-laudiceia-santos.vercel.app
- **Direção visual / layout:**
  - `[Print real do topo da Landing Page (vídeo de abertura + selo "Terça a sábado · 10h às 19h · Vila Carmosina")]`
  - `[QR Code para studio-laudiceia-santos.vercel.app]`
  - `[Diagrama 3-em-1: três blocos conectados → Landing Page · Agendamento · Dashboard]`
  - **Cue de transição:** o apresentador abre o link ao vivo neste slide.

---

## SLIDE 3 · Pilar 1: Landing Page de alta conversão

- **Tempo:** 00:35–00:50 (15 s)
- **Gatilho:** Prova concreta + Autoridade
- **Título no slide:** Sua vitrine, feita para o celular.
- **Microtexto (bullets):**
  - Feminino, masculino, infantil e beleza.
  - 15 serviços com preço "a partir de".
  - Depoimentos, dúvidas, mapa e botão fixo "Agendar".
- **Direção visual / layout:**
  - `[Print real da Landing Page no celular: seção "Cortes e beleza em geral" com os 4 cartões de categoria]`
  - `[Print da rolagem horizontal "Serviços do studio" com duração e preço]`
  - `[Destaque na barra fixa inferior "Agendar meu horário" (mobile)]`
  - Layout: 2 mockups de celular lado a lado + 3 bullets curtos.

**Base no código (não exibir no slide):**
- `src/app/page.tsx`: 12 seções imersivas (vídeo controlado pela rolagem, categorias, serviços em rolagem horizontal, "Como funciona", lembrete, equipe, depoimentos, FAQ, chamada, localização com Google Maps).
- `src/components/MobileCta.tsx`: barra fixa "Agendar meu horário" no celular.
- `src/data/demo.ts`: 15 serviços; endereço, telefone e horário reais (ter–sáb, 10h–19h).
- Dados estruturados de SEO (`BeautySalon`/`HairSalon`) para o Google, com bairros atendidos.

---

## SLIDE 4 · Pilar 2: Agendamento automático

- **Tempo:** 00:50–01:05 (15 s)
- **Gatilho:** Comparativo antes x depois + Redução de atrito
- **Título no slide:** A cliente marca sozinha. Em 5 passos.
- **Microtexto (bullets):**
  - Só aparecem horários realmente livres.
  - Lembrete direto no calendário do celular.
  - Ela mesma remarca ou cancela.
- **Direção visual / layout:**
  - `[Comparativo Antes vs. Depois]`: à esquerda "Mensagem → espera → anotar no caderno"; à direita "Link → horário livre → confirmado".
  - `[Print do passo 4 "Escolha data e horário" (calendário + grade de horários)]`
  - `[Print da confirmação com "Quando quer receber o aviso?" (1 dia, 3 h, 1 h ou 30 min antes)]`
  - Barra de progresso "Passo 1 de 5" como elemento gráfico.

**Base no código (não exibir no slide):**
- `src/app/agendar/BookingFlow.tsx`: 5 passos (Categoria → Serviço → Profissional ou "Qualquer disponível" → Data e horário → Dados); valida celular com DDD; campo "Nome da criança" no infantil; bloqueia horário que acabou de ser ocupado.
- `src/lib/slots.ts`: calcula horários livres pela duração do serviço, expediente, bloqueios e agenda de cada profissional; janela de 60 dias, intervalos de 30 min.
- `src/lib/calendar.ts` + `AddToCalendar.tsx`: arquivo `.ics` para iPhone/Android com os alarmes escolhidos, endereço e link de remarcar; remarcação atualiza o mesmo evento; cancelamento tira o evento da agenda.
- `src/app/agendar/gerenciar/`: cliente remarca/cancela sozinha até 2 h antes (ou busca pelo celular).
- **Atenção:** o lembrete é no **calendário do celular**, não por WhatsApp. Não prometer lembrete por WhatsApp.

---

## SLIDE 5 · Pilar 3: Dashboard de resultados

- **Tempo:** 01:05–01:20 (15 s)
- **Gatilho:** Controle e clareza + Aversão à perda (prejuízo visível em R$)
- **Título no slide:** Seu estúdio em números. Num painel só.
- **Microtexto (bullets):**
  - Faturamento, ticket médio, ocupação e faltas.
  - Quanto você perdeu com faltas.
  - Clientes para chamar de volta.
- **Direção visual / layout:**
  - `[Print do Dashboard de Resultados: linha com 6 KPIs (Faturamento, Atendimentos concluídos, Ticket médio, Ocupação da agenda, Taxa de faltas, Clientes novos)]`
  - `[Zoom no painel "Cancelamentos e faltas" com "Valor perdido com faltas"]`
  - `[Zoom na tabela "Clientes para chamar de volta"]`
  - Rodapé pequeno: "Dados ilustrativos do protótipo."

**Base no código (não exibir no slide):**
- `src/app/admin/dashboard/page.tsx` + `src/lib/metrics.ts`: filtros por período (este mês, mês passado, 90 dias, personalizado) e por profissional; 6 KPIs; "Quem mais vende"; serviços mais vendidos; faturamento dos últimos 6 meses; novos x recorrentes; ocupação por dia da semana; cancelamentos e faltas com valor perdido; clientes para chamar de volta (retoque de raiz, manutenção da cor em 45 dias, corte masculino em 30, progressiva em 90); origem do agendamento; formas de pagamento.
- `src/app/admin/agenda/page.tsx`: agenda Dia/Semana/Mês, novo agendamento manual, bloqueio de horário/folga, status (Confirmado, Concluído, Faltou, Cancelado, Retoque), concluir com valor e forma de pagamento, remarcar.
- `src/app/admin/clientes/page.tsx`: busca por nome/telefone/e-mail, histórico, última visita, próximo horário e total gasto.
- Acesso por perfil: **Administradora** vê o Dashboard; **Profissional** vê agenda e clientes.

---

## SLIDE 6 · Oferta: 3 sistemas, 5 dias, entrada de R$ 100

- **Tempo:** 01:20–01:40 (20 s)
- **Gatilho:** Ancoragem de valor + Entrada com baixo atrito
- **Título no slide:** 3 sistemas integrados. Entregue em até 5 dias úteis.
- **Microtexto (bullets):**
  - Investimento total: **R$ 1.000,00**.
  - Comece com só 10%: **R$ 100,00 de sinal**.
  - Cartão, boleto ou Pix parcelado.
- **Direção visual / layout:**
  - `[Pilha de valor: 3 blocos empilhados (Landing Page + Agendamento + Dashboard) somando "Ecossistema completo"]`
  - `[Bloco de preço em destaque: R$ 1.000,00 | abaixo, menor: "Sinal de R$ 100 para começar"]`
  - `[Linha do tempo com 5 marcos: Dia 1 → Dia 5 "No ar"]`
  - `[3 ícones de pagamento: cartão · boleto · Pix]`
  - **Não** mostrar preço riscado, desconto ou valor abaixo de R$ 1.000,00.

---

## SLIDE 7 · 100% seu, sem depender de ninguém

- **Tempo:** 01:40–02:00 (20 s)
- **Gatilho:** Reversão de risco + Autonomia/Propriedade + Chamada para ação
- **Título no slide:** Tudo no seu nome. Todos os acessos com você.
- **Microtexto (bullets):**
  - Seu domínio: studiolaudiceiasantos.com.br
  - E-mail exclusivo do estúdio, com tudo ligado a ele.
  - Próximo passo: sinal hoje, início amanhã.
- **Direção visual / layout:**
  - `[Diagrama de Propriedade 100% da Cliente: centro "Laudicéia" → setas para Domínio · E-mail do estúdio · Site · Agenda · Dashboard]`
  - `[Checklist de entrega: ✓ Domínio ✓ E-mail ✓ Senhas e acessos entregues no dia 5]`
  - `[Botão/CTA grande: "Fechar com sinal de R$ 100"]` + `[QR Code do MVP repetido]`

---

## Observações para o agente de slides

1. **Até 18 palavras por slide** no texto visível. Nada de blocos de texto.
2. Prints: usar **telas reais** do MVP (`/`, `/agendar`, `/agendar/confirmado`, `/admin/dashboard`). Login da área interna é simulado: qualquer e-mail/senha, perfil "Administradora".
3. Equipe, preços, fotos e números do painel são **ilustrativos** no protótipo; não apresentá-los como dados reais do estúdio.
4. Não aplicar cores/fontes do site do salão nos slides; usar a identidade visual do apresentador.
