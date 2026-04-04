import { DayInfo } from "@/lib/bus-data";
import { SearchBar } from "./SearchBar";
export function Header({ dayInfo, search, onSearch }:{dayInfo:DayInfo; search:string; onSearch:(v:string)=>void}) {
  return (
    <header className="sticky top-0 z-30 border-b border-black/5 bg-[#FAF9F6]/95 px-3 py-3 backdrop-blur-sm shadow-[0_4px_14px_rgba(0,0,0,0.08)]">
      <div className="mx-auto max-w-3xl">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-lg font-black leading-tight">Viação Mairiporã</h1>
            <p className="mt-1 text-[11px] text-[#555]">Horários oficiais — Rodoviária</p>
          </div>
          <div className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-semibold ${dayInfo.isHoliday ? "bg-[#7C4700] text-[#FFD54F]" : "bg-black text-[#F5F5DC]"}`}>
            <span className="h-2.5 w-2.5 rounded-full animate-pulse" style={{backgroundColor: dayInfo.isHoliday ? "#FFD54F" : "#90EE90"}} />
            <span>{dayInfo.shortLabel}</span>
          </div>
        </div>
        <SearchBar value={search} onChange={onSearch} />
      </div>
    </header>
  );
}
