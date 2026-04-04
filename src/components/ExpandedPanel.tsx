import { motion } from "framer-motion";
import { BusLine, DayInfo, findNextTime, getCountdown, getScheduleByDay } from "@/lib/bus-data";
import { ScheduleGrid } from "./ScheduleGrid";
export function ExpandedPanel({line,dayInfo,tomorrowInfo,tab,setTab,showAll,onToggleShowAll,now,color,onClose}:{line:BusLine;dayInfo:DayInfo;tomorrowInfo:DayInfo;tab:"hoje"|"amanha";setTab:(v:"hoje"|"amanha")=>void;showAll:boolean;onToggleShowAll:()=>void;now:Date;color:string;onClose:()=>void}) {
  const active = tab==="hoje"?dayInfo:tomorrowInfo;
  const schedule = getScheduleByDay(line,active.type);
  const next = findNextTime(schedule,now);
  return (
    <motion.div layoutId={`line-card-${line.id}`} className="fixed inset-3 z-50 overflow-auto rounded-2xl bg-[#FAF9F6] p-4 shadow-2xl" transition={{type:"spring",stiffness:300,damping:30}}>
      <div className="mb-4 flex items-start justify-between">
        <div><h2 className="text-2xl font-extrabold" style={{color}}>{line.name}</h2><p className="text-[#555]">{line.dest}</p><p className="mt-2 text-3xl font-black">{next??"--:--"}</p><p className="text-sm text-[#666]">Chega em {getCountdown(next,now)}</p></div>
        <button onClick={onClose} className="rounded-full border border-black/10 px-3 py-1 text-sm">Fechar</button>
      </div>
      <div className="mb-3 flex gap-2">
        <button onClick={()=>setTab("hoje")} className={`rounded-full px-3 py-1 text-sm ${tab==="hoje"?"bg-black text-[#F5F5DC]":"bg-[#e0e0d0]"}`}>Hoje</button>
        <button onClick={()=>setTab("amanha")} className={`rounded-full px-3 py-1 text-sm ${tab==="amanha"?"bg-black text-[#F5F5DC]":"bg-[#e0e0d0]"}`}>Amanhã</button>
      </div>
      <p className="mb-3 rounded-[10px] bg-[#F5F5DC] px-3 py-2 text-sm font-medium text-[#333]">{active.displayLabel}</p>
      <ScheduleGrid times={schedule} now={now} showAll={showAll} onToggleShowAll={onToggleShowAll} />
      {tab==="hoje" && <button onClick={()=>setTab("amanha")} className="mt-4 rounded-[10px] bg-black px-4 py-2 text-sm font-semibold text-[#F5F5DC]">Ver horários de amanhã</button>}
    </motion.div>
  );
}
