export function SearchBar({ value, onChange }:{value:string; onChange:(v:string)=>void}) {
  return (
    <label className="mt-3 flex items-center gap-3 rounded-2xl border border-[#d8d8d0] bg-[#FAF9F6] px-3 py-3 shadow-sm">
      <span className="text-[#888] text-sm">🔎</span>
      <input
        aria-label="Buscar linha por número ou destino"
        value={value}
        onChange={(e)=>onChange(e.target.value)}
        placeholder="Buscar linha por número ou destino..."
        className="w-full bg-transparent text-sm outline-none placeholder:text-[#888]"
      />
    </label>
  );
}
