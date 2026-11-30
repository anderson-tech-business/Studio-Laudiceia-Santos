/**
 * ============================================================
 *  DADOS DO MODELO DEMONSTRATIVO — Studio Laudiceia Santos
 * ============================================================
 *  Este é o ÚNICO arquivo com dados ilustrativos do projeto.
 *  Para a versão final, troque aqui: profissionais, preços,
 *  depoimentos, horários e o gerador de histórico fictício.
 *
 *  Dados reais (públicos, listagem Fresha / Google Maps):
 *  nome, endereço, telefone, horário de funcionamento e o
 *  posicionamento "cortes feminino/masculino/infantil/beleza
 *  em geral". Todo o resto é ilustrativo.
 * ============================================================
 */
import type { Appointment, DemoState, Origin, Patient, Payment, Professional, Service, Status } from "@/lib/types";
import { shift, toHHMM, toMin, weekday } from "@/lib/time";

/* ---------------------------------------------------------------
 * 1. Dados reais do negócio
 * ------------------------------------------------------------- */
export const business = {
  name: "Studio Laudiceia Santos",
  shortName: "Studio Laudiceia",
  tagline: "Cortes feminino, masculino e infantil · beleza em geral",
  street: "Rua Harry Dannenberg, 405",
  neighborhood: "Vila Carmosina, Itaquera",
  city: "São Paulo",
  state: "SP",
  zip: "08270-010",
  fullAddress: "Rua Harry Dannenberg, 405 – Vila Carmosina, Itaquera, São Paulo – SP, 08270-010",
  phone: "(11) 95705-2602",
  phoneE164: "+5511957052602",
  /** Domínio sugerido para a versão final (ainda não registrado) */
  site: "https://studiolaudiceiasantos.com.br",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Rua+Harry+Dannenberg,+405+-+Vila+Carmosina,+S%C3%A3o+Paulo+-+SP,+08270-010&output=embed",
  mapsUrl: "https://www.google.com/maps/place/?q=place_id:ChIJb0W_PQVnzpQRB_hSwlLGDNo",
  geo: { lat: -23.555466, lng: -46.463875 },
};

/* ---------------------------------------------------------------
 * 2. Profissionais (ilustrativo — confirmar equipe com o salão)
 * ------------------------------------------------------------- */
export const professionals: Professional[] = [
  {
    id: "laudiceia",
    name: "Laudiceia Santos",
    role: "Cabeleireira · fundadora",
    bio: "Cortes, cor e química com atenção ao formato do rosto e à rotina de cada cliente. Atende mulheres, homens e crianças.",
    serviceIds: ["corte-feminino", "escova", "hidratacao", "coloracao", "retoque-raiz", "progressiva", "corte-masculino", "corte-infantil"],
    color: "#7A2E48",
  },
  {
    id: "rafael",
    name: "Rafael Costa",
    role: "Cabeleireiro e barbeiro",
    bio: "Cortes masculinos e infantis, degradê e barba na navalha.",
    serviceIds: ["corte-masculino", "barba", "corte-barba", "corte-infantil"],
    color: "#2F5E6B",
  },
  {
    id: "priscila",
    name: "Priscila Lima",
    role: "Manicure e maquiadora",
    bio: "Mãos, pés, sobrancelha e maquiagem para festas e eventos.",
    serviceIds: ["manicure", "pedicure", "pe-mao", "sobrancelha", "maquiagem"],
    color: "#8A6A2E",
  },
];

/** Profissional destacada na landing ("Quem atende") */
export const featuredProfessional = { professionalId: "laudiceia" };

/* ---------------------------------------------------------------
 * 3. Serviços e preços (ilustrativo)
 * ------------------------------------------------------------- */
