export function Notice() {
  return (
    <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 mb-4" role="alert">
      <p className="text-sm">
        Este NÃO é um site oficial da Prefeitura. Este projeto se baseia nos dados publicados no site oficial da Viação Mairiporã: <a href="https://viacaomairipora.com.br/horarios" className="underline hover:no-underline" target="_blank" rel="noopener noreferrer">https://viacaomairipora.com.br/horarios</a>
      </p>
    </div>
  );
}