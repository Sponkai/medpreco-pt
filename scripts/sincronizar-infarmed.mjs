// Atualiza os preços a partir de um CSV obtido da base de dados cedida pelo Infarmed.
// Colunas esperadas: cnp;preco_rg;preco_re
import fs from 'node:fs';
import { createClient } from '@supabase/supabase-js';

const url = (process.env.SUPABASE_URL || '').trim();
const key = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
const ficheiro = process.argv[2] || 'dados/infarmed_remoto.csv';

if (!fs.existsSync(ficheiro)) {
  console.log('Sem ficheiro do Infarmed. Nada foi alterado.');
  process.exit(0);
}
if (!url || !key) throw new Error('Faltam SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY.');

const preco = (v) => {
  const t = String(v ?? '').replace(/[€\s]/g, '').replace(',', '.');
  const n = Number(t);
  return t && Number.isFinite(n) && n > 0 ? n : null;
};

const linhas = fs.readFileSync(ficheiro, 'utf-8').replace(/^\uFEFF/, '').trim().split(/\r?\n/);
const cab = linhas[0].split(';').map((h) => h.trim().toLowerCase());
for (const c of ['cnp', 'preco_rg', 'preco_re']) {
  if (!cab.includes(c)) throw new Error(`Falta a coluna "${c}" no CSV.`);
}

const supabase = createClient(url, key);
let feitos = 0;
for (const linha of linhas.slice(1)) {
  const cols = linha.split(';').map((c) => c.trim());
  const r = Object.fromEntries(cab.map((h, i) => [h, cols[i]]));
  const rg = preco(r.preco_rg);
  const re = preco(r.preco_re);
  if (!r.cnp || rg === null || re === null) continue;

  // Só atualiza medicamentos que já existem
  const { data, error } = await supabase
    .from('medicamentos')
    .update({ preco_rg: rg, preco_re: re, fonte: 'infarmed', atualizado_em: new Date().toISOString() })
    .eq('cnp', r.cnp)
    .select('cnp');
  if (error) throw new Error(`CNP ${r.cnp}: ${error.message}`);
  feitos += data.length;
}
if (feitos === 0) throw new Error('Nenhum preço atualizado. Verifica o ficheiro.');
console.log(`${feitos} preços atualizados.`);