export const services: Service[] = [
  // Feminino
  { id: "corte-feminino", name: "Corte feminino", category: "feminino", durationMin: 60, price: 70, bookable: true, description: "Lavagem, corte e finalização. Do repicado ao chanel." },
  { id: "escova", name: "Escova", category: "feminino", durationMin: 45, price: 50, bookable: true, description: "Lisa, modelada ou com cachos de babyliss." },
  { id: "hidratacao", name: "Hidratação", category: "feminino", durationMin: 60, price: 70, bookable: true, description: "Tratamento para brilho e maciez, com escova inclusa." },
  { id: "coloracao", name: "Coloração", category: "feminino", durationMin: 120, price: 150, bookable: true, description: "Cor completa, cobertura de brancos ou mudança de tom." },
  { id: "retoque-raiz", name: "Retoque de raiz", category: "feminino", durationMin: 90, price: 110, bookable: true, description: "Manutenção da cor na raiz, cerca de 30 dias depois." },
  { id: "progressiva", name: "Progressiva", category: "feminino", durationMin: 180, price: 220, bookable: true, description: "Alisamento e redução de volume. Valor varia com o comprimento." },
  // Masculino
  { id: "corte-masculino", name: "Corte masculino", category: "masculino", durationMin: 30, price: 40, bookable: true, description: "Social, degradê ou na tesoura, com acabamento." },
  { id: "barba", name: "Barba", category: "masculino", durationMin: 30, price: 30, bookable: true, description: "Desenho e acabamento com toalha quente." },
  { id: "corte-barba", name: "Corte + barba", category: "masculino", durationMin: 60, price: 65, bookable: true, description: "Combo completo com desconto." },
  // Infantil
  { id: "corte-infantil", name: "Corte infantil", category: "infantil", durationMin: 30, price: 35, bookable: true, description: "Para crianças até 12 anos, com calma e paciência." },
  // Beleza em geral
  { id: "manicure", name: "Manicure", category: "beleza", durationMin: 45, price: 30, bookable: true, description: "Cutilagem e esmaltação." },
  { id: "pedicure", name: "Pedicure", category: "beleza", durationMin: 45, price: 35, bookable: true, description: "Cutilagem, lixa e esmaltação." },
  { id: "pe-mao", name: "Pé e mão", category: "beleza", durationMin: 90, price: 60, bookable: true, description: "Manicure e pedicure no mesmo horário." },
  { id: "sobrancelha", name: "Design de sobrancelha", category: "beleza", durationMin: 30, price: 30, bookable: true, description: "Com pinça ou cera, respeitando o desenho natural." },
  { id: "maquiagem", name: "Maquiagem", category: "beleza", durationMin: 60, price: 120, bookable: true, description: "Social, festas e formaturas." },
];

/* ---------------------------------------------------------------
 * 4. Expediente (público na listagem do salão)
 *    0 = domingo ... 6 = sábado. Intervalos em "HH:mm".
 * ------------------------------------------------------------- */
export const workingHours: Record<number, [string, string][]> = {
  0: [],
  1: [],
  2: [["10:00", "19:00"]],
  3: [["10:00", "19:00"]],
  4: [["10:00", "19:00"]],
  5: [["10:00", "19:00"]],
  6: [["10:00", "19:00"]],
};

export const hoursLabel = [
  { days: "Terça a sábado", hours: "10h às 19h" },
  { days: "Domingo e segunda", hours: "Fechado" },
];

/** Intervalo entre horários oferecidos no agendamento (min) */
export const slotStepMin = 30;
/** Quantos dias à frente a cliente pode agendar */
export const bookingWindowDays = 60;
/** Antecedência mínima (h) para a cliente remarcar ou cancelar sozinha */
export const selfServiceMinNoticeH = 2;

/* ---------------------------------------------------------------
 * 5. Depoimentos (EXEMPLOS — não são avaliações reais)
 * ------------------------------------------------------------- */
export const testimonials = [
  { name: "Juliana", procedure: "Coloração", text: "A cor ficou exatamente como eu pedi. E o lembrete apareceu no meu celular um dia antes, nem precisei anotar." },
  { name: "Marcos", procedure: "Corte + barba", text: "Marquei pelo link na hora do almoço, sem esperar ninguém responder. Cheguei e já fui atendido." },
  { name: "Cláudia", procedure: "Corte infantil", text: "Meu filho tem medo de cortar cabelo e foram super pacientes. Agora ele pede pra voltar." },
  { name: "Fernanda", procedure: "Pé e mão", text: "Precisei remarcar e fiz sozinha pelo link. O horário novo já atualizou na minha agenda." },
];

/* ---------------------------------------------------------------
 * 6. Perguntas frequentes (texto ilustrativo, revisar com o salão)
 * ------------------------------------------------------------- */
