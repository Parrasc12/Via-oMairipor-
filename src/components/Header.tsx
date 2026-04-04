import { DayInfo } from "@/lib/bus-data";
import { SearchBar } from "./SearchBar";
export function Header({ dayInfo, search, onSearch }:{dayInfo:DayInfo; search:string; onSearch:(v:string)=>void}) {
  return (
    <header className="sticky top-0 z-30 border-b border-black/5 bg-[#FAF9F6]/80 px-3 py-3 backdrop-blur-lg shadow-[0_4px_16px_rgba(0,0,0,0.06)]">
      <div className="mx-auto max-w-3xl">
        <div className="flex items-start justify-between gap-2">
          <div><h1 className="text-lg font-extrabold">Viação Mairiporã</h1><p className="text-xs text-[#666]">Horários oficiais — Rodoviária</p></div>
          <div className={`flex items-center gap-2 rounded-full px-2 py-1 text-xs font-semibold ${dayInfo.isHoliday ? "bg-[#7C4700] text-[#FFD54F]" : "bg-black text-[#F5F5DC]"}`}>
            <span className="size-2 rounded-full animate-pulse" style={{backgroundColor: dayInfo.isHoliday ? "#FFD54F" : "#90EE90"}} />
            <span>{dayInfo.shortLabel}</span>
          </div>
        </div>
        <SearchBar value={search} onSearch={onSearch} />
      </div>
    </header>
  );
}
