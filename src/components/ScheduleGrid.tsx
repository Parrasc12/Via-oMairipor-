import { getCountdown } from "@/lib/bus-data";
const isPast=(t:string,n:Date)=>{const [h,m]=t.split(":").map(Number); return h*60+m < n.getHours()*60+n.getMinutes()};
export function ScheduleGrid({times,now,showAll,onToggleShowAll}:{times:string[];now:Date;showAll:boolean;onToggleShowAll:()=>void}) {
  const visible = showAll ? times : times.slice(0,12);
  const next = times.find(t=>!isPast(t,now));
  return <div>
    <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
      {visible.map((time,index)=>{
        const past=isPast(time,now), isNext=next===time;
        return <div key={`${time}-${index}`} className={`rounded-[10px] border px-2 py-2 text-center text-sm ${isNext?"border-black bg-black text-[#F5F5DC] shadow-[0_0_20px_rgba(0,0,0,0.5)]":past?"border-black/10 bg-[#f0f0e6] text-[#888] line-through opacity-60":"border-l-4 border-[#000] border-[#e0e0d0] bg-white"}`}>{time}</div>;
      })}
    </div>
    {times.length>12 && <button onClick={onToggleShowAll} className="mt-3 text-sm font-semibold underline">{showAll?"Mostrar menos":"Exibir todos os horários"}</button>}
    {next && <p className="mt-2 text-xs text-[#666]">Próximo ônibus em {getCountdown(next,now)}</p>}
  </div>
}
