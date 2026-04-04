export type BusLine = { id: string; name: string; dest: string; uteis: string[]; sab: string[]; dom: string[] };
export type DayType = "uteis" | "sab" | "dom";
export type DayInfo = {
  date: Date; isoDate: string; type: DayType; isHoliday: boolean;
  holidayName?: string; shortLabel: string; displayLabel: string;
};

export const lineColors = [
  "#E53935","#FB8C00","#FDD835","#43A047","#00897B","#1E88E5","#5E35B1","#D81B60","#6D4C41",
  "#00ACC1","#7CB342","#F4511E","#8E24AA","#3949AB","#C0CA33","#FF7043","#546E7A","#FFB300"
];

export const busLines: BusLine[] = [
  { id:"9540", name:"Linha 9540", dest:"Rio Acima",
    uteis:["04:05","05:10","06:10","06:20","07:20","08:30","09:40","10:50","12:00","12:45","14:10","15:40","16:35","17:50","18:45","20:00","21:15","22:10","23:10"],
    sab:["05:00","06:00","07:10","08:20","09:30","10:40","12:05","13:10","14:20","15:30","16:40","18:00","19:15","20:30","21:40"],
    dom:["06:00","07:10","08:20","09:30","10:40","12:05","13:10","14:20","15:30","16:40","18:00","19:15","20:30","21:40"] },
  { id:"1025", name:"Linha 1025", dest:"Pedra Vermelha / Colinas", uteis:["06:00","07:00","10:30","13:00","15:00","18:35"], sab:["07:00","12:00","16:00"], dom:[] },
  { id:"1019", name:"Linha 1019", dest:"Pedreira", uteis:["05:20","06:20","07:10","09:30","10:50","11:40","12:20","13:30","15:15","16:30","17:45","18:45","20:00","23:00"], sab:["07:10","09:00","12:30","15:00","18:30"], dom:["07:10","09:00","12:30","15:00","18:30"] },
  { id:"1018", name:"Linha 1018", dest:"Prainha", uteis:["06:30","07:30","10:30","11:30","12:30","13:30","14:30","15:30","16:30","17:30","18:30","19:30","21:15"], sab:[], dom:[] },
  { id:"1017", name:"Linha 1017", dest:"Caceia", uteis:["05:30","07:10","08:10","09:30","11:45","12:00","13:00","15:00","17:15","18:45","20:00","21:30","23:00"], sab:["05:30","07:10","10:00","12:00","14:00","17:00","18:20"], dom:["05:30","07:10","10:00","12:00","14:00","17:00","18:20"] },
  { id:"1016", name:"Linha 1016", dest:"Barreiro", uteis:["06:00","07:45","09:30","11:45","12:45","14:00","16:00","18:45","23:00"], sab:["09:00","12:00","15:00"], dom:["09:00","12:00","15:00"] },
  { id:"1014", name:"Linha 1014", dest:"Hortolândia", uteis:["05:40","06:50","08:00","10:00","11:00","12:00","13:00","14:00","16:00","17:00","18:00","19:00","20:00","21:30","23:00"], sab:["07:00","09:00","11:00","12:00","13:00","15:00","17:00","19:30"], dom:["07:00","09:00","11:00","12:00","13:00","15:00","17:00","19:30"] },
  { id:"1013", name:"Linha 1013", dest:"Capoavinha", uteis:["05:50","06:45","08:30","10:50","11:45","13:10","15:15","16:55","17:40","19:15","21:00","23:00"], sab:["08:00","10:00","12:00","14:00","17:00","19:00"], dom:["08:00","10:00","12:00","14:00","17:00","19:00"] },
  { id:"1012", name:"Linha 1012", dest:"Terra Preta", uteis:["04:30","05:00","05:00","05:15","05:30","05:45","06:00","06:15","06:30","06:45","07:00","07:15","07:30","07:45","08:00","08:30","09:00","09:30","10:00","10:30","11:00","11:30","12:00","12:30","13:00","13:30","14:00","14:30","15:00","15:30","16:00","16:30","17:00","17:15","17:30","17:45","18:00","18:15","18:30","18:45","19:00","19:30","20:00","20:30","21:15","22:30","23:00"], sab:["05:30","06:00","06:00","06:45","07:25","08:05","08:45","09:25","10:05","10:45","11:45","12:25","13:05","13:55","14:25","15:05","15:45","16:25","17:05","18:05","19:10","20:10","20:35","21:20","22:00"], dom:["05:30","06:00","06:00","06:45","07:25","08:05","08:45","09:25","10:05","10:45","11:45","12:25","13:05","13:55","14:25","15:05","15:45","16:25","17:05","18:05","19:10","20:10","20:35","21:20","22:00"] },
  { id:"1011", name:"Linha 1011", dest:"Mato Dentro", uteis:["05:20","06:00","06:50","08:10","10:15","11:20","12:15","14:00","15:20","16:30","17:20","18:00","19:30","20:30","22:00","23:00"], sab:["05:30","07:00","09:00","10:15","12:30","14:00","16:00","18:40","20:00"], dom:["05:30","07:00","09:00","10:15","12:30","14:00","16:00","18:40","20:00"] },
  { id:"1009", name:"Linha 1009", dest:"Petrópolis / Sausalito", uteis:["05:10","05:50","07:05","07:45","09:50","11:30","13:40","15:30","16:30","17:00","17:30","18:20","20:05","21:30","22:50","23:00"], sab:["05:30","07:05","08:45","11:40","13:40","15:15","17:30","18:40","19:20","20:45"], dom:["05:30","07:05","08:45","11:40","13:40","15:15","17:30","18:40","19:20","20:45"] },
  { id:"1008", name:"Linha 1008", dest:"Petrópolis / Alpes", uteis:["05:05","06:00","06:30","06:45","07:10","07:35","08:30","09:50","10:50","11:45","12:45","13:45","14:45","15:30","16:00","16:40","17:30","18:15","18:45","19:45","20:30","21:30","22:30","22:50","23:00"], sab:["06:00","07:35","08:50","10:15","11:20","12:45","14:10","15:00","16:20","17:30","18:30","19:50","20:40"], dom:["06:00","07:35","08:50","10:15","11:20","12:45","14:10","15:00","16:20","17:30","18:30","19:50","20:40"] },
  { id:"1007", name:"Linha 1007", dest:"Marmelo", uteis:["05:00","07:00","10:00","12:00","14:10","16:40","19:20","21:15","23:10"], sab:["05:00","09:30","12:30","14:30","19:00"], dom:["05:00","09:30","14:30","19:00"] },
  { id:"1005", name:"Linha 1005", dest:"Guavirutuva", uteis:["05:00","06:30","09:00","11:05","12:00","14:10","15:45","16:30","17:45","19:30","21:15","23:10"], sab:["07:00","11:30","17:00"], dom:["07:00","11:30","17:00"] },
  { id:"1004", name:"Linha 1004", dest:"Remédio", uteis:["05:45","08:00","11:50","12:45","14:10","16:30","17:30","18:45","21:15","23:10"], sab:["05:45","08:00","11:00","17:00","21:40"], dom:["08:00","11:00","17:00","21:40"] },
  { id:"1003", name:"Linha 1003", dest:"São Vicente", uteis:["05:50","07:10","10:30","11:40","13:00","16:00","18:45","20:10","21:30","23:10"], sab:["06:30","08:00","13:00","16:00"], dom:["06:30","08:00","13:00","16:00"] },
  { id:"1002", name:"Linha 1002", dest:"Pq. Náutico", uteis:["05:20","06:40","15:30","18:30"], sab:[], dom:[] },
  { id:"1001", name:"Linha 1001", dest:"SABESP", uteis:["04:30","05:00","06:00","07:00","08:00","09:00","10:00","11:00","12:00","13:00","14:10","15:00","16:00","17:00","18:10","19:10","20:30","21:15","23:15"], sab:["06:00","07:00","08:00","09:00","10:00","11:00","12:00","13:00","14:00","15:00","16:00","17:00","18:00","19:00","20:00","22:00"], dom:["06:00","07:00","08:00","09:00","10:00","11:00","12:00","13:00","14:00","15:00","16:00","17:00","18:00","19:00","20:00","22:00"] }
];

