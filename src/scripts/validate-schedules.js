const axios = require('axios');
const cheerio = require('cheerio');
const fs = require('fs');
const path = require('path');

const SITE_URL = 'https://viacaomairipora.com.br/horarios';
const BUS_DATA_PATH = path.join(__dirname, '../lib/bus-data.ts');

// Função para extrair horários do site
async function extractSchedules() {
  try {
    const response = await axios.get(SITE_URL);
    const $ = cheerio.load(response.data);

    const lines = {};

    // Assumir que há links para cada linha, ex: <a href="/horarios/linha-XXXX">Linha XXXX</a>
    $('a[href*="/horarios/linha-"]').each((i, elem) => {
      const href = $(elem).attr('href');
      const id = href.split('-').pop(); // ex: 9540
      const name = $(elem).text().trim();
      lines[id] = { id, name, uteis: [], sab: [], dom: [] };
    });

    // Para cada linha, fetch a página e extrair horários
    for (const id in lines) {
      const lineUrl = `${SITE_URL}/linha-${id}`;
      try {
        const res = await axios.get(lineUrl);
        const $$ = cheerio.load(res.data);

        // Assumir seções: .uteis, .sab, .dom com listas de horários
        lines[id].uteis = extractTimes($$, '.uteis');
        lines[id].sab = extractTimes($$, '.sab');
        lines[id].dom = extractTimes($$, '.dom');
      } catch (e) {
        console.error(`Erro ao carregar linha ${id}:`, e.message);
      }
    }

    return Object.values(lines);
  } catch (e) {
    console.error('Erro ao carregar site:', e.message);
    return [];
  }
}

function extractTimes($, selector) {
  const times = [];
  $(selector).find('li, .time').each((i, elem) => {
    const time = $(elem).text().trim();
    if (time.match(/^\d{2}:\d{2}$/)) times.push(time);
  });
  return times.sort();
}

// Ler dados atuais
function loadCurrentData() {
  const content = fs.readFileSync(BUS_DATA_PATH, 'utf-8');
  // Simplesmente require o arquivo, mas como é TS, talvez eval ou parse
  // Para simplicidade, assumir que busLines é exportado
  // Como é difícil, vou usar uma regex para extrair
  const match = content.match(/export const busLines: BusLine\[\] = (\[[\s\S]*?\]);/);
  if (!match) throw new Error('Não conseguiu parsear busLines');
  // Usar eval para simplicidade, mas perigoso
  const busLines = eval(match[1]);
  return busLines;
}

// Comparar
function compareSchedules(current, official) {
  const report = { identical: [], divergences: [] };

  const currentMap = new Map(current.map(l => [l.id, l]));
  const officialMap = new Map(official.map(l => [l.id, l]));

  for (const [id, curr] of currentMap) {
    const off = officialMap.get(id);
    if (!off) {
      report.divergences.push({ line: id, issue: 'Linha não encontrada no site oficial' });
      continue;
    }
    const issues = [];
    ['uteis', 'sab', 'dom'].forEach(type => {
      const currTimes = curr[type].sort();
      const offTimes = off[type].sort();
      if (JSON.stringify(currTimes) !== JSON.stringify(offTimes)) {
        issues.push(`${type}: app=${currTimes.join(',')}, site=${offTimes.join(',')}`);
      }
    });
    if (issues.length === 0) {
      report.identical.push(id);
    } else {
      report.divergences.push({ line: id, issue: issues.join('; ') });
    }
  }

  // Linhas no site mas não no app
  for (const id of officialMap.keys()) {
    if (!currentMap.has(id)) {
      report.divergences.push({ line: id, issue: 'Linha no site oficial mas não no app' });
    }
  }

  return report;
}

// Gerar relatório
function generateReport(report) {
  let md = '# Validação de Horários\n\n';
  md += '## Linhas 100% Iguais\n';
  report.identical.forEach(id => md += `- ${id}\n`);
  md += '\n## Divergências\n';
  report.divergences.forEach(d => md += `- **${d.line}**: ${d.issue}\n`);
  fs.writeFileSync('VALIDACAO_HORARIOS.md', md);
}

// Atualizar bus-data.ts se necessário
function updateBusData(official, report) {
  if (report.divergences.length === 0) return;
  // Para atualizar, substituir a parte do busLines
  let content = fs.readFileSync(BUS_DATA_PATH, 'utf-8');
  const newBusLines = `export const busLines: BusLine[] = ${JSON.stringify(official, null, 2)};`;
  content = content.replace(/export const busLines: BusLine\[\] = \[[\s\S]*?\];/, newBusLines);
  fs.writeFileSync(BUS_DATA_PATH, content);
}

async function main() {
  const official = await extractSchedules();
  const current = loadCurrentData();
  const report = compareSchedules(current, official);
  generateReport(report);
  if (report.divergences.length > 0) {
    updateBusData(official, report);
  }
  console.log('Validação concluída. Relatório em VALIDACAO_HORARIOS.md');
}

main().catch(console.error);