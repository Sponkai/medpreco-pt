import { createClient } from '@supabase/supabase-js';

// Limpa automaticamente barras finais ou "/rest/v1" que possam ter sido colados no SUPABASE_URL
const rawUrl = process.env.SUPABASE_URL || '';
const cleanUrl = rawUrl.trim().replace(/\/rest\/v1\/?$/i, '').replace(/\/+$/, '');

// Inicializa o cliente Supabase usando as variáveis de ambiente configuradas na Vercel
const supabase = createClient(
  cleanUrl,
  (process.env.SUPABASE_ANON_KEY || '').trim()
);

/**
 * Endpoint serverless (/api/medicamentos) para devolver a lista de medicamentos
 * no formato exato que o componente App.jsx espera consumir.
 */
export default async function handler(req, res) {
  try {
    // Permite apenas pedidos GET
    if (req.method !== 'GET') {
      return res.status(405).json({ error: 'Método não permitido.' });
    }

    // Procura todos os medicamentos ordenados por nome
    const { data, error } = await supabase
      .from('medicamentos')
      .select('*')
      .order('nome', { ascending: true });

    if (error) {
      return res.status(500).json({ error: error.message });
    }

    // Converte snake_case (PostgreSQL) para camelCase (App.jsx)
    const medicamentos = (data || []).map((m) => ({
      id: m.id,
      cnp: m.cnp,
      nome: m.nome,
      dci: m.dci,
      dosagem: m.dosagem,
      forma: m.forma,
      categoria: m.categoria,
      tipo: m.tipo,
      receita: m.receita,
      escalao: m.escalao,
      precoRG: Number(m.preco_rg),
      precoRE: Number(m.preco_re),
      lojas: Array.isArray(m.lojas) ? m.lojas : [],
    }));

    return res.status(200).json({
      medicamentos,
      atualizadoEm: new Date().toLocaleDateString('pt-PT'),
    });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Erro interno no servidor.' });
  }
}