"use client";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useState, useCallback } from "react";
import { ExpandedPanel } from "@/components/ExpandedPanel";
import { Header } from "@/components/Header";
import { LineCard } from "@/components/LineCard";
import { Notice } from "@/components/Notice";
import { BusLine, busLines, DayInfo, detectDayInfo, fetchNationalHolidayMap, findNextTime, getScheduleByDay, lineColors } from "@/lib/bus-data";

type ScheduleMode = "proximos" | "todos";
type ScheduleDayType = "auto" | "uteis" | "sab" | "dom";

export default function HomePage() {
  const [search,setSearch]=useState('');
  const [selectedLine,setSelectedLine]=useState<BusLine|null>(null);
  const [tab,setTab]=useState<"hoje"|"amanha">("hoje");
  const [displayMode,setDisplayMode]=useState<ScheduleMode>("proximos");
  const [scheduleDayType,setScheduleDayType]=useState<ScheduleDayType>("auto");
  const [now,setNow]=useState(new Date());
  const [loading,setLoading]=useState(true);
  const [holidayMap,setHolidayMap]=useState(new Map<string,string>());

  const todayInfo:DayInfo = useMemo(()=>detectDayInfo(now,holidayMap),[now,holidayMap]);
  const tomorrowDate = useMemo(()=>{const d=new Date(now); d.setDate(d.getDate()+1); return d;},[now]);
  const tomorrowInfo = useMemo(()=>detectDayInfo(tomorrowDate,holidayMap),[tomorrowDate,holidayMap]);

  useEffect(()=>{(async()=>{ try {
    const years = Array.from(new Set([now.getFullYear(), tomorrowDate.getFullYear()]));
    const maps = await Promise.all(years.map(y=>fetchNationalHolidayMap(y)));
    const merged = new Map<string,string>(); maps.forEach(m=>m.forEach((v,k)=>merged.set(k,v))); setHolidayMap(merged);
  } catch { setHolidayMap(new Map()) } finally { setLoading(false) }})();}, [now,tomorrowDate]);

  useEffect(()=>{
    const interval = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(interval);
  }, []);

  useEffect(()=>{ if("serviceWorker" in navigator){ void navigator.serviceWorker.register("/sw.js"); } },[]);

  const shouldReduceMotion = useReducedMotion();
  const filteredLines = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return busLines;
    return busLines.filter((line) =>
      `${line.id} ${line.name} ${line.dest}`.toLowerCase().includes(q)
    );
  }, [search]);

  const handleOpenLine = useCallback((line: BusLine) => {
    setSelectedLine(line);
    setTab("hoje");
    setDisplayMode("proximos");
    setScheduleDayType("auto");
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedLine(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <main className="min-h-screen bg-[#FAF9F6] pb-24">
      <Header dayInfo={todayInfo} search={search} onSearch={setSearch} />
      <Notice />
      <section className="mx-auto max-w-5xl px-3 py-3">
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.22, ease: "easeOut" }}
          className="grid gap-3 sm:grid-cols-2"
        >
          {filteredLines.map((line,index) => {
            const schedule = getScheduleByDay(line,todayInfo.type);
            const next = findNextTime(schedule,now) ?? "--:--";
            return (
              <LineCard
                key={line.id}
                id={line.id}
                number={line.id}
                destination={line.dest}
                nextTime={next}
                color={lineColors[index]}
                isHoliday={todayInfo.isHoliday}
                onClick={()=>handleOpenLine(line)}
              />
            );
          })}
          {filteredLines.length === 0 && (
            <p className="col-span-full text-center text-[#666] py-8">
              Nenhuma linha encontrada para essa busca.
            </p>
          )}
        </motion.div>
      </section>

      <AnimatePresence>
        {selectedLine && (
          <>
            <motion.div
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
              animate={{opacity:1}}
              exit={{opacity:0}}
              transition={{ duration: shouldReduceMotion ? 0 : 0.16, ease:"easeOut" }}
              className="fixed inset-0 z-40 bg-black/35"
              onClick={()=>setSelectedLine(null)}
            />
            <ExpandedPanel
              line={selectedLine}
              dayInfo={todayInfo}
              tomorrowInfo={tomorrowInfo}
              tab={tab}
              setTab={setTab}
              displayMode={displayMode}
              setDisplayMode={setDisplayMode}
              dayType={scheduleDayType}
              setDayType={setScheduleDayType}
              now={now}
              color={lineColors[busLines.findIndex(l => l.id === selectedLine.id)]}
              onClose={()=>setSelectedLine(null)}
            />
          </>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {loading && (
          <motion.div initial={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-[60] flex items-center justify-center bg-[#FAF9F6]">
            <div className="text-center">
              <motion.div animate={{y:[0,-10,0]}} transition={{repeat:Infinity,duration:0.9}} className="text-5xl">🚌</motion.div>
              <p className="mt-3 text-sm text-[#555]">Carregando horários...</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
