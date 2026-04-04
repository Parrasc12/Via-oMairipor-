import { motion } from "framer-motion";
export function LineCard({id,number,destination,nextTime,color,isHoliday,onClick}:{id:string;number:string;destination:string;nextTime:string;color:string;isHoliday:boolean;onClick:()=>void}) {
  return (
    <motion.button
      layoutId={`line-card-${id}`}
      onClick={onClick}
      whileHover={{ y: -1, scale: 1.005 }}
      whileTap={{ scale: 0.99 }}
      transition={{ type: "spring", stiffness: 240, damping: 28, mass: 0.95 }}
      className="relative w-full overflow-hidden rounded-[14px] border border-black/5 bg-white p-3 text-left shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-black/30"
      aria-label={`Abrir horários da linha ${number}`}
    >
      <span className="absolute left-0 top-0 h-full w-2" style={{backgroundColor:color}} />
      <div className="ml-3 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-2xl font-black leading-tight" style={{color}}>{number}</p>
          <p className="mt-1 max-w-[14rem] text-[13px] leading-snug text-[#333] truncate">{destination}</p>
        </div>
        <div className="text-right">
          <span className="inline-flex rounded-full bg-[#F5F5DC] px-3 py-1 text-[12px] font-semibold">{nextTime}</span>
          <div className="mt-2 flex items-center justify-end gap-1 text-[11px] text-[#555]">
            <span className={`h-2.5 w-2.5 rounded-full ${isHoliday ? "bg-[#FFD54F]" : "bg-[#4CAF50]"}`} />
            <span>{isHoliday ? "Feriado" : "Normal"}</span>
          </div>
        </div>
      </div>
    </motion.button>
  );
}