export const faq = [
  {
    q: "Como recebo o lembrete do meu horário?",
    a: "Depois de agendar, toque em “Adicionar ao meu calendário”. O horário entra no Calendário do iPhone ou na agenda do Android com os lembretes que você escolher (por exemplo, 1 dia e 3 horas antes). Quem avisa é o seu próprio celular, sem mensagens.",
  },
  {
    q: "Posso remarcar ou cancelar pelo celular?",
    a: "Sim. O evento no seu calendário traz o link “Remarcar ou cancelar”. É só abrir, escolher outro horário livre e baixar o lembrete atualizado. Pedimos até 2 horas de antecedência.",
  },
  {
    q: "Atendem crianças?",
    a: "Sim, cortes infantis para crianças até 12 anos. Na hora de agendar, informe o nome da criança.",
  },
  {
    q: "O preço da progressiva e da coloração muda?",
    a: "Os valores são a partir de. O preço final depende do comprimento e do volume do cabelo, e é combinado antes de começar.",
  },
  {
    q: "Quais formas de pagamento vocês aceitam?",
    a: "Pix, cartão de crédito, cartão de débito e dinheiro.",
  },
  {
    q: "Preciso chegar antes?",
    a: "Chegue com 5 a 10 minutos de antecedência. Atrasos acima de 15 minutos podem exigir remarcação para não atrasar a próxima cliente.",
  },
];

/* ---------------------------------------------------------------
 * 7. Rótulos
 * ------------------------------------------------------------- */
export const statusLabels: Record<Status, string> = {
  confirmado: "Confirmado",
  concluido: "Concluído",
  cancelado: "Cancelado",
  faltou: "Faltou",
  retorno: "Retoque",
};

export const originLabels: Record<Origin, string> = {
  site: "Link de agendamento",
  instagram: "Instagram",
  google: "Google",
};

export const paymentLabels: Record<Payment, string> = {
  pix: "Pix",
  credito: "Cartão de crédito",
  debito: "Cartão de débito",
  dinheiro: "Dinheiro",
};

/* ---------------------------------------------------------------
 * 8. Clientes fictícios (mulheres, homens e responsáveis por crianças)
 * ------------------------------------------------------------- */
const firstNames = [
  "Ana", "Beatriz", "Carla", "Daniela", "Eduarda", "Fabiana", "Gabriela", "Helena", "Isabela", "Jéssica",
  "Karina", "Larissa", "Mariana", "Natália", "Priscila", "Rafaela", "Sabrina", "Tatiane", "Vanessa", "Yasmin",
  "Lucas", "Mateus", "Gabriel", "Thiago", "Bruno", "Felipe", "Rodrigo", "Diego", "André", "Leandro",
  "Adriana", "Bruna", "Camila", "Débora", "Elaine", "Flávia", "Giovana", "Ingrid", "Juliana", "Kelly",
  "Letícia", "Michele", "Paula", "Renata", "Simone", "Talita", "Viviane", "Aline", "Bianca", "Cristiane",
  "Marcos", "Paulo", "Ricardo", "Vinícius", "Caio", "Fernanda", "Gisele", "Jaqueline", "Luana", "Patrícia",
  "Roberta", "Sandra", "Thaís", "Valéria", "Amanda", "Carolina", "Lívia", "Monique", "Raquel", "Stefany",
];
const lastNames = [
  "Silva", "Santos", "Oliveira", "Souza", "Lima", "Pereira", "Ferreira", "Costa", "Rodrigues", "Almeida",
  "Nascimento", "Carvalho", "Gomes", "Martins", "Araújo", "Ribeiro", "Barbosa", "Rocha", "Dias", "Moreira",
];

/* ---------------------------------------------------------------
 * 9. Gerador determinístico de histórico (seed fixa)
 * ------------------------------------------------------------- */
export const seedConfig = {
  seed: 20261130,
  pastDays: 182,
  futureDays: 21,
  patientCount: 70,
  noShowRate: 0.06,
  cancelRate: 0.05,
  /** Ocupação média por profissional (chance de ocupar um horário livre) */
  occupancy: { laudiceia: 0.55, rafael: 0.6, priscila: 0.45 } as Record<string, number>,
  /** Peso de cada serviço no sorteio, por profissional */
  serviceMix: {
    laudiceia: { "corte-feminino": 4, escova: 3, hidratacao: 1.5, coloracao: 2.5, progressiva: 1, "corte-infantil": 1 },
    rafael: { "corte-masculino": 5, "corte-barba": 3, barba: 1.5, "corte-infantil": 2 },
    priscila: { "pe-mao": 3, manicure: 4, pedicure: 2, sobrancelha: 3, maquiagem: 0.7 },
  } as Record<string, Record<string, number>>,
  origins: { site: 0.5, instagram: 0.35, google: 0.15 } as Record<Origin, number>,
  payments: { pix: 0.5, credito: 0.25, debito: 0.15, dinheiro: 0.1 } as Record<Payment, number>,
};

