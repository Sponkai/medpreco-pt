import fs from 'node:fs';
import path from 'node:path';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = (process.env.SUPABASE_URL || '').trim();
const supabaseKey = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
const snsApiUrl = (process.env.SNS_DATASET_API_URL || '').trim();

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ Define SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY nos Secrets.');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

function parsePreco(valor) {
  if (valor === null || valor === undefined || valor === '') return null;
  const limpo = String(valor).trim().replace('€', '').replace(/\s+/g, '').replace(',', '.');
  const num = Number(limpo);
  return Number.isFinite(num) ? num : null;
}

function parseCSVRemoto(ficheiro) {
  if (!fs.existsSync(ficheiro)) return [];
  const bruto = fs.readFileSync(ficheiro, 'utf-8').replace(/^\uFEFF/, '').trim();
  if (!bruto || bruto.startsWith('<!DOCTYPE') || bruto.startsWith('<html')) {
    console.warn('⚠️ A fonte remota devolveu HTML em vez de CSV; a ignorar.');
    return [];
  }

  const linhas = bruto.split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (linhas.length < 2) return [];

  const sep = linhas[0].includes(';') ? ';' : ',';
  const headers = linhas[0].split(sep).map((h) => h.trim().toLowerCase());

  const items = [];
  for (let i = 1; i < linhas.length; i += 1) {
    const cols = linhas[i].split(sep).map((c) => c.trim());
    const row = {};
    headers.forEach((h, idx) => {
      row[h] = cols[idx] ?? '';
    });
    if (!row.cnp) continue;

    const precoRg = parsePreco(row.preco_rg);
    const precoRe = parsePreco(row.preco_re);
    if (precoRg === null && precoRe === null) continue;

    items.push({
      cnp: row.cnp,
      ...(row.nome ? { nome: row.nome } : {}),
      ...(precoRg !== null ? { preco_rg: precoRg } : {}),
      ...(precoRe !== null ? { preco_re: precoRe } : {}),
      atualizado_em: new Date().toISOString(),
    });
  }
  return items;
}

async function consultarSnsApi(url) {
  if (!url) return [];
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    const records = Array.isArray(json?.results) ? json.results : [];
    console.log(`ℹ️ Portal Transparência SNS respondeu com ${records.length} registos agregados.`);
    return [];
  } catch (err) {
    console.warn(`⚠️ Falha ao consultar SNS_DATASET_API_URL: ${err.message}`);
    return [];
  }
}

async function main() {
  const remotoPath = path.join(process.cwd(), 'dados', 'infarmed_remoto.csv');
  const atualizacoesCsv = parseCSVRemoto(remotoPath);
  await consultarSnsApi(snsApiUrl);

  if (atualizacoesCsv.length === 0) {
    console.log('ℹ️ Sem atualizações remotas válidas de CNP/preço neste ciclo. A manter dados atuais no Supabase.');
    return;
  }

  const loteSize = 200;
  for (let i = 0; i < atualizacoesCsv.length; i += loteSize) {
    const lote = atualizacoesCsv.slice(i, i + loteSize);
    const { error } = await supabase.from('medicamentos').upsert(lote, { onConflict: 'cnp' });
    if (error) {
      throw new Error(`Erro no upsert do lote ${i / loteSize + 1}: ${error.message}`);
    }
  }

  console.log(`✅ ${atualizacoesCsv.length} preços sincronizados no Supabase.`);
}

main().catch((err) => {
  console.error('❌ Falha na sincronização:', err.message);
  process.exit(1);
});
