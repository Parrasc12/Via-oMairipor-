import { motion, useReducedMotion } from "framer-motion";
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
  const shouldReduceMotion = useReducedMotion();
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
      layoutId={`line-${line.id}`}
      role="dialog"
      aria-modal="true"
      initial={shouldReduceMotion ? undefined : { opacity: 0, y: 18, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={shouldReduceMotion ? undefined : { opacity: 0, y: 18, scale: 0.98 }}
      transition={{ type: "spring", stiffness: 180, damping: 24, mass: 0.95, duration: shouldReduceMotion ? 0.15 : undefined }}
      className="fixed inset-0 z-50 flex min-h-screen flex-col overflow-hidden bg-[#FAF9F6] text-[#111] sm:inset-3 sm:rounded-3xl"
    >
      <div className="relative flex-shrink-0 border-b border-black/5 bg-[#FAF9F6] px-4 py-4 shadow-sm sm:rounded-t-3xl sm:px-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#666]">Horários</p>
            <h2 className="mt-1 text-2xl font-black" style={{color}}>{line.name}</h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-semibold shadow-sm transition hover:bg-[#f5f5fd] focus:outline-none focus-visible:ring-2 focus-visible:ring-black/30"
            aria-label="Fechar painel de horários"
          >
            Fechar
          </button>
        </div>
        <p className="mt-3 text-sm text-[#555]">{line.dest}</p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-black px-3 py-1 text-sm font-semibold text-[#F5F5DC]">{next ?? "--:--"}</span>
          <span className="text-xs text-[#666]">Chega em {getCountdown(next, now)}</span>
        </div>
      </div>
      <div className="flex-1 overflow-auto px-4 pb-24 pt-4 sm:px-5 sm:pb-5">
        <div className="mb-3 grid gap-2 sm:grid-cols-2">
          <div className="space-y-2 rounded-3xl bg-white p-3 shadow-sm">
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
          <div className="space-y-2 rounded-3xl bg-white p-3 shadow-sm">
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
        <p className="mb-3 rounded-3xl bg-[#F5F5DC] px-3 py-3 text-sm font-medium text-[#333]">{typeLabel}</p>
        <ScheduleGrid times={schedule} now={now} mode={displayMode} />
      </div>
      <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-black/5 bg-[#FAF9F6] px-4 py-3 shadow-[0_-6px_18px_rgba(0,0,0,0.08)] sm:hidden">
        <button
          onClick={onClose}
          className="w-full rounded-3xl bg-black px-4 py-3 text-sm font-semibold text-[#F5F5DC] shadow-sm transition hover:bg-[#222] focus:outline-none focus-visible:ring-2 focus-visible:ring-black/30"
          aria-label="Fechar painel de horários"
        >
          Fechar painel
        </button>
      </div>
    </motion.div>
  );
}
