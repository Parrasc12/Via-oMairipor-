import { motion } from "framer-motion";
import { BusLine, DayInfo, DayType, findNextTime, getCountdown, getScheduleByDay } from "@/lib/bus-data";
import { ScheduleGrid } from "./ScheduleGrid";
import { useEffect, useState } from "react";
export function ExpandedPanel({line,dayInfo,tomorrowInfo,tab,setTab,showAll,onToggleShowAll,now,color,onClose}:{line:BusLine;dayInfo:DayInfo;tomorrowInfo:DayInfo;tab:"hoje"|"amanha";setTab:(v:"hoje"|"amanha")=>void;showAll:boolean;onToggleShowAll:()=>void;now:Date;color:string;onClose:()=>void}) {
  const [isNextOnly, setIsNextOnly] = useState(false);
  const [forcedDayType, setForcedDayType] = useState<"auto" | "uteis" | "sab" | "dom">("auto");

  useEffect(() => {
    setIsNextOnly(false);
    setForcedDayType("auto");
  }, [line.id]);

  const active = tab==="hoje"?dayInfo:tomorrowInfo;
  const currentType: DayType = forcedDayType === "auto" ? active.type : (forcedDayType as DayType);
  const schedule = getScheduleByDay(line, currentType);
  const displayLabel = forcedDayType === "auto" ? active.displayLabel : (forcedDayType === "uteis" ? "Dias Úteis" : forcedDayType === "sab" ? "Sábados" : "Domingos e Feriados");
  const next = findNextTime(schedule,now);
  return (
    <motion.div layoutId={`line-card-${line.id}`} className="fixed inset-2 z-50 overflow-auto overflow-x-hidden rounded-2xl bg-[#FAF9F6] p-3 shadow-xl" transition={{type:"spring",stiffness:400,damping:25}}>
      <div className="mb-3 flex items-start justify-between">
        <div><h2 className="text-xl font-extrabold" style={{color}}>{line.name}</h2><p className="text-[#555]">{line.dest}</p><p className="mt-1 text-2xl font-black">{next??"--:--"}</p><p className="text-sm text-[#666]">Chega em {getCountdown(next,now)}</p></div>
        <button onClick={onClose} className="rounded-full border border-black/10 px-2 py-0.5 text-sm">Fechar</button>
      </div>
      <div className="mb-2 flex gap-2">
        <button onClick={()=>setTab("hoje")} className={`rounded-full px-2 py-0.5 text-sm ${tab==="hoje"?"bg-black text-[#F5F5DC]":"bg-[#e0e0d0]"}`}>Hoje</button>
        <button onClick={()=>setTab("amanha")} className={`rounded-full px-2 py-0.5 text-sm ${tab==="amanha"?"bg-black text-[#F5F5DC]":"bg-[#e0e0d0]"}`}>Amanhã</button>
      </div>
      <div className="mb-2 flex gap-2">
        <button onClick={() => { setIsNextOnly(true); }} className={`rounded-full px-2 py-0.5 text-sm ${isNextOnly?"bg-black text-[#F5F5DC]":"bg-[#e0e0d0]"}`}>Próximos</button>
        <button onClick={() => { setIsNextOnly(false); }} className={`rounded-full px-2 py-0.5 text-sm ${!isNextOnly?"bg-black text-[#F5F5DC]":"bg-[#e0e0d0]"}`}>Todos</button>
      </div>
      <div className="mb-2 flex gap-1">
        <button onClick={() => setForcedDayType("auto")} className={`rounded-full px-2 py-0.5 text-xs ${forcedDayType === "auto" ? "bg-black text-[#F5F5DC]" : "bg-[#e0e0d0]"}`}>Auto</button>
        <button onClick={() => setForcedDayType("uteis")} className={`rounded-full px-2 py-0.5 text-xs ${forcedDayType === "uteis" ? "bg-black text-[#F5F5DC]" : "bg-[#e0e0d0]"}`}>Úteis</button>
        <button onClick={() => setForcedDayType("sab")} className={`rounded-full px-2 py-0.5 text-xs ${forcedDayType === "sab" ? "bg-black text-[#F5F5DC]" : "bg-[#e0e0d0]"}`}>Sábado</button>
        <button onClick={() => setForcedDayType("dom")} className={`rounded-full px-2 py-0.5 text-xs ${forcedDayType === "dom" ? "bg-black text-[#F5F5DC]" : "bg-[#e0e0d0]"}`}>Dom/Feriado</button>
      </div>
      <p className="mb-2 rounded-[10px] bg-[#F5F5DC] px-2 py-1 text-sm font-medium text-[#333]">{displayLabel}</p>
      <ScheduleGrid times={schedule} now={now} showAll={showAll} onToggleShowAll={onToggleShowAll} isNextOnly={isNextOnly} />
      {tab==="hoje" && <button onClick={()=>setTab("amanha")} className="mt-3 rounded-[10px] bg-black px-3 py-1 text-sm font-semibold text-[#F5F5DC]">Ver horários de amanhã</button>}
    </motion.div>
  );
}
