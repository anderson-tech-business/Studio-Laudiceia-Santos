# Studio Laudiceia Santos — Modelo demonstrativo

Landing page + agenda online para o **Studio Laudiceia Santos** (salão feminino, masculino e infantil · Vila Carmosina, Itaquera – SP), no mesmo modelo usado na Elo Beleza. **Sem backend**: dados mock + `localStorage`.

**No ar:** https://studio-laudiceia-santos.vercel.app

**Diferença principal:** não há lembretes por WhatsApp. O lembrete é um **evento no calendário do próprio celular da cliente**, com alarmes que ela escolhe.

## Rodar

```bash
npm install
npm run dev
```

## Rotas

| Rota | Conteúdo |
| --- | --- |
| `/` | Landing page |
| `/agendar` | Agendamento em 5 passos (aceita `?categoria=masculino` ou `?servico=escova`) |
| `/agendar/confirmado` | Confirmação + **salvar lembrete no celular** |
| `/agendar/gerenciar` | Cliente remarca ou cancela sozinha (link vai dentro do evento do calendário; também busca pelo celular) |
| `/admin` | Login simulado (qualquer senha) — Administradora ou Profissional |
| `/admin/agenda` | Agenda Dia / Semana / Mês |
| `/admin/dashboard` | Indicadores + "clientes para chamar de volta" |
| `/admin/clientes` | Clientes e histórico |
| `/privacidade` | Política de Privacidade (modelo) |

## Como funciona o lembrete no calendário

Código em `src/lib/calendar.ts` e `src/components/calendar/AddToCalendar.tsx`.

1. Na confirmação, a cliente escolhe quando quer o aviso: 1 dia, 3 h, 1 h ou 30 min antes (padrão: 1 dia + 3 h).
2. O botão se adapta ao aparelho: **iPhone** → "Salvar no Calendário do iPhone"; **Android** → "Salvar na agenda do celular"; computador → baixar.
3. É gerado um arquivo `.ics` (iCalendar, RFC 5545) com um `VALARM` por lembrete escolhido, endereço, coordenadas e o **link de remarcar/cancelar**.
4. **Remarcou?** O novo arquivo tem o mesmo `UID` e `SEQUENCE` maior → o calendário substitui o evento, não duplica.
5. **Cancelou?** Arquivo com `METHOD:CANCEL` / `STATUS:CANCELLED` para tirar o evento da agenda (e instrução para apagar manualmente, se o app não remover).
6. Alternativa "Abrir no Google Agenda" (o Google ignora os alarmes do link e usa a notificação padrão da agenda da cliente — avisado na tela).

Antecedência mínima para a cliente mexer sozinha: `selfServiceMinNoticeH` (2 h) em `src/data/demo.ts`.

**Na versão com backend:** servir o `.ics` por uma rota (`/api/agendamento/[id].ics`) para o arquivo poder ser baixado de novo pelo link do evento, e opcionalmente um feed `webcal://` por cliente para as remarcações atualizarem sozinhas.

## Onde trocar os dados

- **Todos os dados ilustrativos**: `src/data/demo.ts` (equipe, serviços, preços, depoimentos, FAQ, gerador de histórico).
- **Dados reais usados** (listagem pública na Fresha/Google Maps): nome, endereço, telefone (11) 95705-2602, horário ter–sáb 10h–19h e o posicionamento "cortes feminino/masculino/infantil/beleza em geral".
- **A confirmar com o salão**: equipe (Rafael e Priscila são fictícios), tabela de preços, Instagram, logo e cores.
- **Cores e fontes**: `src/app/globals.css` e `src/app/layout.tsx`. Paleta **provisória** (vinho/rosé/champanhe) — ver `docs/DESIGN_SYSTEM.md`.

O botão "Restaurar demo" na área interna apaga os agendamentos criados no navegador.

## Imagens e vídeo

Todas as mídias são **ilustrativas**, vindas de vídeos da [Mixkit](https://mixkit.co) (Licença gratuita Mixkit — uso comercial sem atribuição). As fotos são quadros extraídos desses vídeos; os ids estão em `src/data/demo.ts` (seção 10). Substituir por fotos reais do salão em `src/assets/media/` e `public/media/`.
