# Funcionalidades do Projeto · Studio Laudicéia Santos

| Campo | Valor |
|---|---|
| Projeto | Landing Page + Agendamento on-line + Área interna com Dashboard |
| MVP no ar | `https://studio-laudiceia-santos.vercel.app` |
| Estado | Protótipo funcional (modelo demonstrativo), sem backend |
| Levantado em | 03/12/2026, a partir do código deste repositório |

> Tudo abaixo foi conferido no código. Cada item aponta o arquivo onde está implementado. O que é **ilustrativo** ou **ainda não existe** está marcado no fim.

---

## Resumo

| Pilar | O que resolve | Rotas |
|---|---|---|
| 1. Landing Page | Mostra o estúdio, os serviços e os preços e leva a cliente a agendar | `/`, `/privacidade` |
| 2. Agendamento | A cliente marca, recebe lembrete no celular e remarca ou cancela sozinha | `/agendar`, `/agendar/confirmado`, `/agendar/gerenciar` |
| 3. Área interna e Dashboard | A dona controla agenda, clientes e resultados | `/admin`, `/admin/agenda`, `/admin/dashboard`, `/admin/clientes` |

**Tecnologia:** Next.js 14, React 18, TypeScript, Tailwind CSS, GSAP + ScrollTrigger, Lenis (rolagem suave), Motion (animações), Recharts (gráficos), date-fns. Hospedagem na Vercel.

---

## 1. Landing Page (`src/app/page.tsx`)

Página imersiva com 12 seções. Cada uma ocupa pelo menos a tela inteira e tem uma transição própria.

| # | Seção | O que tem |
|---|---|---|
| 1 | Topo | Vídeo controlado pela rolagem, com versão própria para celular. Selo "Terça a sábado · 10h às 19h · Vila Carmosina" (`HeroScrub.tsx`) |
| 2 | O studio | Texto que acende palavra por palavra + 4 números: 3 públicos, 15 serviços para agendar on-line, "1 min" para marcar, "0" mensagens |
| 3 | Para quem | 4 categorias (Feminino, Masculino, Infantil, Beleza em geral), com preço "a partir de". Cada cartão abre o agendamento já na categoria |
| 4 | Experiência | Vídeo que cresce até a tela cheia |
| 5 | Serviços | Rolagem horizontal com 7 serviços mais procurados, duração e preço. "Agendar" já leva o serviço escolhido |
| 6 | Como funciona | 3 passos: escolha pelo link → salve no celular → remarque sozinha |
| 7 | Lembrete | Explica o lembrete no calendário do celular, com um celular de exemplo mostrando o aviso (`ReminderPhone.tsx`) |
| 8 | Quem atende | Destaque da Laudicéia + equipe |
| 9 | Depoimentos | Cartões em forma de baralho + link para as avaliações no Google Maps |
| 10 | Dúvidas | 6 perguntas frequentes (lembrete, remarcação, crianças, preço da química, pagamento, chegada) |
| 11 | Chamada | Vídeo de fundo com chamada para agendar |
| 12 | Localização | Endereço, telefone, horário, mapa do Google embutido e botão "Abrir no Google Maps" |

**Recursos de conversão e qualidade:**
- **Barra fixa "Agendar meu horário" no celular.** Aparece depois do topo e some quando uma cena está presa na tela (`MobileCta.tsx`).
- **Links diretos para o agendamento:** `/agendar?categoria=masculino` ou `/agendar?servico=escova` pulam as etapas já respondidas.
- **SEO local:** dados estruturados `BeautySalon`/`HairSalon` com endereço, telefone, horário, coordenadas e bairros atendidos (Vila Carmosina, Itaquera, Parque do Carmo, Zona Leste).
- **Acessibilidade:** respeita a preferência de reduzir animações, tem foco visível, rótulos para leitores de tela e link "pular para o conteúdo".
- **Página de Política de Privacidade** (`/privacidade`), modelo com dados coletados, finalidade, compartilhamento e direitos.

---

## 2. Agendamento on-line

### 2.1 Fluxo em 5 passos (`src/app/agendar/BookingFlow.tsx`)

