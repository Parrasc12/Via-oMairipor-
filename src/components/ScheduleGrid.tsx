import { getCountdown } from "@/lib/bus-data";
const isPast = (t: string, n: Date) => { const [h, m] = t.split(":").map(Number); return h * 60 + m < n.getHours() * 60 + n.getMinutes(); };
export function ScheduleGrid({ times, now, mode }: { times:string[]; now:Date; mode:"proximos"|"todos"; }) {
  const future = times.filter(t => !isPast(t, now));
  const visible = mode === "todos" ? times : future.length ? future : times.slice(-4);
  const next = times.find(t => !isPast(t, now));
  const fallback = mode === "proximos" && !future.length && times.length > 0;

  if (!times.length) {
    return <p className="rounded-2xl bg-white px-3 py-3 text-sm text-[#666] shadow-sm">Sem horários disponíveis.</p>;
  }

  return <div className="space-y-3">
    <div aria-label="Grade de horários" className="grid grid-cols-3 gap-2 sm:grid-cols-4">
      {visible.map((time, index) => {
        const past = isPast(time, now);
        const isNext = next === time;
        return (
          <div key={`${time}-${index}`} className={`rounded-2xl border px-2 py-2 text-center text-[13px] ${isNext ? "border-black bg-black text-[#F5F5DC] shadow-[0_0_18px_rgba(0,0,0,0.16)]" : past ? "border-black/10 bg-[#f0f0e6] text-[#888] line-through opacity-70" : "border border-[#e0e0d0] bg-white"}`}>
            {time}
          </div>
        );
      })}
    </div>
    {fallback && <p className="text-xs text-[#666]">Nenhum horário futuro disponível hoje. Mostrando últimos horários.</p>}
    {next && <p className="text-xs text-[#666]">Próximo ônibus em {getCountdown(next, now)}</p>}
  </div>;
}
