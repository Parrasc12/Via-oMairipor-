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

export const busLines: BusLine[] = [];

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