| Passo | O que a cliente faz |
|---|---|
| 1. Categoria | Escolhe Feminino, Masculino, Infantil ou Beleza em geral |
| 2. Serviço | Vê nome, descrição, preço e duração de cada serviço |
| 3. Profissional | Escolhe quem atende ou "Qualquer disponível" (mostra mais horários) |
| 4. Data e horário | Calendário do mês só com dias que têm vaga + grade de horários livres |
| 5. Seus dados | Nome e sobrenome, celular com DDD, e-mail opcional, observações; "Nome da criança" aparece no corte infantil |

**Regras implementadas:**
- **Só horários realmente livres** (`src/lib/slots.ts`): considera a duração do serviço, o expediente (ter–sáb, 10h–19h), os bloqueios e a agenda de cada profissional.
- Horários de 30 em 30 minutos, até **60 dias** à frente. No dia de hoje, só a partir de 1 hora depois do horário atual.
- O calendário abre direto no primeiro mês com vaga.
- **Proteção contra horário duplo:** se o horário foi ocupado enquanto a cliente preenchia, ela é avisada e volta para escolher outro.
- Validação de celular brasileiro (com máscara automática) e de e-mail.
- Barra de progresso "Passo X de 5" e resumo do que já foi escolhido.

### 2.2 Confirmação + lembrete no celular (`src/app/agendar/confirmado/`, `src/lib/calendar.ts`, `src/components/calendar/AddToCalendar.tsx`)

- Tela "Horário confirmado" com o resumo do agendamento.
- A cliente escolhe **quando quer o aviso:** 1 dia, 3 h, 1 h ou 30 min antes (padrão: 1 dia + 3 h).
- O botão muda conforme o aparelho: **iPhone** → "Salvar no Calendário do iPhone"; **Android** → "Salvar na agenda do celular"; computador → baixar.
- Gera um arquivo de calendário (`.ics`) com os alarmes escolhidos, o endereço, as coordenadas e o **link para remarcar ou cancelar**.
- Alternativa "Abrir no Google Agenda". A tela avisa que o Google usa a notificação padrão da agenda.
- **Não usa WhatsApp, SMS nem e-mail:** quem avisa é o próprio celular da cliente, mesmo sem internet.

### 2.3 Remarcar ou cancelar sozinha (`src/app/agendar/gerenciar/ManageBooking.tsx`)

- A cliente chega pelo link que está dentro do evento no calendário ou **busca pelo número de celular**.
- **Remarcar:** escolhe novo dia e horário livre e baixa o lembrete atualizado. O calendário **substitui o evento antigo** em vez de duplicar.
- **Cancelar:** gera um arquivo que tira o evento da agenda, com instrução para apagar manualmente se o app não remover.
- **Antecedência mínima de 2 horas.** Com menos tempo, a tela pede para ligar para o estúdio e mostra o telefone.

---

## 3. Área interna e Dashboard

### 3.1 Acesso por perfil (`src/app/admin/page.tsx`, `AdminShell.tsx`)

| Perfil | Vê |
|---|---|
| **Administradora** | Agenda de toda a equipe, Dashboard, Clientes com total gasto |
| **Profissional** | Só a própria agenda e os próprios clientes; sem Dashboard e sem valores totais |

Inclui o botão "Restaurar demo", que apaga os agendamentos criados no navegador, e o botão "Sair".

### 3.2 Agenda (`src/app/admin/agenda/page.tsx`)

- Visões **Dia** (uma coluna por profissional), **Semana** e **Mês** (contagem por status em cada dia).
- Filtros por profissional, serviço e status. Legenda com ícone e cor por status.
- **Status:** Confirmado, Concluído, Cancelado, Faltou, Retoque.
- **Painel do atendimento:** dados da cliente, origem do agendamento e últimos atendimentos dela. Ações:
  - **Concluir**, registrando o valor cobrado e a forma de pagamento (Pix, crédito, débito, dinheiro);
  - **Remarcar**, só para horários livres;
  - **Faltou**;
  - **Cancelar**;
  - **Reabrir como Confirmado** (desfaz a conclusão, a falta ou o cancelamento).
