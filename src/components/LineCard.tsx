import { motion } from "framer-motion";
export function LineCard({id,number,destination,nextTime,color,isHoliday,onClick}:{id:string;number:string;destination:string;nextTime:string;color:string;isHoliday:boolean;onClick:()=>void}) {
  return (
    <motion.button
      layoutId={`line-card-${id}`}
      onClick={onClick}
      whileHover={{ y: -2, scale: 1.01 }}
      whileTap={{ scale: 0.985 }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
      className="relative w-full overflow-hidden rounded-[10px] border border-black/5 bg-white p-3 text-left shadow-sm"
    >
      <span className="absolute left-0 top-0 h-full w-2" style={{backgroundColor:color}} />
      <div className="ml-2 flex items-start justify-between gap-3">
        <div>
          <p className="text-2xl font-extrabold leading-none" style={{color}}>{number}</p>
          <p className="mt-1 text-[13px] text-[#444]">{destination}</p>
        </div>
        <div className="text-right">
          <span className="inline-block rounded-full bg-[#F5F5DC] px-2 py-1 text-[11px] font-semibold">{nextTime}</span>
          <div className="mt-2 flex items-center justify-end gap-1 text-[11px] text-[#666]">
            <span className={`h-2.5 w-2.5 rounded-full ${isHoliday ? "bg-[#FFD54F]" : "bg-[#4CAF50]"}`} />
            <span>{isHoliday ? "Feriado" : "Normal"}</span>
          </div>
        </div>
      </div>
    </motion.button>
  );
}
