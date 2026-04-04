export function SearchBar({ value, onChange }:{value:string; onChange:(v:string)=>void}) {
  return (
    <label className="mt-3 flex items-center gap-2 rounded-2xl border border-[#e0e0d0] bg-[#FAF9F6] px-3 py-2 shadow-sm">
      <span className="text-[#888] text-sm">🔎</span>
      <input value={value} onChange={(e)=>onChange(e.target.value)} placeholder="Buscar linha por número ou destino..." className="w-full bg-transparent text-sm outline-none placeholder:text-[#888]" />
    </label>
  );
}