export const feriadosMunicipais = ["2026-01-01","2026-02-16","2026-02-17","2026-02-18","2026-03-27","2026-04-03","2026-04-21","2026-05-01","2026-06-04","2026-07-09","2026-09-07","2026-09-15","2026-10-12","2026-11-02","2026-11-15","2026-11-20","2026-12-24","2026-12-25","2026-12-31"];
export const nomesFeriados: Record<string,string> = { "2026-01-01":"Ano Novo","2026-02-16":"Carnaval","2026-02-17":"Carnaval","2026-02-18":"Quarta de Cinzas","2026-03-27":"Aniversário de Mairiporã","2026-04-03":"Paixão de Cristo","2026-04-21":"Tiradentes","2026-05-01":"Dia do Trabalho","2026-06-04":"Corpus Christi","2026-07-09":"Revolução Constitucionalista","2026-09-07":"Independência do Brasil","2026-09-15":"Dia da Padroeira","2026-10-12":"Nossa Senhora Aparecida","2026-11-02":"Finados","2026-11-15":"Proclamação da República","2026-11-20":"Dia da Consciência Negra","2026-12-24":"Véspera de Natal","2026-12-25":"Natal","2026-12-31":"Véspera de Ano Novo" };

const wd = ["Domingo","Segunda-feira","Terça-feira","Quarta-feira","Quinta-feira","Sexta-feira","Sábado"];
const mo = ["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];

export const toIsoDate = (d: Date) => `${d.getFullYear()}-${`${d.getMonth()+1}`.padStart(2,"0")}-${`${d.getDate()}`.padStart(2,"0")}`;
const formatLong = (d: Date) => `${wd[d.getDay()]}, ${d.getDate()} de ${mo[d.getMonth()]}`;
export const getScheduleByDay = (line: BusLine, type: DayType) => line[type];

export function findNextTime(schedule: string[], now: Date): string | null {
  const m = now.getHours()*60 + now.getMinutes();
  return schedule.find(t => { const [h,mm]=t.split(":").map(Number); return h*60+mm>=m; }) ?? schedule[0] ?? null;
}
export function getCountdown(time: string | null, now: Date): string {
  if (!time) return "Sem horários";
  const [h,m] = time.split(":").map(Number);
  const t = new Date(now); t.setHours(h,m,0,0); if (t < now) t.setDate(t.getDate()+1);
  const diff = Math.round((t.getTime()-now.getTime())/60000), hh=Math.floor(diff/60), mm=diff%60;
  return hh<=0 ? `${mm} min` : `${hh}h ${mm}min`;
}
export async function fetchNationalHolidayMap(year:number): Promise<Map<string,string>> {
  const r = await fetch(`https://date.nager.at/api/v3/PublicHolidays/${year}/BR`, { cache: "force-cache" });
  if (!r.ok) throw new Error("Falha ao carregar feriados nacionais");
  const data = await r.json() as Array<{date:string; localName:string}>;
  return new Map(data.map(x => [x.date, x.localName]));
}
export function detectDayInfo(date: Date, national: Map<string,string>): DayInfo {
  const iso = toIsoDate(date);
  const mun = feriadosMunicipais.includes(iso);
  const nat = national.get(iso);
  if (mun || nat) {
    const holidayName = nomesFeriados[iso] ?? nat ?? "Feriado";
    return { date, isoDate: iso, type:"dom", isHoliday:true, holidayName, shortLabel:`Feriado · ${holidayName}`, displayLabel:`Feriado · ${holidayName} · ${formatLong(date)}` };
  }
  const day = date.getDay();
  if (day===0) return { date, isoDate:iso, type:"dom", isHoliday:false, shortLabel:"Domingos e Feriados", displayLabel:`Domingo · ${formatLong(date)}` };
  if (day===6) return { date, isoDate:iso, type:"sab", isHoliday:false, shortLabel:"Sábados", displayLabel:`Sábado · ${formatLong(date)}` };
  return { date, isoDate:iso, type:"uteis", isHoliday:false, shortLabel:"Dias Úteis", displayLabel:`Dia Útil · ${formatLong(date)}` };
}
