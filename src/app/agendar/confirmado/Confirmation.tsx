"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AddToCalendar } from "@/components/calendar/AddToCalendar";
import { business } from "@/data/demo";
import { eventFor } from "@/lib/appointmentEvent";
import { useDemoState } from "@/lib/store";
import { proById, serviceById } from "@/lib/slots";
import { brl, fmtDate, fmtLong } from "@/lib/time";

export function Confirmation() {
  const params = useSearchParams();
  const id = params.get("id");
  const state = useDemoState();
  if (!state) return <p className="text-muted">Carregando…</p>;

  const appt = state.appointments.find((a) => a.id === id);
  if (!appt) {
    return (
      <div className="card p-6">
        <h1 className="font-serif text-3xl font-semibold text-primary-dark">Agendamento não encontrado</h1>
        <p className="mt-2 text-muted">Ele pode ter sido feito em outro navegador.</p>
        <Link href="/agendar" className="btn-primary mt-6">Fazer um agendamento</Link>
      </div>
    );
  }
  const service = serviceById(appt.serviceId);
  const pro = proById(appt.professionalId);
  const patient = state.patients.find((p) => p.id === appt.patientId);

  const rows: [string, string][] = [
    ["Serviço", appt.childName ? `${service.name} · ${appt.childName}` : service.name],
    ["Profissional", pro.name],
    ["Data", `${fmtDate(appt.date)} (${fmtLong(appt.date).split(",")[0]})`],
    ["Horário", `${appt.start} · ${service.durationMin} min`],
    ["Valor", `a partir de ${brl(service.price)}`],
    ["Endereço", business.fullAddress],
  ];

  return (
    <div>
      <div aria-hidden="true" className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-dark text-2xl text-white">✓</div>
      <h1 className="mt-4 font-serif text-4xl font-semibold text-primary-dark">Horário confirmado</h1>
      <p className="mt-2 text-muted">
        {patient ? `${patient.name.split(" ")[0]}, ` : ""}te esperamos! Falta só um passo: salvar o lembrete no seu celular.
      </p>

      <dl className="card mt-6 divide-y divide-line">
        {rows.map(([k, v]) => (
          <div key={k} className="grid grid-cols-[110px_1fr] gap-3 px-5 py-3 text-sm">
            <dt className="text-muted">{k}</dt>
            <dd className="font-medium">{v}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-6">
        <AddToCalendar event={eventFor(appt)} />
      </div>

      <section aria-labelledby="t-remarcar" className="card mt-6 p-5">
        <h2 id="t-remarcar" className="font-semibold text-ink">Precisa remarcar ou cancelar?</h2>
        <p className="mt-1 text-sm text-muted">
          O link também fica dentro do evento no seu calendário. Remarque até 2 horas antes, sem precisar ligar.
        </p>
        <Link href={`/agendar/gerenciar?id=${encodeURIComponent(appt.id)}`} className="btn-outline btn-sm mt-4 min-h-11">
          Remarcar ou cancelar
        </Link>
      </section>

      <Link href="/" className="btn-ghost mt-6">← Voltar ao início</Link>
    </div>
  );
}
