export function SearchBar({ value, onSearch }:{value:string; onSearch:(v:string)=>void}) {
  return (
    <label className="mt-3 flex items-center gap-2 rounded-[10px] border border-[#e0e0d0] bg-[#FAF9F6] px-2 py-1.5 shadow-sm">
      <span className="text-[#888]">🔎</span>
      <input value={value} onChange={(e)=>onSearch(e.target.value)} placeholder="Buscar linha por número ou destino..." className="w-full bg-transparent text-sm outline-none placeholder:text-[#888]" />
    </label>
  );
}