function mulberry32(a: number) {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function weighted<T extends string>(rand: () => number, weights: Record<T, number>): T {
  const entries = Object.entries(weights) as [T, number][];
  const total = entries.reduce((s, [, w]) => s + w, 0);
  let r = rand() * total;
  for (const [k, w] of entries) {
    r -= w;
    if (r <= 0) return k;
  }
  return entries[entries.length - 1][0];
}

const slug = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export function generateDemoState(today: string): DemoState {
  const cfg = seedConfig;
  const rand = mulberry32(cfg.seed);
  const svc = Object.fromEntries(services.map((s) => [s.id, s]));

  // Clientes
  const patients: Patient[] = firstNames.slice(0, cfg.patientCount).map((first, i) => {
    const last = lastNames[Math.floor(rand() * lastNames.length)];
    const year = 1970 + Math.floor(rand() * 36);
    const month = 1 + Math.floor(rand() * 12);
    const day = 1 + Math.floor(rand() * 28);
    const phone = `(11) 9${8000 + Math.floor(rand() * 1999)}-${String(1000 + Math.floor(rand() * 8999))}`;
    return {
      id: `p${i + 1}`,
      name: `${first} ${last}`,
      email: `${slug(first)}.${slug(last)}${i + 1}@exemplo.com`,
      phone,
      birthDate: `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`,
    };
  });
  // Cada cliente "chega" ao salão em um dia diferente (para existir novos x recorrentes)
  const joinDay = patients.map((_, i) => (i < 20 ? 0 : Math.floor(((i - 20) / (cfg.patientCount - 20)) * cfg.pastDays)));

  const appointments: Appointment[] = [];
  const retoquesPorDia: Record<string, string[]> = {};
  let seq = 0;

  const start = shift(today, -cfg.pastDays);
  for (let offset = 0; offset <= cfg.pastDays + cfg.futureDays; offset++) {
    const date = shift(start, offset);
    const segments = workingHours[weekday(date)];
    if (!segments.length) continue;
    const isPast = date < today;
    const isToday = date === today;
    // Agenda futura fica menos cheia quanto mais distante
    const futureFactor = isPast || isToday ? 1 : Math.max(0.25, 1 - (offset - cfg.pastDays) / (cfg.futureDays + 4));
    // Sábado é o dia mais cheio
    const dayFactor = weekday(date) === 6 ? 1.25 : 1;

    for (const pro of professionals) {
      const busy: [number, number][] = [];
      const fits = (s: number, e: number) => busy.every(([bs, be]) => e <= bs || s >= be);
      const pickPatient = () => {
        const pool = patients.filter((_, i) => joinDay[i] <= offset);
        return pool[Math.floor(rand() * pool.length)].id;
      };
      const push = (serviceId: string, startMin: number, patientId: string) => {
        const s = svc[serviceId];
        busy.push([startMin, startMin + s.durationMin]);
        let status: Status = "confirmado";
        if (isPast) {
          const r = rand();
          status = r < cfg.noShowRate ? "faltou" : r < cfg.noShowRate + cfg.cancelRate ? "cancelado" : "concluido";
        } else if (rand() < 0.03) {
          status = "cancelado";
        }
        if (serviceId === "retoque-raiz" && !isPast) status = status === "cancelado" ? status : "retorno";
        const a: Appointment = {
          id: `a${++seq}`,
          patientId,
          serviceId,
          professionalId: pro.id,
          date,
          start: toHHMM(startMin),
          status,
          origin: weighted(rand, cfg.origins),
        };
        if (status === "concluido") {
          a.paidAmount = s.price;
          a.payment = weighted(rand, cfg.payments);
        }
        appointments.push(a);
        if (serviceId === "coloracao" && status === "concluido" && rand() < 0.7) {
          let ret = shift(date, 30);
          while (!workingHours[weekday(ret)].length) ret = shift(ret, 1);
          (retoquesPorDia[ret] ??= []).push(patientId);
        }
      };

      // Retoques de raiz vêm primeiro na agenda da Laudiceia
      if (pro.id === "laudiceia") {
        for (const patientId of retoquesPorDia[date] ?? []) {
          for (const [a, b] of segments) {
            let placed = false;
            for (let m = toMin(b) - 90; m >= toMin(a); m -= 30) {
              if (fits(m, m + 90)) {
                push("retoque-raiz", m, patientId);
                placed = true;
                break;
              }
            }
            if (placed) break;
          }
        }
      }

      for (const [a, b] of segments) {
        let m = toMin(a);
        const end = toMin(b);
        while (m < end) {
          if (rand() < cfg.occupancy[pro.id] * futureFactor * dayFactor) {
            const serviceId = weighted(rand, cfg.serviceMix[pro.id]);
            const dur = svc[serviceId].durationMin;
            if (m + dur <= end && fits(m, m + dur)) {
              push(serviceId, m, pickPatient());
              m += Math.ceil(dur / 30) * 30;
              continue;
            }
          }
          m += 30;
        }
      }
    }
  }
  return { patients, appointments, blocks: [] };
}

/* ---------------------------------------------------------------
 * 10. Imagens e vídeo (ILUSTRATIVOS — banco de imagens)
 *     Substituir por fotos e vídeos reais do salão (Instagram).
 *     Origem: vídeos da Mixkit (Licença gratuita Mixkit: uso
 *     comercial sem atribuição). As fotos são quadros extraídos
 *     desses mesmos vídeos. Ids Mixkit: 49556 (topo), 14336
 *     (lavatório), 16979 e 17030 (coloração), 16031, 49339,
 *     7661, 16044, 36905, 40541, 40592, 33481, 49340.
 *     Regra do projeto: sem fotos de antes e depois e sem rostos
 *     de banco de imagem no lugar de profissionais ou clientes reais.
 * ------------------------------------------------------------- */
import corteFemininoImg from "@/assets/media/corte-feminino.jpg";
import corteMasculinoImg from "@/assets/media/corte-masculino.jpg";
import corteInfantilImg from "@/assets/media/corte-infantil.jpg";
import coloracaoImg from "@/assets/media/coloracao.jpg";
import escovaImg from "@/assets/media/escova.jpg";
import manicureImg from "@/assets/media/manicure.jpg";
import maquiagemImg from "@/assets/media/maquiagem.jpg";
import destaqueImg from "@/assets/media/destaque.jpg";
import detalheImg from "@/assets/media/detalhe.jpg";
import heroPoster from "@/assets/media/hero-poster.jpg";
import cuidadoPoster from "@/assets/media/cuidado-poster.jpg";
import chamadaPoster from "@/assets/media/chamada-poster.jpg";
import bgSala from "@/assets/media/bg-sala.jpg";
import bgEspelho from "@/assets/media/bg-espelho.jpg";
import bgRecepcao from "@/assets/media/bg-recepcao.jpg";

type Img = { src: typeof destaqueImg; alt: string };

export const media = {
  destaque: { src: destaqueImg, alt: "Cliente de olhos fechados enquanto a cabeleireira modela o cabelo" } as Img,
  detalhe: { src: detalheImg, alt: "Cabelo curto sendo penteado com escova antes do corte" } as Img,
  categories: {
    feminino: { src: corteFemininoImg, alt: "Cliente de cabelo longo e molhado sentada na cadeira do salão" },
    masculino: { src: corteMasculinoImg, alt: "Cabeleireira cortando cabelo masculino com pente e tesoura" },
    infantil: { src: corteInfantilImg, alt: "Menino loiro tendo o cabelo cortado com calma" },
    beleza: { src: manicureImg, alt: "Manicure cuidando das unhas de uma cliente ao lado de esmaltes" },
  } as Record<string, Img>,
  services: {
    "corte-feminino": { src: corteFemininoImg, alt: "Cliente de cabelo longo e molhado sentada na cadeira do salão" },
    escova: { src: escovaImg, alt: "Cabelo sendo modelado com babyliss" },
    coloracao: { src: coloracaoImg, alt: "Cabeleireira de luvas aplicando tinta com pincel em mechas" },
    "corte-masculino": { src: corteMasculinoImg, alt: "Cabeleireira cortando cabelo masculino com pente e tesoura" },
    "corte-infantil": { src: corteInfantilImg, alt: "Menino loiro tendo o cabelo cortado com calma" },
    manicure: { src: manicureImg, alt: "Manicure cuidando das unhas de uma cliente ao lado de esmaltes" },
    maquiagem: { src: maquiagemImg, alt: "Maquiadora aplicando pó com pincel no rosto da cliente" },
  } as Record<string, Img>,
  /** Fundos (decorativos: sem texto alternativo) */
  backgrounds: { sala: bgSala, espelho: bgEspelho, recepcao: bgRecepcao },
  videos: {
    // Codificado com quadro-chave a cada 4 quadros para acompanhar a rolagem
    hero: { src: "/media/hero-scrub.mp4", mobileSrc: "/media/hero-scrub-mobile.mp4", poster: heroPoster },
    cuidado: {
      src: "/media/cuidado.mp4",
      poster: cuidadoPoster,
      label: "Vídeo ilustrativo: cabeleireira lavando o cabelo de um cliente no lavatório",
    },
    chamada: {
      src: "/media/chamada.mp4",
      poster: chamadaPoster,
      label: "Vídeo ilustrativo: aplicação de coloração com pincel",
    },
  },
};
