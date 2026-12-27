import fs from 'node:fs';
import path from 'node:path';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ Erro: define SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY antes de correr o script.');
  process.exit(1);
}

const csvPath = process.argv[2] || path.join(process.cwd(), 'dados', 'medicamentos.csv');

if (!fs.existsSync(csvPath)) {
  console.error(`❌ Ficheiro CSV não encontrado: ${csvPath}`);
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

function parsePreco(valor) {
  if (!valor) return null;
  const limpo = String(valor).trim().replace('€', '').replace(/\s+/g, '').replace(',', '.');
  const num = Number(limpo);
  return Number.isFinite(num) ? num : null;
}

function lerCSV(ficheiro) {
  const conteudo = fs.readFileSync(ficheiro, 'utf-8').replace(/^\uFEFF/, '');
  const linhas = conteudo.split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (linhas.length < 2) return [];

  const separador = linhas[0].includes(';') ? ';' : ',';
  const cabecalhos = linhas[0].split(separador).map((h) => h.trim().toLowerCase());

  const registos = [];
  for (let i = 1; i < linhas.length; i += 1) {
    const colunas = linhas[i].split(separador).map((c) => c.trim());
    const obj = {};
    cabecalhos.forEach((h, idx) => {
      obj[h] = colunas[idx] ?? '';
    });

    if (!obj.cnp || !obj.nome) continue;
    if (parsePreco(obj.preco_rg) === null || parsePreco(obj.preco_re) === null) continue;

    registos.push({
      cnp: obj.cnp,
      nome: obj.nome,
      dci: obj.dci || 'N/D',
      dosagem: obj.dosagem || 'N/D',
      forma: obj.forma || 'N/D',
      categoria: obj.categoria || 'Outros',
      tipo: obj.tipo || 'Marca',
      receita: obj.receita || 'MSRM',
      escalao: obj.escalao || 'Sem comparticipação',
      preco_rg: parsePreco(obj.preco_rg),
      preco_re: parsePreco(obj.preco_re),
      fonte: null, // dados manuais: não contam como verificados
      atualizado_em: new Date().toISOString(),
    });
  }
  return registos;
}

async function main() {
  try {
    console.log(`📄 A ler ficheiro: ${csvPath}`);
    const registos = lerCSV(csvPath);

    if (registos.length === 0) {
      console.log('⚠️ Nenhum registo válido encontrado no CSV.');
      return;
    }

    console.log(`🚀 A atualizar ${registos.length} medicamentos no Supabase...`);
    const tamanhoLote = 200;
    for (let i = 0; i < registos.length; i += tamanhoLote) {
      const lote = registos.slice(i, i + tamanhoLote);
      const { error } = await supabase
        .from('medicamentos')
        .upsert(lote, { onConflict: 'cnp' });

      if (error) {
        throw new Error(`Falha no lote ${i / tamanhoLote + 1}: ${error.message}`);
      }
      console.log(`✅ Lote ${i / tamanhoLote + 1} concluído (${lote.length} registos).`);
    }

    console.log('🎉 Atualização concluída com sucesso!');
  } catch (err) {
    console.error('❌ Erro durante a atualização:', err.message);
    process.exit(1);
  }
}

main();
