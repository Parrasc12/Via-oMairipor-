import { getCountdown } from "@/lib/bus-data";
const isPast=(t:string,n:Date)=>{const [h,m]=t.split(":").map(Number); return h*60+m < n.getHours()*60+n.getMinutes()};
export function ScheduleGrid({times,now,showAll,onToggleShowAll,isNextOnly,isFutureDay,showAllButtonVisible}:{times:string[];now:Date;showAll:boolean;onToggleShowAll:()=>void;isNextOnly:boolean;isFutureDay:boolean;showAllButtonVisible:boolean}) {
  const ignoreCurrentTime = isFutureDay || showAllButtonVisible === false;
  const futureTimes = ignoreCurrentTime ? times : times.filter(t=>!isPast(t,now));
  const visible = isNextOnly ? (futureTimes.length > 0 ? futureTimes.slice(0,10) : times.slice(0,10)) : (showAll ? times : times.slice(0,12));
  const next = ignoreCurrentTime ? times[0] : times.find(t=>!isPast(t,now));
  return <div>
    <div className="grid grid-cols-[repeat(auto-fill,minmax(70px,1fr))] gap-1.5">
      {visible.map((time,index)=>{
        const past = !isFutureDay && isPast(time,now);
        const isNext = next===time;
        return <div key={`${time}-${index}`} className={`rounded-[10px] border px-1.5 py-1.5 text-center text-sm ${isNext?"border-black bg-black text-[#F5F5DC] shadow-[0_0_12px_rgba(0,0,0,0.3)]":past?"border-black/10 bg-[#f0f0e6] text-[#888] line-through opacity-60":"border-l-4 border-[#000] border-[#e0e0d0] bg-white"}`}>{time}</div>;
      })}
    </div>
    {!isNextOnly && showAllButtonVisible && times.length>12 && <button onClick={onToggleShowAll} className="mt-2 rounded-[10px] border border-black/10 bg-[#e0e0d0] px-3 py-1 text-sm font-semibold">{showAll?"Mostrar menos":"Exibir todos os horários"}</button>}
    {next && <p className="mt-1 text-xs text-[#666]">Próximo ônibus em {getCountdown(next,now)}</p>}
  </div>
}
