import { motion } from "framer-motion";
export function LineCard({id,number,destination,nextTime,color,isHoliday,onClick}:{id:string;number:string;destination:string;nextTime:string;color:string;isHoliday:boolean;onClick:()=>void}) {
  return (
    <motion.button layoutId={`line-card-${id}`} onClick={onClick} whileTap={{scale:0.98}} className="relative w-full min-w-0 overflow-hidden rounded-[10px] border border-black/5 bg-white p-2.5 text-left shadow-sm">
      <span className="absolute left-0 top-0 h-full w-2" style={{backgroundColor:color}} />
      <div className="ml-2 flex items-start justify-between gap-2">
        <div className="min-w-0"><p className="text-xl font-extrabold leading-none" style={{color}}>{number}</p><p className="mt-0.5 text-sm text-[#444] truncate">{destination}</p></div>
        <div className="text-right">
          <span className="inline-block rounded-full bg-[#F5F5DC] px-1.5 py-0.5 text-xs font-semibold">{nextTime}</span>
          <div className="mt-1 flex items-center justify-end gap-1 text-xs text-[#666]"><span className={`size-2 rounded-full ${isHoliday ? "bg-[#FFD54F]" : "bg-[#4CAF50]"}`} /><span>{isHoliday ? "Feriado":"Normal"}</span></div>
        </div>
      </div>
    </motion.button>
  );
}
