"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { ExpandedPanel } from "@/components/ExpandedPanel";
import { Header } from "@/components/Header";
import { LineCard } from "@/components/LineCard";
import { BusLine, busLines, DayInfo, detectDayInfo, findNextTime, getScheduleByDay, lineColors } from "@/lib/bus-data";

export default function HomePage() {
  const [search,setSearch]=useState("");
  const [selectedLine,setSelectedLine]=useState<BusLine|null>(null);
  const [tab,setTab]=useState<"hoje"|"amanha">("hoje");
  const [showAll,setShowAll]=useState(false);
  const [now,setNow]=useState(new Date());

  const todayInfo:DayInfo = useMemo(()=>detectDayInfo(now),[now]);
  const tomorrowDate = useMemo(()=>{const d=new Date(now); d.setDate(d.getDate()+1); return d;},[now]);
  const tomorrowInfo = useMemo(()=>detectDayInfo(tomorrowDate),[tomorrowDate]);

  useEffect(()=>{const i=setInterval(()=>setNow(new Date()),60000); return ()=>clearInterval(i)},[]);
  useEffect(()=>{ if("serviceWorker" in navigator){ void navigator.serviceWorker.register("/sw.js"); } },[]);
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedLine) {
        setSelectedLine(null);
        setTab("hoje");
        setShowAll(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [selectedLine]);

  const filtered = useMemo(()=>busLines.filter(l=>`${l.id} ${l.dest}`.toLowerCase().includes(search.toLowerCase())),[search]);

  return (
    <main className="min-h-screen bg-[#FAF9F6] pb-24 overflow-x-hidden">
      <Header dayInfo={todayInfo} search={search} onSearch={setSearch} />
      <section className="mx-auto max-w-3xl px-3 py-3">
        <motion.div initial="hidden" animate="show" variants={{show:{transition:{staggerChildren:0.03}},hidden:{}}} className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((line,index)=> {
            const schedule = getScheduleByDay(line,todayInfo.type);
            const next = findNextTime(schedule,now) ?? "--:--";
            return <motion.div key={line.id} variants={{hidden:{opacity:0,y:16},show:{opacity:1,y:0}}} className="min-w-0">
              <LineCard id={line.id} number={line.id} destination={line.dest} nextTime={next} color={lineColors[index]} isHoliday={todayInfo.isHoliday}
                onClick={()=>{setSelectedLine(line); setTab("hoje"); setShowAll(false);}} />
            </motion.div>
          })}
        </motion.div>
      </section>

      <AnimatePresence>
        {selectedLine && <>
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-40 bg-black/45 backdrop-blur-sm" onClick={()=>setSelectedLine(null)} />
          <ExpandedPanel line={selectedLine} dayInfo={todayInfo} tomorrowInfo={tomorrowInfo} tab={tab} setTab={setTab} showAll={showAll}
            onToggleShowAll={()=>setShowAll(p=>!p)} now={now} color={lineColors[busLines.findIndex(l=>l.id===selectedLine.id)]} onClose={()=>setSelectedLine(null)} />
        </>}
      </AnimatePresence>

      <footer className="text-center py-4 text-xs text-[#666]">Este NÃO é um site oficial da Prefeitura. Este projeto se baseia nos dados publicados no site oficial da Viação Mairiporã: <a href="https://viacaomairipora.com.br/horarios" target="_blank" rel="noopener noreferrer" className="underline text-blue-600">viacaomairipora.com.br/horarios</a></footer>
    </main>
  );
}