- **Novo agendamento manual**, para quem marcou por telefone ou mensagem: cliente existente ou novo, serviço, profissional, data, horário e origem (Link de agendamento, Instagram, Google).
- **Bloquear horário** (ex.: almoço) ou **folga** do dia inteiro, por profissional. O horário bloqueado some do agendamento on-line.

### 3.3 Dashboard de resultados (`src/app/admin/dashboard/page.tsx`, `src/lib/metrics.ts`)

**Filtros:** Este mês · Mês passado · 90 dias · Personalizado (de/até) · por profissional.

**6 indicadores principais:**
1. Faturamento;
2. Atendimentos concluídos;
3. Ticket médio;
4. Ocupação da agenda (tempo marcado ÷ tempo de expediente);
5. Taxa de faltas;
6. Clientes novos.

**Painéis:**

| Painel | Mostra |
|---|---|
| Quem mais vende | Faturamento por profissional |
| Atendimentos por profissional | Concluídos por profissional |
| Serviços mais vendidos | Por faturamento ou por quantidade (alternável) |
| Faturamento mês a mês | Últimos 6 meses |
| Novos x recorrentes | Clientes atendidos por mês |
| Ocupação por dia da semana | % do expediente com atendimento, de terça a sábado |
| Cancelamentos e faltas | Quantidade, **valor perdido com faltas**, valor perdido com cancelamentos e lista dos casos |
| **Clientes para chamar de volta** | Retoques agendados e manutenções previstas: manutenção da cor (45 dias), corte masculino e corte + barba (30 dias), progressiva (90 dias), com situação "Prevista" ou "Atrasada" |
| Origem do agendamento | Link de agendamento, Instagram ou Google |
| Formas de pagamento | Faturamento por Pix, crédito, débito e dinheiro |

Cada gráfico tem uma tabela equivalente para leitores de tela.

### 3.4 Clientes (`src/app/admin/clientes/page.tsx`)

- Busca por nome, telefone ou e-mail.
- Colunas: cliente, contato, nº de atendimentos, última visita, próximo horário e **total gasto** (só para a Administradora).
- Histórico de atendimentos de cada cliente.

---

## 4. O que é ilustrativo no protótipo

| Item | Situação | Onde trocar |
|---|---|---|
| Nome, endereço, telefone, horário | **Reais** (listagem pública) | `src/data/demo.ts` |
| Equipe (Rafael Costa, Priscila Lima) | Fictícia, a confirmar | `src/data/demo.ts` |
| Serviços e preços | Ilustrativos, a confirmar | `src/data/demo.ts` |
| Depoimentos | Exemplos, **não são avaliações reais** | `src/data/demo.ts` |
| Fotos e vídeos | Banco de imagens gratuito (Mixkit) | `src/assets/media/`, `public/media/` |
| Clientes e números do painel | Gerados automaticamente para demonstração | `src/data/demo.ts` |
| Cores e fontes do site | Provisórias (vinho/rosé/champanhe) | `src/app/globals.css`, `docs/DESIGN_SYSTEM.md` |

---

## 5. O que ainda não existe (entra na entrega final)

| Hoje no protótipo | Na versão final |
|---|---|
| Dados guardados só no navegador (`localStorage`); um agendamento feito num celular não aparece no painel de outro aparelho | Banco de dados no servidor, para a agenda ser a mesma para cliente e estúdio |
| Login simulado (qualquer e-mail e senha) | Login real com senha para a Administradora e as profissionais |
| Endereço `studio-laudiceia-santos.vercel.app` | Domínio próprio (ex.: `studiolaudiceiasantos.com.br`) no nome da cliente |
| Arquivo de lembrete gerado na hora | Arquivo servido por um endereço fixo, para ser baixado de novo pelo link do evento (previsto no README) |
| Conteúdo de exemplo | Fotos, equipe, serviços e preços reais do estúdio |

**Fora do escopo atual (não prometer):** lembrete por WhatsApp/SMS/e-mail, pagamento on-line ou sinal pelo site, integração automática com a Fresha ou o Instagram.
