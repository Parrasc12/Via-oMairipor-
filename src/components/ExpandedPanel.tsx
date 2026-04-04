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

  useEffect(() => {
    if (tab === "amanha") {
      setIsNextOnly(false);
    }
  }, [tab]);

  useEffect(() => {
    if (forcedDayType !== "auto") {
      setIsNextOnly(false);
    }
  }, [forcedDayType]);

  const active = tab==="hoje"?dayInfo:tomorrowInfo;
  const currentType: DayType = forcedDayType === "auto" ? active.type : (forcedDayType as DayType);
  const schedule = getScheduleByDay(line, currentType);
  const displayLabel = forcedDayType === "auto" ? active.displayLabel : (forcedDayType === "uteis" ? "Dias Úteis" : forcedDayType === "sab" ? "Sábados" : "Domingos e Feriados");
  const next = findNextTime(schedule,now);
  const isSpecificDayFilter = forcedDayType !== "auto";
  const isNextOnlyEffective = !isSpecificDayFilter && tab === "hoje" && isNextOnly;
  const showAllEffective = tab === "amanha" || isSpecificDayFilter ? true : showAll;
  const isFutureDay = tab === "amanha";
  return (
    <motion.div layoutId={`line-card-${line.id}`} className="fixed inset-2 z-50 overflow-auto overflow-x-hidden rounded-2xl bg-[#FAF9F6] p-3 shadow-xl" initial={{opacity:0, scale:0.98}} animate={{opacity:1, scale:1}} exit={{opacity:0, scale:0.98}} transition={{duration:0.22, ease:"easeOut"}}>
      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="min-w-0"><h2 className="text-xl font-extrabold" style={{color}}>{line.name}</h2><p className="text-[#555] truncate">{line.dest}</p><p className="mt-1 text-2xl font-black">{next??"--:--"}</p><p className="text-sm text-[#666]">Chega em {getCountdown(next,now)}</p></div>
        <button onClick={onClose} className="rounded-[10px] border border-black/10 bg-[#e0e0d0] px-3 py-1 text-sm font-semibold">Fechar</button>
      </div>
      <div className="mb-2 flex flex-wrap gap-2">
        <button onClick={()=>setTab("hoje")} className={`rounded-[10px] border px-3 py-1 text-sm ${tab==="hoje"?"border-black bg-black text-[#F5F5DC]":"border-transparent bg-[#e0e0d0] text-[#333]"}`}>Hoje</button>
        <button onClick={()=>setTab("amanha")} className={`rounded-[10px] border px-3 py-1 text-sm ${tab==="amanha"?"border-black bg-black text-[#F5F5DC]":"border-transparent bg-[#e0e0d0] text-[#333]"}`}>Amanhã</button>
      </div>
      {tab === "hoje" && forcedDayType === "auto" ? (
        <div className="mb-2">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#666]">Exibição</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <button onClick={() => { setIsNextOnly(true); }} className={`rounded-[10px] border px-3 py-1 text-sm ${isNextOnly?"border-black bg-black text-[#F5F5DC]":"border-transparent bg-[#e0e0d0] text-[#333]"}`}>Próximos</button>
            <button onClick={() => { setIsNextOnly(false); }} className={`rounded-[10px] border px-3 py-1 text-sm ${!isNextOnly?"border-black bg-black text-[#F5F5DC]":"border-transparent bg-[#e0e0d0] text-[#333]"}`}>Todos</button>
          </div>
        </div>
      ) : null}
      <div className="mb-2">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#666]">Tipo de dia</p>
        <div className="mt-2 flex flex-wrap gap-2">
          <button onClick={() => setForcedDayType("auto")} className={`rounded-[10px] border px-3 py-1 text-xs ${forcedDayType === "auto" ? "border-black bg-black text-[#F5F5DC]" : "border-transparent bg-[#e0e0d0] text-[#333]"}`}>Auto</button>
          <button onClick={() => setForcedDayType("uteis")} className={`rounded-[10px] border px-3 py-1 text-xs ${forcedDayType === "uteis" ? "border-black bg-black text-[#F5F5DC]" : "border-transparent bg-[#e0e0d0] text-[#333]"}`}>Úteis</button>
          <button onClick={() => setForcedDayType("sab")} className={`rounded-[10px] border px-3 py-1 text-xs ${forcedDayType === "sab" ? "border-black bg-black text-[#F5F5DC]" : "border-transparent bg-[#e0e0d0] text-[#333]"}`}>Sábado</button>
          <button onClick={() => setForcedDayType("dom")} className={`rounded-[10px] border px-3 py-1 text-xs ${forcedDayType === "dom" ? "border-black bg-black text-[#F5F5DC]" : "border-transparent bg-[#e0e0d0] text-[#333]"}`}>Dom/Feriado</button>
        </div>
      </div>
      <p className="mb-2 rounded-[10px] bg-[#F5F5DC] px-2 py-1 text-sm font-medium text-[#333]">{displayLabel}</p>
      <ScheduleGrid times={schedule} now={now} showAll={showAllEffective} onToggleShowAll={onToggleShowAll} isNextOnly={isNextOnlyEffective} isFutureDay={isFutureDay} showAllButtonVisible={!isSpecificDayFilter && !isFutureDay} />
      {tab==="hoje" && <button onClick={()=>setTab("amanha")} className="mt-3 rounded-[10px] bg-black px-3 py-1 text-sm font-semibold text-[#F5F5DC]">Ver horários de amanhã</button>}
    </motion.div>
  );
}
