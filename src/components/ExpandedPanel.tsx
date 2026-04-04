import { motion } from "framer-motion";
import { BusLine, DayInfo, findNextTime, getCountdown, getScheduleByDay } from "@/lib/bus-data";
import { ScheduleGrid } from "./ScheduleGrid";
export function ExpandedPanel({
  line,
  dayInfo,
  tomorrowInfo,
  tab,
  setTab,
  displayMode,
  setDisplayMode,
  dayType,
  setDayType,
  now,
  color,
  onClose,
}: {
  line: BusLine;
  dayInfo: DayInfo;
  tomorrowInfo: DayInfo;
  tab: "hoje" | "amanha";
  setTab: (v: "hoje" | "amanha") => void;
  displayMode: "proximos" | "todos";
  setDisplayMode: (v: "proximos" | "todos") => void;
  dayType: "auto" | "uteis" | "sab" | "dom";
  setDayType: (v: "auto" | "uteis" | "sab" | "dom") => void;
  now: Date;
  color: string;
  onClose: () => void;
}) {
  const active = tab === "hoje" ? dayInfo : tomorrowInfo;
  const effectiveType = dayType === "auto" ? active.type : dayType;
  const schedule = getScheduleByDay(line, effectiveType);
  const next = findNextTime(schedule, now);
  const typeLabel = dayType === "auto"
    ? active.displayLabel
    : dayType === "uteis"
      ? "Dias Úteis"
      : dayType === "sab"
        ? "Sábado"
        : "Domingos e Feriados";

  return (
    <motion.div
      layoutId={`line-card-${line.id}`} 
      initial={{ opacity: 0, y: 18, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 18, scale: 0.98 }}
      transition={{ type: "spring", stiffness: 210, damping: 26, mass: 0.9 }}
      className="fixed inset-0 z-50 overflow-auto rounded-none bg-[#FAF9F6] p-4 shadow-2xl sm:inset-3 sm:rounded-3xl sm:p-5"
    >
      <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-2xl font-extrabold" style={{color}}>{line.name}</h2>
          <p className="mt-1 text-sm text-[#555]">{line.dest}</p>
          <p className="mt-3 text-3xl font-black">{next ?? "--:--"}</p>
          <p className="mt-1 text-xs text-[#666]">Chega em {getCountdown(next, now)}</p>
        </div>
        <button
          onClick={onClose}
          className="self-start rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-semibold shadow-sm transition hover:bg-[#f5f5fd] focus:outline-none focus-visible:ring-2 focus-visible:ring-black/30"
          aria-label="Fechar painel de horários"
        >
          Fechar
        </button>
      </div>
      <div className="mb-3 grid gap-2 sm:grid-cols-2">
        <div className="space-y-2 rounded-2xl bg-white p-3 shadow-sm">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#444]">Modo</p>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={()=>setDisplayMode("proximos")}
              className={`rounded-full px-3 py-2 text-[12px] font-semibold ${displayMode==="proximos" ? "bg-black text-[#F5F5DC]" : "bg-[#e0e0d0] text-[#333]"}`}
            >
              Próximos
            </button>
            <button
              onClick={()=>setDisplayMode("todos")}
              className={`rounded-full px-3 py-2 text-[12px] font-semibold ${displayMode==="todos" ? "bg-black text-[#F5F5DC]" : "bg-[#e0e0d0] text-[#333]"}`}
            >
              Todos
            </button>
          </div>
        </div>
        <div className="space-y-2 rounded-2xl bg-white p-3 shadow-sm">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#444]">Tabela</p>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={()=>setDayType("auto")}
              className={`rounded-full px-3 py-2 text-[12px] font-semibold ${dayType==="auto" ? "bg-black text-[#F5F5DC]" : "bg-[#e0e0d0] text-[#333]"}`}
            >
              Auto
            </button>
            <button
              onClick={()=>setDayType("uteis")}
              className={`rounded-full px-3 py-2 text-[12px] font-semibold ${dayType==="uteis" ? "bg-black text-[#F5F5DC]" : "bg-[#e0e0d0] text-[#333]"}`}
            >
              Dias Úteis
            </button>
            <button
              onClick={()=>setDayType("sab")}
              className={`rounded-full px-3 py-2 text-[12px] font-semibold ${dayType==="sab" ? "bg-black text-[#F5F5DC]" : "bg-[#e0e0d0] text-[#333]"}`}
            >
              Sábado
            </button>
            <button
              onClick={()=>setDayType("dom")}
              className={`rounded-full px-3 py-2 text-[12px] font-semibold ${dayType==="dom" ? "bg-black text-[#F5F5DC]" : "bg-[#e0e0d0] text-[#333]"}`}
            >
              Domingos/Feriados
            </button>
          </div>
        </div>
      </div>
      <p className="mb-3 rounded-2xl bg-[#F5F5DC] px-3 py-2 text-sm font-medium text-[#333]">{typeLabel}</p>
      <ScheduleGrid times={schedule} now={now} mode={displayMode} />
      {tab==="hoje" && (
        <button onClick={()=>setTab("amanha")} className="mt-4 rounded-2xl bg-black px-4 py-2 text-sm font-semibold text-[#F5F5DC]">Ver horários de amanhã</button>
      )}
    </motion.div>
  );
}
