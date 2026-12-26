import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import {
  MapPin,
  Copy,
  Check,
  Printer,
  Search,
  Sun,
  Moon,
  ShoppingBag,
  Star,
  Columns2,
  Plus,
  Minus,
  X,
  History,
  ChevronDown,
  SlidersHorizontal,
  User,
  ArrowLeft,
  RotateCcw,
  Trash2,
  Sparkles,
  Share2,
  Maximize2,
  Minimize2,
  AlertTriangle,
  Store,
  Truck,
  CreditCard,
  CheckCircle2,
  FileText,
} from 'lucide-react';

// Base de dados indicativa de medicamentos populares em Portugal
const MEDICAMENTOS_DB = [
  {
    id: 1,
    nome: 'Ben-u-ron 500',
    dci: 'Paracetamol',
    dosagem: '500 mg',
    forma: '20 comprimidos',
    cnp: '8734201',
    categoria: 'Analgésicos',
    tipo: 'Marca',
    receita: 'MNSRM',
    escalao: 'Sem comparticipação',
    precoRG: 3.45,
    precoRE: 3.45,
    lojas: [
      { nome: 'Farmácia Central', preco: 3.45 },
      { nome: 'Wells', preco: 3.19 },
    ],
  },
  {
    id: 2,
    nome: 'Paracetamol Generis 500',
    dci: 'Paracetamol',
    dosagem: '500 mg',
    forma: '20 comprimidos',
    cnp: '5123402',
    categoria: 'Analgésicos',
    tipo: 'Genérico',
    receita: 'MNSRM',
    escalao: 'Sem comparticipação',
    precoRG: 1.95,
    precoRE: 1.95,
    lojas: [{ nome: 'Farmácia Popular', preco: 1.85 }],
  },
  {
    id: 3,
    nome: 'Brufen 400',
    dci: 'Ibuprofeno',
    dosagem: '400 mg',
    forma: '20 comprimidos',
    cnp: '8901234',
    categoria: 'Analgésicos',
    tipo: 'Marca',
    receita: 'MNSRM',
    escalao: 'Sem comparticipação',
    precoRG: 4.9,
    precoRE: 4.9,
    lojas: [
      { nome: 'Wells', preco: 4.49 },
      { nome: 'Atida', preco: 4.29 },
    ],
  },
  {
    id: 4,
    nome: 'Ibuprofeno Ciclum 400',
    dci: 'Ibuprofeno',
    dosagem: '400 mg',
    forma: '20 comprimidos',
    cnp: '5349811',
    categoria: 'Analgésicos',
    tipo: 'Genérico',
    receita: 'MNSRM',
    escalao: 'Sem comparticipação',
    precoRG: 2.35,
    precoRE: 2.35,
    lojas: [{ nome: 'Farmácia da Avenida', preco: 2.2 }],
  },
  {
    id: 5,
    nome: 'Glucophage 850',
    dci: 'Metformina',
    dosagem: '850 mg',
    forma: '60 comprimidos',
    cnp: '8112345',
    categoria: 'Diabetes',
    tipo: 'Marca',
    receita: 'MSRM',
    escalao: 'Escalão A (90%)',
    precoRG: 1.45,
    precoRE: 0.95,
    lojas: [],
  },
  {
    id: 6,
    nome: 'Metformina Generis 850',
    dci: 'Metformina',
    dosagem: '850 mg',
    forma: '60 comprimidos',
    cnp: '5511992',
    categoria: 'Diabetes',
    tipo: 'Genérico',
    receita: 'MSRM',
    escalao: 'Escalão A (90%)',
    precoRG: 0.89,
    precoRE: 0.59,
    lojas: [],
  },
  {
    id: 7,
    nome: 'Concor 5',
    dci: 'Bisoprolol',
    dosagem: '5 mg',
    forma: '28 comprimidos',
    cnp: '8445123',
    categoria: 'Cardiovascular',
    tipo: 'Marca',
    receita: 'MSRM',
    escalao: 'Escalão B (69%)',
    precoRG: 3.1,
    precoRE: 1.85,
    lojas: [],
  },
  {
    id: 8,
    nome: 'Bisoprolol Alter 5',
    dci: 'Bisoprolol',
    dosagem: '5 mg',
    forma: '28 comprimidos',
    cnp: '5667231',
    categoria: 'Cardiovascular',
    tipo: 'Genérico',
    receita: 'MSRM',
    escalao: 'Escalão B (69%)',
    precoRG: 1.55,
    precoRE: 0.95,
    lojas: [],
  },
  {
    id: 9,
    nome: 'Losec 20',
    dci: 'Omeprazol',
    dosagem: '20 mg',
    forma: '28 cápsulas',
    cnp: '8229011',
    categoria: 'Estômago',
    tipo: 'Marca',
    receita: 'MSRM',
    escalao: 'Escalão C (37%)',
    precoRG: 6.4,
    precoRE: 4.9,
    lojas: [],
  },
  {
    id: 10,
    nome: 'Omeprazol Ratiopharm 20',
    dci: 'Omeprazol',
    dosagem: '20 mg',
    forma: '28 cápsulas',
    cnp: '5773120',
    categoria: 'Estômago',
    tipo: 'Genérico',
    receita: 'MSRM',
    escalao: 'Escalão C (37%)',
    precoRG: 2.8,
    precoRE: 2.1,
    lojas: [],
  },
  {
    id: 11,
    nome: 'Zyrtec 10',
    dci: 'Cetirizina',
    dosagem: '10 mg',
    forma: '20 comprimidos',
    cnp: '8331904',
    categoria: 'Alergias',
    tipo: 'Marca',
    receita: 'MNSRM',
    escalao: 'Sem comparticipação',
    precoRG: 6.95,
    precoRE: 6.95,
    lojas: [{ nome: 'Wells', preco: 6.2 }],
  },
  {
    id: 12,
    nome: 'Cetirizina Labesfal 10',
    dci: 'Cetirizina',
    dosagem: '10 mg',
    forma: '20 comprimidos',
    cnp: '5881203',
    categoria: 'Alergias',
    tipo: 'Genérico',
    receita: 'MNSRM',
    escalao: 'Sem comparticipação',
    precoRG: 3.1,
    precoRE: 3.1,
    lojas: [{ nome: 'Farmácia Central', preco: 2.95 }],
  },
  {
    id: 13,
    nome: 'Augmentin 875/125',
    dci: 'Amoxicilina + Ácido Clavulânico',
    dosagem: '875/125 mg',
    forma: '16 comprimidos',
    cnp: '8551290',
    categoria: 'Antibióticos',
    tipo: 'Marca',
    receita: 'MSRM',
    escalao: 'Escalão B (69%)',
    precoRG: 4.8,
    precoRE: 2.95,
    lojas: [],
  },
  {
    id: 14,
    nome: 'Amoxicilina + Ác. Clav. Generis',
    dci: 'Amoxicilina + Ácido Clavulânico',
    dosagem: '875/125 mg',
    forma: '16 comprimidos',
    cnp: '5994412',
    categoria: 'Antibióticos',
    tipo: 'Genérico',
    receita: 'MSRM',
    escalao: 'Escalão B (69%)',
    precoRG: 2.65,
    precoRE: 1.7,
    lojas: [],
  },
  {
    id: 15,
    nome: 'Strepsils Mel e Limão',
    dci: 'Amilmetacresol + Álcool diclorobenzílico',
    dosagem: '0,6 mg + 1,2 mg',
    forma: '24 pastilhas',
    cnp: '8660012',
    categoria: 'Garganta',
    tipo: 'Marca',
    receita: 'MNSRM',
    escalao: 'Sem comparticipação',
    precoRG: 7.4,
    precoRE: 7.4,
    lojas: [{ nome: 'Wells', preco: 6.75 }],
  },
  {
    id: 16,
    nome: 'Tantum Verde Pastilhas',
    dci: 'Benzidamina',
    dosagem: '3 mg',
    forma: '20 pastilhas',
    cnp: '8663109',
    categoria: 'Garganta',
    tipo: 'Marca',
    receita: 'MNSRM',
    escalao: 'Sem comparticipação',
    precoRG: 8.1,
    precoRE: 8.1,
    lojas: [{ nome: 'Atida', preco: 7.5 }],
  },
  {
    id: 17,
    nome: 'Magnesio-OK',
    dci: 'Magnésio + Vitaminas',
    dosagem: '300 mg',
    forma: '30 comprimidos',
    cnp: '7102234',
    categoria: 'Vitaminas',
    tipo: 'Marca',
    receita: 'MNSRM',
    escalao: 'Sem comparticipação',
    precoRG: 14.9,
    precoRE: 14.9,
    lojas: [{ nome: 'Wells', preco: 13.4 }],
  },
  {
    id: 18,
    nome: 'Vigantol',
    dci: 'Colecalciferol (Vitamina D3)',
    dosagem: '0,5 mg/ml',
    forma: '10 ml gotas',
    cnp: '8771201',
    categoria: 'Vitaminas',
    tipo: 'Marca',
    receita: 'MSRM',
    escalao: 'Escalão C (37%)',
    precoRG: 3.9,
    precoRE: 2.9,
    lojas: [],
  },
  {
    id: 19,
    nome: 'Lipitor 20',
    dci: 'Atorvastatina',
    dosagem: '20 mg',
    forma: '28 comprimidos',
    cnp: '8881234',
    categoria: 'Cardiovascular',
    tipo: 'Marca',
    receita: 'MSRM',
    escalao: 'Escalão B (69%)',
    precoRG: 5.4,
    precoRE: 3.1,
    lojas: [],
  },
  {
    id: 20,
    nome: 'Atorvastatina Mylan 20',
    dci: 'Atorvastatina',
    dosagem: '20 mg',
    forma: '28 comprimidos',
    cnp: '5223344',
    categoria: 'Cardiovascular',
    tipo: 'Genérico',
    receita: 'MSRM',
    escalao: 'Escalão B (69%)',
    precoRG: 2.25,
    precoRE: 1.45,
    lojas: [],
  },
  {
    id: 21,
    nome: 'Gaviscon Duo',
    dci: 'Alginato de sódio + Antiácidos',
    dosagem: '500/213/325 mg',
    forma: '16 saquetas',
    cnp: '8449901',
    categoria: 'Estômago',
    tipo: 'Marca',
    receita: 'MNSRM',
    escalao: 'Sem comparticipação',
    precoRG: 9.8,
    precoRE: 9.8,
    lojas: [{ nome: 'Wells', preco: 8.99 }],
  },
  {
    id: 22,
    nome: 'Nasonex',
    dci: 'Furoato de mometasona',
    dosagem: '50 mcg/dose',
    forma: '140 doses spray',
    cnp: '8335510',
    categoria: 'Alergias',
    tipo: 'Marca',
    receita: 'MSRM',
    escalao: 'Escalão C (37%)',
    precoRG: 7.2,
    precoRE: 5.3,
    lojas: [],
  },
  {
    id: 23,
    nome: 'Ben-u-ron 1000',
    dci: 'Paracetamol',
    dosagem: '1000 mg',
    forma: '16 comprimidos',
    cnp: '8734299',
    categoria: 'Analgésicos',
    tipo: 'Marca',
    receita: 'MNSRM',
    escalao: 'Sem comparticipação',
    precoRG: 4.1,
    precoRE: 4.1,
    lojas: [{ nome: 'Wells', preco: 3.79 }],
  },
  {
    id: 24,
    nome: 'Paracetamol Tecnigen 1000',
    dci: 'Paracetamol',
    dosagem: '1000 mg',
    forma: '16 comprimidos',
    cnp: '5123499',
    categoria: 'Analgésicos',
    tipo: 'Genérico',
    receita: 'MNSRM',
    escalao: 'Sem comparticipação',
    precoRG: 2.15,
    precoRE: 2.15,
    lojas: [{ nome: 'Farmácia Central', preco: 2.05 }],
  },
];

// Farmácias de serviço (simuladas)
const FARMACIAS_SERVICO = [
  { nome: 'Farmácia Central de Braga', morada: 'Av. da Liberdade 45, Braga', distancia: '0,6 km', aberta: '24h', stockDisponivel: true },
  { nome: 'Farmácia da Sé', morada: 'Largo do Paço 12, Braga', distancia: '1,2 km', aberta: 'Até 23:00', stockDisponivel: true },
  { nome: 'Farmácia S. Vicente', morada: 'Rua de S. Vicente 88, Braga', distancia: '1,9 km', aberta: '24h', stockDisponivel: false },
];

// Utilitário seguro para ler do localStorage
function lerStorage(chave, fallback) {
  try {
    const raw = localStorage.getItem(chave);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

// Formata valores monetários em euros (pt-PT)
const fmtEUR = (v) => `${Number(v || 0).toFixed(2).replace('.', ',')} €`;

// Paletas de cores com suporte completo para Light e Dark mode
const TEMAS_COR = {
  roxo: {
    id: 'roxo',
    nome: 'Roxo',
    swatch: 'bg-violet-500',
    solid: 'bg-violet-600 hover:bg-violet-500 text-white',
    softDark: 'bg-violet-500/15 text-violet-300 border-violet-500/30',
    softLight: 'bg-violet-100 text-violet-700 border-violet-200',
    textDark: 'text-violet-400',
    textLight: 'text-violet-600',
    ring: 'focus:ring-violet-500',
    borderHover: 'hover:border-violet-500/60',
    activeBorder: 'border-violet-500',
    heroGradDark: 'from-violet-600/25 via-indigo-600/10 to-teal-500/15',
    heroGradLight: 'from-violet-100 via-indigo-50 to-teal-50',
  },
  azul: {
    id: 'azul',
    nome: 'Azul',
    swatch: 'bg-blue-500',
    solid: 'bg-blue-600 hover:bg-blue-500 text-white',
    softDark: 'bg-blue-500/15 text-blue-300 border-blue-500/30',
    softLight: 'bg-blue-100 text-blue-700 border-blue-200',
    textDark: 'text-blue-400',
    textLight: 'text-blue-600',
    ring: 'focus:ring-blue-500',
    borderHover: 'hover:border-blue-500/60',
    activeBorder: 'border-blue-500',
    heroGradDark: 'from-blue-600/25 via-sky-600/10 to-violet-500/15',
    heroGradLight: 'from-blue-100 via-sky-50 to-violet-50',
  },
  turquesa: {
    id: 'turquesa',
    nome: 'Turquesa',
    swatch: 'bg-teal-500',
    solid: 'bg-teal-600 hover:bg-teal-500 text-white',
    softDark: 'bg-teal-500/15 text-teal-300 border-teal-500/30',
    softLight: 'bg-teal-100 text-teal-700 border-teal-200',
    textDark: 'text-teal-400',
    textLight: 'text-teal-600',
    ring: 'focus:ring-teal-500',
    borderHover: 'hover:border-teal-500/60',
    activeBorder: 'border-teal-500',
    heroGradDark: 'from-teal-500/25 via-emerald-600/10 to-blue-500/15',
    heroGradLight: 'from-teal-100 via-emerald-50 to-blue-50',
  },
  ambar: {
    id: 'ambar',
    nome: 'Âmbar',
    swatch: 'bg-amber-500',
    solid: 'bg-amber-500 hover:bg-amber-400 text-slate-950',
    softDark: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    softLight: 'bg-amber-100 text-amber-800 border-amber-200',
    textDark: 'text-amber-400',
    textLight: 'text-amber-600',
    ring: 'focus:ring-amber-500',
    borderHover: 'hover:border-amber-500/60',
    activeBorder: 'border-amber-500',
    heroGradDark: 'from-amber-500/20 via-orange-500/10 to-violet-500/10',
    heroGradLight: 'from-amber-100 via-orange-50 to-yellow-50',
  },
};

// Logótipo MedPreço.pt (cruz de farmácia + etiqueta de preço)
function LogoMedPreco({ className = 'w-9 h-9' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="mpLogoGrad" x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="50%" stopColor="#7C3AED" />
          <stop offset="100%" stopColor="#14B8A6" />
        </linearGradient>
      </defs>
      <path
        d="M24 8H40C42.2 8 44 9.8 44 12V20H52C54.2 20 56 21.8 56 24V40C56 42.2 54.2 44 52 44H44V52C44 54.2 42.2 56 40 56H24C21.8 56 20 54.2 20 52V44H12C9.8 44 8 42.2 8 40V24C8 21.8 9.8 20 12 20H20V12C20 9.8 21.8 8 24 8Z"
        stroke="url(#mpLogoGrad)"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      <path
        d="M24 31L33 22H42V31L33 40L24 31Z"
        stroke="url(#mpLogoGrad)"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <circle cx="37.5" cy="26.5" r="2" fill="url(#mpLogoGrad)" />
    </svg>
  );
}

export default function App() {
  // Navegação principal: 'home' | 'catalogo' | 'perfil'
  const [pagina, setPagina] = useState('home');
  // Tema visual (escuro por defeito)
  const [escuro, setEscuro] = useState(() => lerStorage('mp_tema', true));
  // Cor de destaque escolhida
  const [corTema, setCorTema] = useState(() => lerStorage('mp_cor_tema', 'roxo'));
  // Aviso inicial
  const [mostrarAviso, setMostrarAviso] = useState(true);

  // Estado dos dados de medicamentos (API com fallback local)
  const [medicamentos, setMedicamentos] = useState(MEDICAMENTOS_DB);
  const [fonteDados, setFonteDados] = useState('demo'); // 'demo' | 'api'
  const [atualizadoEm, setAtualizadoEm] = useState(null);
  const [aCarregarApi, setACarregarApi] = useState(false);

  // Estado de pesquisa e filtros
  const [pesquisa, setPesquisa] = useState('');
  const [filtroCategoria, setFiltroCategoria] = useState('Todas');
  const [filtroTipo, setFiltroTipo] = useState('Todos'); // Todos | Genérico | Marca | Favoritos
  const [filtroReceita, setFiltroReceita] = useState('Todas'); // Todas | MNSRM | MSRM
  const [regimeEstimativa, setRegimeEstimativa] = useState(() => lerStorage('mp_regime', 'RG')); // RG | RE
  const [mostrarFiltrosMobile, setMostrarFiltrosMobile] = useState(false);

  // Separadores da barra lateral (começam fechados)
  const [secoesAbertas, setSecoesAbertas] = useState({
    tipo: false,
    receita: false,
    categorias: false,
    regime: false,
    farmacias: false,
  });

  // Dados persistidos do utilizador
  const [favoritos, setFavoritos] = useState(() => lerStorage('mp_favoritos', []));
  const [cesto, setCesto] = useState(() => lerStorage('mp_cesto', []));
  const [historicoEncomendas, setHistoricoEncomendas] = useState(() => lerStorage('mp_encomendas', []));
  const [pesquisasRecentes, setPesquisasRecentes] = useState(() => lerStorage('mp_pesquisas', []));
  const [perfil, setPerfil] = useState(() =>
    lerStorage('mp_perfil', {
      nome: '',
      email: '',
      cidade: 'Braga',
    })
  );

  // Modais e estados de UI
  const [compararIds, setCompararIds] = useState([]);
  const [verComparador, setVerComparador] = useState(false);
  const [verLista, setVerLista] = useState(false);
  const [modoBalcao, setModoBalcao] = useState(false);
  const [verCheckout, setVerCheckout] = useState(false);

  // Checkout simulado
  const [metodoEntrega, setMetodoEntrega] = useState('levantamento'); // levantamento | entrega
  const [metodoPagamento, setMetodoPagamento] = useState('mbway'); // mbway | cartao
  const [codigoReceita, setCodigoReceita] = useState('');
  const [indiceFarmacia, setIndiceFarmacia] = useState(0);
  const [encomendaFeita, setEncomendaFeita] = useState(null);

  // Feedback visual
  const [adicionadoId, setAdicionadoId] = useState(null);
  const [notificacao, setNotificacao] = useState(null);
  const [copiadoLista, setCopiadoLista] = useState(false);

  // Referências para limpeza segura de temporizadores
  const timerNotifRef = useRef(null);
  const timerAdicionadoRef = useRef(null);

  // Persistência em localStorage
  useEffect(() => {
    try { localStorage.setItem('mp_tema', JSON.stringify(escuro)); } catch {}
  }, [escuro]);
  useEffect(() => {
    try { localStorage.setItem('mp_cor_tema', JSON.stringify(corTema)); } catch {}
  }, [corTema]);
  useEffect(() => {
    try { localStorage.setItem('mp_regime', JSON.stringify(regimeEstimativa)); } catch {}
  }, [regimeEstimativa]);
  useEffect(() => {
    try { localStorage.setItem('mp_favoritos', JSON.stringify(favoritos)); } catch {}
  }, [favoritos]);
  useEffect(() => {
    try { localStorage.setItem('mp_cesto', JSON.stringify(cesto)); } catch {}
  }, [cesto]);
  useEffect(() => {
    try { localStorage.setItem('mp_encomendas', JSON.stringify(historicoEncomendas)); } catch {}
  }, [historicoEncomendas]);
  useEffect(() => {
    try { localStorage.setItem('mp_pesquisas', JSON.stringify(pesquisasRecentes)); } catch {}
  }, [pesquisasRecentes]);
  useEffect(() => {
    try { localStorage.setItem('mp_perfil', JSON.stringify(perfil)); } catch {}
  }, [perfil]);

  // Limpa timers ao desmontar
  useEffect(() => {
    return () => {
      if (timerNotifRef.current) clearTimeout(timerNotifRef.current);
      if (timerAdicionadoRef.current) clearTimeout(timerAdicionadoRef.current);
    };
  }, []);

  // Tenta carregar preços reais da API /api/medicamentos (com fallback para MEDICAMENTOS_DB)
  useEffect(() => {
    let ativo = true;
    async function carregarMedicamentos() {
      setACarregarApi(true);
      try {
        const res = await fetch('/api/medicamentos');
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();
        const lista = Array.isArray(json) ? json : json.medicamentos;
        if (ativo && Array.isArray(lista) && lista.length > 0) {
          setMedicamentos(lista);
          setFonteDados('api');
          setAtualizadoEm(
            json.atualizadoEm || new Date().toLocaleDateString('pt-PT')
          );
        }
      } catch {
        // Sem backend ativo: mantém MEDICAMENTOS_DB em silêncio
        if (ativo) {
          setMedicamentos(MEDICAMENTOS_DB);
          setFonteDados('demo');
        }
      } finally {
        if (ativo) setACarregarApi(false);
      }
    }
    carregarMedicamentos();
    return () => {
      ativo = false;
    };
  }, []);

  // Notificação flutuante (toast)
  const mostrarNotificacao = useCallback((msg, autoFechar = true) => {
    if (timerNotifRef.current) clearTimeout(timerNotifRef.current);
    setNotificacao(msg);
    if (autoFechar) {
      timerNotifRef.current = setTimeout(() => {
        setNotificacao((atual) => (atual === msg ? null : atual));
      }, 3500);
    }
  }, []);

  // Mapa rápido por ID
  const medicamentosPorId = useMemo(() => {
    const mapa = {};
    for (const m of medicamentos) mapa[m.id] = m;
    return mapa;
  }, [medicamentos]);

  // Categorias únicas
  const categorias = useMemo(() => {
    const set = new Set(medicamentos.map((m) => m.categoria));
    return ['Todas', ...Array.from(set)];
  }, [medicamentos]);

  const nomeRegime = regimeEstimativa === 'RE' ? 'Pensionista (RE)' : 'Regime Geral (RG)';

  // Preço mais baixo aplicável a um medicamento
  const precoDe = useCallback(
    (m) => {
      const precoSNS = regimeEstimativa === 'RE' ? m.precoRE : m.precoRG;
      if (!m.lojas || m.lojas.length === 0) return precoSNS;
      return Math.min(precoSNS, ...m.lojas.map((l) => l.preco));
    },
    [regimeEstimativa]
  );

  // Índice rápido de genérico mais barato por DCI + dosagem
  const genericoPorChave = useMemo(() => {
    const mapa = {};
    for (const x of medicamentos) {
      if (x.tipo !== 'Genérico') continue;
      const chave = `${x.dci}|${x.dosagem}`;
      if (!mapa[chave] || precoDe(x) < precoDe(mapa[chave])) {
        mapa[chave] = x;
      }
    }
    return mapa;
  }, [medicamentos, precoDe]);

  const genericoMaisBarato = useCallback(
    (m) => {
      if (m.tipo === 'Genérico') return null;
      const candidato = genericoPorChave[`${m.dci}|${m.dosagem}`];
      return candidato && precoDe(candidato) < precoDe(m) ? candidato : null;
    },
    [genericoPorChave, precoDe]
  );

  // Resultados filtrados
  const resultados = useMemo(() => {
    const q = pesquisa.trim().toLowerCase();
    return medicamentos.filter((m) => {
      if (filtroCategoria !== 'Todas' && m.categoria !== filtroCategoria) return false;
      if (filtroReceita !== 'Todas' && m.receita !== filtroReceita) return false;
      if (filtroTipo === 'Genérico' && m.tipo !== 'Genérico') return false;
      if (filtroTipo === 'Marca' && m.tipo !== 'Marca') return false;
      if (filtroTipo === 'Favoritos' && !favoritos.includes(m.id)) return false;
      if (q) {
        const alvo = `${m.nome} ${m.dci} ${m.cnp} ${m.categoria}`.toLowerCase();
        if (!alvo.includes(q)) return false;
      }
      return true;
    });
  }, [medicamentos, pesquisa, filtroCategoria, filtroReceita, filtroTipo, favoritos]);

  // Cálculos da lista (cesto)
  const cestoDetalhado = useMemo(() => {
    return cesto.flatMap(({ id, qtd }) => {
      const m = medicamentosPorId[id];
      return m ? [{ ...m, qtd, subtotal: qtd * precoDe(m) }] : [];
    });
  }, [cesto, medicamentosPorId, precoDe]);

  const totalCesto = useMemo(
    () => cestoDetalhado.reduce((s, i) => s + i.subtotal, 0),
    [cestoDetalhado]
  );

  const totalUnidades = useMemo(
    () => cestoDetalhado.reduce((s, i) => s + i.qtd, 0),
    [cestoDetalhado]
  );

  const poupancaCestoGenericos = useMemo(() => {
    return cestoDetalhado.reduce((s, item) => {
      const alt = genericoMaisBarato(item);
      return alt ? s + (precoDe(item) - precoDe(alt)) * item.qtd : s;
    }, 0);
  }, [cestoDetalhado, genericoMaisBarato, precoDe]);

  const temMSRM = useMemo(
    () => cestoDetalhado.some((i) => i.receita === 'MSRM'),
    [cestoDetalhado]
  );

  const filtrosAtivosCount = useMemo(() => {
    let n = 0;
    if (filtroCategoria !== 'Todas') n += 1;
    if (filtroTipo !== 'Todos') n += 1;
    if (filtroReceita !== 'Todas') n += 1;
    if (regimeEstimativa !== 'RG') n += 1;
    return n;
  }, [filtroCategoria, filtroTipo, filtroReceita, regimeEstimativa]);

  // Ações
  const alternarSecao = (chave) => {
    setSecoesAbertas((atual) => ({ ...atual, [chave]: !atual[chave] }));
  };

  const registarPesquisa = (termo) => {
    const limpo = termo.trim();
    if (!limpo) return;
    setPesquisasRecentes((atual) => {
      const semDuplicados = atual.filter((t) => t.toLowerCase() !== limpo.toLowerCase());
      return [limpo, ...semDuplicados].slice(0, 8);
    });
  };

  const submeterPesquisa = (e) => {
    if (e) e.preventDefault();
    registarPesquisa(pesquisa);
    setPagina('catalogo');
  };

  const alternarFavorito = (id) => {
    setFavoritos((atual) =>
      atual.includes(id) ? atual.filter((x) => x !== id) : [...atual, id]
    );
  };

  const alternarComparar = (id) => {
    setCompararIds((atual) => {
      if (atual.includes(id)) return atual.filter((x) => x !== id);
      if (atual.length >= 3) {
        mostrarNotificacao('Podes comparar até 3 medicamentos em simultâneo.');
        return atual;
      }
      return [...atual, id];
    });
  };

  const alterarQtd = (id, delta) => {
    setCesto((atual) => {
      if (!atual.some((i) => i.id === id)) {
        return delta > 0 ? [...atual, { id, qtd: 1 }] : atual;
      }
      return atual
        .map((i) => (i.id === id ? { ...i, qtd: i.qtd + delta } : i))
        .filter((i) => i.qtd > 0);
    });
    if (delta > 0) {
      const med = medicamentosPorId[id];
      setAdicionadoId(id);
      if (med) mostrarNotificacao(`Adicionado à lista: ${med.nome}`);
      if (timerAdicionadoRef.current) clearTimeout(timerAdicionadoRef.current);
      timerAdicionadoRef.current = setTimeout(() => {
        setAdicionadoId((atual) => (atual === id ? null : atual));
      }, 1500);
    }
  };

  const trocarPorGenerico = (idAntigo, idNovo) => {
    setCesto((atual) => {
      const item = atual.find((i) => i.id === idAntigo);
      if (!item) return atual;
      const semAntigo = atual.filter((i) => i.id !== idAntigo);
      const jaTemNovo = semAntigo.find((i) => i.id === idNovo);
      if (jaTemNovo) {
        return semAntigo.map((i) =>
          i.id === idNovo ? { ...i, qtd: i.qtd + item.qtd } : i
        );
      }
      return [...semAntigo, { id: idNovo, qtd: item.qtd }];
    });
    const novo = medicamentosPorId[idNovo];
    if (novo) mostrarNotificacao(`Trocado para genérico: ${novo.nome}`);
  };

  const textoLista = useMemo(() => {
    if (cestoDetalhado.length === 0) return '';
    const linhas = cestoDetalhado.map(
      (i) => `- ${i.qtd}x ${i.nome} (${i.dci} ${i.dosagem}, CNP ${i.cnp}) — ${fmtEUR(i.subtotal)}`
    );
    linhas.push('', `Total estimado (${nomeRegime}): ${fmtEUR(totalCesto)}`);
    return `Lista MedPreço.pt:\n${linhas.join('\n')}`;
  }, [cestoDetalhado, nomeRegime, totalCesto]);

  const copiarLista = async () => {
    if (!textoLista) return;
    try {
      await navigator.clipboard.writeText(textoLista);
      setCopiadoLista(true);
      mostrarNotificacao('Lista copiada para a área de transferência.');
      setTimeout(() => setCopiadoLista(false), 1800);
    } catch {
      mostrarNotificacao('Não foi possível copiar automaticamente.');
    }
  };

  const partilharWhatsApp = () => {
    if (!textoLista) return;
    window.open(`https://wa.me/?text=${encodeURIComponent(textoLista)}`, '_blank', 'noopener,noreferrer');
  };

  const confirmarEncomenda = () => {
    const farmaciaEscolhida = FARMACIAS_SERVICO[indiceFarmacia];
    let farmaciaFinal = farmaciaEscolhida;

    if (metodoEntrega === 'levantamento' && !farmaciaEscolhida.stockDisponivel) {
      const alternativa = FARMACIAS_SERVICO.find((f) => f.stockDisponivel);
      if (alternativa) {
        farmaciaFinal = alternativa;
        mostrarNotificacao(
          `Sem stock na ${farmaciaEscolhida.nome}. Pedido reencaminhado para ${alternativa.nome}.`,
          false
        );
      }
    }

    const nova = {
      id: `MP-${Math.floor(100000 + Math.random() * 900000)}`,
      data: new Date().toLocaleDateString('pt-PT'),
      total: totalCesto,
      metodoEntrega,
      farmacia: metodoEntrega === 'levantamento' ? farmaciaFinal.nome : 'Entrega ao domicílio',
      codigoReceita: temMSRM ? codigoReceita.trim() || 'Pendente de validação' : null,
      itens: cestoDetalhado.map((i) => ({ id: i.id, nome: i.nome, qtd: i.qtd, subtotal: i.subtotal })),
    };

    setHistoricoEncomendas((atual) => [nova, ...atual]);
    setEncomendaFeita(nova);
    setCesto([]);
    setCodigoReceita('');
  };

  const repetirPedido = (encomenda) => {
    setCesto((atual) => {
      const copia = [...atual];
      for (const item of encomenda.itens) {
        const idx = copia.findIndex((c) => c.id === item.id);
        if (idx >= 0) copia[idx] = { ...copia[idx], qtd: copia[idx].qtd + item.qtd };
        else copia.push({ id: item.id, qtd: item.qtd });
      }
      return copia;
    });
    setVerLista(true);
    mostrarNotificacao(`Pedido ${encomenda.id} adicionado à lista.`);
  };

  const irParaCatalogo = (opcoes = {}) => {
    if (opcoes.categoria !== undefined) setFiltroCategoria(opcoes.categoria);
    if (opcoes.tipo !== undefined) setFiltroTipo(opcoes.tipo);
    if (opcoes.receita !== undefined) setFiltroReceita(opcoes.receita);
    if (opcoes.pesquisa !== undefined) setPesquisa(opcoes.pesquisa);
    if (opcoes.abrirFarmacias) {
      setSecoesAbertas((a) => ({ ...a, farmacias: true }));
      setMostrarFiltrosMobile(true);
    }
    setPagina('catalogo');
  };

  // Classes base do tema + cor de destaque selecionada
  const tema = TEMAS_COR[corTema] || TEMAS_COR.roxo;
  const acentoSoft = escuro ? tema.softDark : tema.softLight;
  const acentoText = escuro ? tema.textDark : tema.textLight;
  const heroGrad = escuro ? tema.heroGradDark : tema.heroGradLight;
  const bgApp = escuro ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900';
  const cardCls = escuro
    ? 'bg-slate-900/90 border border-slate-800'
    : 'bg-white border border-slate-200 shadow-sm';
  const inputCls = escuro
    ? 'bg-slate-800/80 border border-slate-700 text-slate-100 placeholder:text-slate-400'
    : 'bg-slate-100 border border-slate-300 text-slate-900 placeholder:text-slate-500';
  const mutedCls = escuro ? 'text-slate-400' : 'text-slate-500';

  // Filtros reutilizáveis (desktop e mobile)
  const renderFiltros = () => (
    <div className="space-y-2.5">
      <div className={`${cardCls} rounded-2xl overflow-hidden`}>
        <button
          type="button"
          onClick={() => alternarSecao('tipo')}
          className="w-full flex items-center justify-between px-4 py-3 text-sm font-semibold"
        >
          <span>Tipo & Favoritos</span>
          <ChevronDown size={16} className={`transition-transform ${secoesAbertas.tipo ? 'rotate-180' : ''}`} />
        </button>
        {secoesAbertas.tipo && (
          <div className="px-4 pb-3 flex flex-wrap gap-2">
            {['Todos', 'Genérico', 'Marca', 'Favoritos'].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setFiltroTipo(t)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition ${
                  filtroTipo === t
                    ? tema.solid
                    : escuro
                    ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className={`${cardCls} rounded-2xl overflow-hidden`}>
        <button
          type="button"
          onClick={() => alternarSecao('receita')}
          className="w-full flex items-center justify-between px-4 py-3 text-sm font-semibold"
        >
          <span>Receita Médica</span>
          <ChevronDown size={16} className={`transition-transform ${secoesAbertas.receita ? 'rotate-180' : ''}`} />
        </button>
        {secoesAbertas.receita && (
          <div className="px-4 pb-3 flex flex-wrap gap-2">
            {[
              { id: 'Todas', label: 'Todas' },
              { id: 'MNSRM', label: 'Sem receita (MNSRM)' },
              { id: 'MSRM', label: 'Com receita (MSRM)' },
            ].map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setFiltroReceita(r.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition ${
                  filtroReceita === r.id
                    ? tema.solid
                    : escuro
                    ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className={`${cardCls} rounded-2xl overflow-hidden`}>
        <button
          type="button"
          onClick={() => alternarSecao('categorias')}
          className="w-full flex items-center justify-between px-4 py-3 text-sm font-semibold"
        >
          <span>Categorias</span>
          <ChevronDown size={16} className={`transition-transform ${secoesAbertas.categorias ? 'rotate-180' : ''}`} />
        </button>
        {secoesAbertas.categorias && (
          <div className="px-4 pb-3 flex flex-wrap gap-2">
            {categorias.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setFiltroCategoria(c)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition ${
                  filtroCategoria === c
                    ? tema.solid
                    : escuro
                    ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className={`${cardCls} rounded-2xl overflow-hidden`}>
        <button
          type="button"
          onClick={() => alternarSecao('regime')}
          className="w-full flex items-center justify-between px-4 py-3 text-sm font-semibold"
        >
          <span>Regime de comparticipação</span>
          <ChevronDown size={16} className={`transition-transform ${secoesAbertas.regime ? 'rotate-180' : ''}`} />
        </button>
        {secoesAbertas.regime && (
          <div className="px-4 pb-3 flex gap-2">
            <button
              type="button"
              onClick={() => setRegimeEstimativa('RG')}
              className={`flex-1 px-3 py-2 rounded-xl text-xs font-semibold transition ${
                regimeEstimativa === 'RG' ? tema.solid : escuro ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-700'
              }`}
            >
              Regime Geral
            </button>
            <button
              type="button"
              onClick={() => setRegimeEstimativa('RE')}
              className={`flex-1 px-3 py-2 rounded-xl text-xs font-semibold transition ${
                regimeEstimativa === 'RE' ? tema.solid : escuro ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-700'
              }`}
            >
              Pensionista
            </button>
          </div>
        )}
      </div>

      <div className={`${cardCls} rounded-2xl overflow-hidden`}>
        <button
          type="button"
          onClick={() => alternarSecao('farmacias')}
          className="w-full flex items-center justify-between px-4 py-3 text-sm font-semibold"
        >
          <span className="flex items-center gap-2">
            <MapPin size={15} className="text-emerald-500" />
            Farmácias de Serviço
          </span>
          <ChevronDown size={16} className={`transition-transform ${secoesAbertas.farmacias ? 'rotate-180' : ''}`} />
        </button>
        {secoesAbertas.farmacias && (
          <div className="px-4 pb-3 space-y-2">
            {FARMACIAS_SERVICO.map((f) => (
              <div key={f.nome} className={`p-2.5 rounded-xl text-xs ${escuro ? 'bg-slate-800/70' : 'bg-slate-100'}`}>
                <div className="flex items-center justify-between font-semibold">
                  <span>{f.nome}</span>
                  <span className="text-emerald-500">{f.distancia}</span>
                </div>
                <p className={`mt-0.5 ${mutedCls}`}>
                  {f.morada} • {f.aberta}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className={`min-h-screen w-full max-w-full overflow-x-hidden ${bgApp} transition-colors`}>
      <style>{`
        @media print {
          body * { visibility: hidden; }
          #area-impressao, #area-impressao * { visibility: visible; }
          #area-impressao {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            background: white !important;
            color: black !important;
            padding: 24px;
          }
          .no-print { display: none !important; }
        }
      `}</style>

      {/* Cabeçalho compacto */}
      <header className={`sticky top-0 z-30 w-full border-b backdrop-blur-md no-print ${escuro ? 'bg-slate-950/90 border-slate-800' : 'bg-white/90 border-slate-200'}`}>
        <div className="max-w-6xl mx-auto px-3 sm:px-4 py-2.5 space-y-2 min-w-0">
          <div className="flex items-center justify-between gap-1.5 min-w-0">
            <button
              type="button"
              onClick={() => setPagina('home')}
              className="flex items-center gap-2 text-left min-w-0 shrink"
              title="Voltar à página inicial"
            >
              <LogoMedPreco className="w-8 h-8 sm:w-9 sm:h-9 shrink-0" />
              <div className="leading-tight min-w-0">
                <div className="font-bold text-sm sm:text-base truncate">
                  MedPreço<span className={acentoText}>.pt</span>
                </div>
                <div className={`hidden sm:block text-[10px] tracking-wider uppercase font-semibold truncate ${mutedCls}`}>
                  Comparador SNS & Parafarmácias
                </div>
              </div>
            </button>

            <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
              <div className={`hidden sm:flex items-center gap-1 px-2 py-1.5 rounded-xl border ${escuro ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-white'}`}>
                {Object.values(TEMAS_COR).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setCorTema(t.id)}
                    title={`Cor: ${t.nome}`}
                    aria-label={`Cor: ${t.nome}`}
                    className={`w-3.5 h-3.5 rounded-full transition ${t.swatch} ${
                      corTema === t.id ? 'ring-2 ring-offset-1 ring-offset-transparent ring-slate-300 scale-110' : 'opacity-65 hover:opacity-100'
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => setPagina('perfil')}
                className={`flex items-center gap-1.5 px-2 sm:px-2.5 py-1.5 sm:py-2 rounded-xl border transition ${
                  pagina === 'perfil'
                    ? `${tema.activeBorder} ${tema.solid}`
                    : escuro
                    ? 'border-slate-800 bg-slate-900 hover:bg-slate-800'
                    : 'border-slate-200 bg-white hover:bg-slate-100'
                }`}
                title="O meu perfil e histórico"
                aria-label="O meu perfil e histórico"
              >
                <User size={15} />
                <span className="hidden sm:inline text-xs font-semibold">Perfil</span>
              </button>
              <button
                type="button"
                onClick={() => setEscuro((v) => !v)}
                className={`p-1.5 sm:p-2 rounded-xl border transition ${escuro ? 'border-slate-800 bg-slate-900 text-amber-400 hover:bg-slate-800' : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'}`}
                title="Alternar tema"
                aria-label="Alternar tema"
              >
                {escuro ? <Sun size={15} /> : <Moon size={15} />}
              </button>
              <button
                type="button"
                onClick={() => setVerLista(true)}
                className={`flex items-center gap-1 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl text-xs sm:text-sm font-semibold transition shrink-0 ${tema.solid}`}
              >
                <ShoppingBag size={14} />
                <span>Lista</span>
                <span className="px-1.5 py-0.5 rounded-full bg-white/20 text-[10px] sm:text-[11px] leading-none">
                  {totalUnidades}
                </span>
              </button>
            </div>
          </div>

          <form onSubmit={submeterPesquisa} className="relative">
            <Search size={16} className={`absolute left-3.5 top-1/2 -translate-y-1/2 ${mutedCls}`} />
            <input
              type="text"
              value={pesquisa}
              onChange={(e) => setPesquisa(e.target.value)}
              placeholder="Procurar medicamento, DCI ou CNP..."
              className={`w-full pl-10 pr-9 py-2 rounded-xl text-sm focus:outline-none focus:ring-2 ${tema.ring} ${inputCls}`}
            />
            {pesquisa && (
              <button
                type="button"
                onClick={() => setPesquisa('')}
                className={`absolute right-3 top-1/2 -translate-y-1/2 ${mutedCls}`}
                aria-label="Limpar pesquisa"
              >
                <X size={15} />
              </button>
            )}
          </form>

          {/* Seletor rápido de cores visível apenas em mobile */}
          <div className="flex sm:hidden items-center justify-between pt-0.5">
            <span className={`text-[11px] font-medium ${mutedCls}`}>Cor de destaque</span>
            <div className="flex items-center gap-2">
              {Object.values(TEMAS_COR).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setCorTema(t.id)}
                  title={`Cor: ${t.nome}`}
                  aria-label={`Cor: ${t.nome}`}
                  className={`w-4 h-4 rounded-full transition ${t.swatch} ${
                    corTema === t.id ? 'ring-2 ring-offset-1 ring-offset-transparent ring-slate-300 scale-110' : 'opacity-65'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-3 sm:px-4 py-4 space-y-4 min-w-0">
        {mostrarAviso && (
          <div className="flex items-start gap-2.5 px-3.5 py-2.5 rounded-xl border border-amber-500/40 bg-amber-500/10 text-xs leading-relaxed no-print">
            <AlertTriangle size={15} className="text-amber-400 shrink-0 mt-0.5" />
            <p className={`flex-1 ${escuro ? 'text-amber-200' : 'text-amber-900'}`}>
              {fonteDados === 'api' ? (
                <>
                  <strong>Dados sincronizados:</strong> preços obtidos via API
                  {atualizadoEm ? ` (atualizado em ${atualizadoEm})` : ''}. Confirme sempre no <strong>Infomed</strong> ou na farmácia antes de decidir.
                </>
              ) : (
                <>
                  <strong>Dados indicativos (modo demonstração):</strong> preços, códigos CNP, escalões SNS e valores de lojas não estão verificados em tempo real e podem sofrer alterações. Confirme sempre no <strong>Infomed</strong> ou na farmácia antes de decidir.
                </>
              )}
            </p>
            <button
              type="button"
              onClick={() => setMostrarAviso(false)}
              className={`p-0.5 rounded hover:bg-amber-500/20 ${escuro ? 'text-amber-300' : 'text-amber-800'}`}
              aria-label="Fechar aviso"
            >
              <X size={14} />
            </button>
          </div>
        )}

        {/* ==================== PÁGINA INICIAL ==================== */}
        {pagina === 'home' && (
          <div className="space-y-6">
            <section className={`${cardCls} bg-gradient-to-br ${heroGrad} rounded-3xl p-5 sm:p-8`}>
              <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-semibold mb-3 ${acentoSoft}`}>
                <Sparkles size={13} />
                Compare e poupe na farmácia
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                Encontre o medicamento certo ao melhor preço em Portugal.
              </h1>
              <p className={`mt-2 text-sm sm:text-base max-w-2xl ${mutedCls}`}>
                Compare preços de marca e genéricos, verifique comparticipações SNS ({nomeRegime}) e prepare a sua lista para mostrar no balcão da farmácia.
              </p>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => irParaCatalogo({ categoria: 'Todas', tipo: 'Todos', receita: 'Todas' })}
                  className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition ${tema.solid}`}
                >
                  Explorar medicamentos
                </button>
                <button
                  type="button"
                  onClick={() => irParaCatalogo({ tipo: 'Genérico' })}
                  className={`px-4 py-2.5 rounded-xl border text-sm font-semibold transition ${escuro ? 'border-slate-700 hover:bg-slate-800' : 'border-slate-300 hover:bg-slate-100'}`}
                >
                  Ver Genéricos
                </button>
                <button
                  type="button"
                  onClick={() => irParaCatalogo({ abrirFarmacias: true })}
                  className={`px-4 py-2.5 rounded-xl border text-sm font-semibold flex items-center gap-1.5 transition ${escuro ? 'border-slate-700 hover:bg-slate-800' : 'border-slate-300 hover:bg-slate-100'}`}
                >
                  <MapPin size={15} className="text-emerald-500" />
                  Farmácias de Serviço
                </button>
              </div>
            </section>

            <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { titulo: 'Sem receita', desc: 'MNSRM populares', acao: () => irParaCatalogo({ receita: 'MNSRM' }), cor: 'text-emerald-400' },
                { titulo: 'Genéricos', desc: 'Mais económicos', acao: () => irParaCatalogo({ tipo: 'Genérico' }), cor: acentoText },
                { titulo: 'Favoritos', desc: `${favoritos.length} guardados`, acao: () => irParaCatalogo({ tipo: 'Favoritos' }), cor: 'text-amber-400' },
                { titulo: 'O meu perfil', desc: `${historicoEncomendas.length} encomendas`, acao: () => setPagina('perfil'), cor: 'text-sky-400' },
              ].map((item) => (
                <button
                  key={item.titulo}
                  type="button"
                  onClick={item.acao}
                  className={`${cardCls} rounded-2xl p-4 text-left ${tema.borderHover} transition`}
                >
                  <div className={`text-sm font-bold ${item.cor}`}>{item.titulo}</div>
                  <div className={`text-xs mt-0.5 ${mutedCls}`}>{item.desc}</div>
                </button>
              ))}
            </section>

            <section className="space-y-3">
              <h2 className="text-base font-bold">Categorias populares</h2>
              <div className="flex flex-wrap gap-2">
                {categorias
                  .filter((c) => c !== 'Todas')
                  .map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => irParaCatalogo({ categoria: cat, tipo: 'Todos', receita: 'Todas' })}
                      className={`${cardCls} px-4 py-2 rounded-full text-xs sm:text-sm font-medium ${tema.borderHover} transition`}
                    >
                      {cat}
                    </button>
                  ))}
              </div>
            </section>
          </div>
        )}

        {/* ==================== PÁGINA DE PERFIL ==================== */}
        {pagina === 'perfil' && (
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => setPagina('catalogo')}
                className={`inline-flex items-center gap-1.5 text-sm font-semibold hover:underline ${acentoText}`}
              >
                <ArrowLeft size={16} />
                Voltar aos medicamentos
              </button>
              <h1 className="text-lg font-bold">O meu perfil</h1>
            </div>

            <div className={`${cardCls} rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3`}>
              <div>
                <h2 className="text-sm font-bold">Aparência & Cor de destaque</h2>
                <p className={`text-xs ${mutedCls}`}>Todas as cores funcionam em modo claro e escuro.</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {Object.values(TEMAS_COR).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setCorTema(t.id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold transition ${
                      corTema === t.id
                        ? `${tema.activeBorder} ${acentoSoft}`
                        : escuro
                        ? 'border-slate-700 bg-slate-800/70'
                        : 'border-slate-200 bg-slate-100'
                    }`}
                  >
                    <span className={`w-3 h-3 rounded-full ${t.swatch}`} />
                    {t.nome}
                  </button>
                ))}
              </div>
            </div>

            <div className={`${cardCls} rounded-2xl p-4 sm:p-5 space-y-3`}>
              <h2 className="text-sm font-bold">Dados locais (guardados neste navegador)</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className={`block text-xs mb-1 ${mutedCls}`}>Nome</label>
                  <input
                    type="text"
                    value={perfil.nome}
                    onChange={(e) => setPerfil((p) => ({ ...p, nome: e.target.value }))}
                    placeholder="O seu nome"
                    className={`w-full px-3 py-2 rounded-xl text-sm ${inputCls}`}
                  />
                </div>
                <div>
                  <label className={`block text-xs mb-1 ${mutedCls}`}>E-mail (opcional)</label>
                  <input
                    type="email"
                    value={perfil.email}
                    onChange={(e) => setPerfil((p) => ({ ...p, email: e.target.value }))}
                    placeholder="exemplo@email.pt"
                    className={`w-full px-3 py-2 rounded-xl text-sm ${inputCls}`}
                  />
                </div>
                <div>
                  <label className={`block text-xs mb-1 ${mutedCls}`}>Cidade habitual</label>
                  <input
                    type="text"
                    value={perfil.cidade}
                    onChange={(e) => setPerfil((p) => ({ ...p, cidade: e.target.value }))}
                    placeholder="Ex.: Braga"
                    className={`w-full px-3 py-2 rounded-xl text-sm ${inputCls}`}
                  />
                </div>
                <div>
                  <label className={`block text-xs mb-1 ${mutedCls}`}>Regime SNS preferido</label>
                  <select
                    value={regimeEstimativa}
                    onChange={(e) => setRegimeEstimativa(e.target.value)}
                    className={`w-full px-3 py-2 rounded-xl text-sm ${inputCls}`}
                  >
                    <option value="RG">Regime Geral (RG)</option>
                    <option value="RE">Pensionista (RE)</option>
                  </select>
                </div>
              </div>
              <button
                type="button"
                onClick={() => mostrarNotificacao('Preferências de perfil guardadas.')}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${tema.solid}`}
              >
                Guardar alterações
              </button>
            </div>

            <div className={`${cardCls} rounded-2xl p-4 sm:p-5 space-y-3`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Search size={15} className={acentoText} />
                  <h2 className="text-sm font-bold">Histórico de pesquisas ({pesquisasRecentes.length})</h2>
                </div>
                {pesquisasRecentes.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setPesquisasRecentes([])}
                    className="inline-flex items-center gap-1 text-xs text-rose-400 hover:underline"
                  >
                    <Trash2 size={12} />
                    Limpar
                  </button>
                )}
              </div>
              {pesquisasRecentes.length === 0 ? (
                <p className={`text-xs ${mutedCls}`}>
                  Ainda não registou pesquisas. Pesquise um medicamento na barra superior para aparecer aqui.
                </p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {pesquisasRecentes.map((termo) => (
                    <button
                      key={termo}
                      type="button"
                      onClick={() => irParaCatalogo({ pesquisa: termo })}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition ${
                        escuro ? 'bg-slate-800 hover:bg-slate-700' : 'bg-slate-100 hover:bg-slate-200'
                      }`}
                    >
                      <History size={12} className={mutedCls} />
                      {termo}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className={`${cardCls} rounded-2xl p-4 sm:p-5 space-y-3`}>
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold">Histórico de encomendas</h2>
                {historicoEncomendas.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setHistoricoEncomendas([])}
                    className="text-xs text-rose-400 hover:underline"
                  >
                    Limpar histórico
                  </button>
                )}
              </div>
              {historicoEncomendas.length === 0 ? (
                <p className={`text-xs ${mutedCls}`}>Ainda não existem encomendas simuladas.</p>
              ) : (
                <div className="space-y-2.5">
                  {historicoEncomendas.map((enc) => (
                    <div
                      key={enc.id}
                      className={`p-3 rounded-xl flex flex-wrap items-center justify-between gap-2 ${escuro ? 'bg-slate-800/70' : 'bg-slate-100'}`}
                    >
                      <div>
                        <div className="text-sm font-semibold">
                          {enc.id} • {enc.data}
                        </div>
                        <div className={`text-xs ${mutedCls}`}>
                          {enc.farmacia} • {enc.itens.length} item(ns) • <strong>{fmtEUR(enc.total)}</strong>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => repetirPedido(enc)}
                        className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold ${tema.solid}`}
                      >
                        <RotateCcw size={13} />
                        Repetir pedido
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {/* ==================== PÁGINA DE CATÁLOGO ==================== */}
        {pagina === 'catalogo' && (
          <div className="space-y-3">
            <div className="flex items-center gap-2 lg:hidden">
              <button
                type="button"
                onClick={() => setMostrarFiltrosMobile((v) => !v)}
                className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold ${cardCls}`}
              >
                <SlidersHorizontal size={15} />
                <span>Filtros</span>
                {filtrosAtivosCount > 0 && (
                  <span className={`px-1.5 py-0.5 rounded-full text-[10px] ${tema.solid}`}>
                    {filtrosAtivosCount}
                  </span>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setSecoesAbertas((a) => ({ ...a, farmacias: true }));
                  setMostrarFiltrosMobile(true);
                }}
                className={`px-3.5 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-1.5 ${cardCls}`}
              >
                <MapPin size={15} className="text-emerald-500" />
                Farmácias
              </button>
            </div>

            {mostrarFiltrosMobile && <div className="lg:hidden">{renderFiltros()}</div>}

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
              <aside className="hidden lg:block lg:col-span-3 sticky top-28">
                {renderFiltros()}
              </aside>

              <main className="lg:col-span-9 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h1 className="text-lg font-bold">
                      {filtroCategoria === 'Todas' ? 'Todos os Medicamentos' : filtroCategoria}
                    </h1>
                    <p className={`text-xs ${mutedCls}`}>
                      {resultados.length} resultado(s) • {nomeRegime}
                      {aCarregarApi
                        ? ' • A verificar API...'
                        : fonteDados === 'api' && atualizadoEm
                        ? ` • Atualizado em ${atualizadoEm}`
                        : ' • Modo demo'}
                    </p>
                  </div>
                  {compararIds.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setVerComparador(true)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold ${tema.solid}`}
                    >
                      <Columns2 size={14} />
                      Comparar ({compararIds.length})
                    </button>
                  )}
                </div>

                {resultados.length === 0 ? (
                  <div className={`${cardCls} rounded-2xl p-8 text-center`}>
                    <p className="text-sm font-semibold">Nenhum medicamento encontrado.</p>
                    <p className={`text-xs mt-1 ${mutedCls}`}>Experimente limpar os filtros ou pesquisar outro termo.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {resultados.map((m) => {
                      const preco = precoDe(m);
                      const gen = genericoMaisBarato(m);
                      const poupanca = gen ? preco - precoDe(gen) : 0;
                      const fav = favoritos.includes(m.id);
                      const comp = compararIds.includes(m.id);
                      const foiAdicionado = adicionadoId === m.id;

                      return (
                        <article key={m.id} className={`${cardCls} rounded-2xl p-4 flex flex-col justify-between gap-3`}>
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <div className="flex flex-wrap items-center gap-1.5 mb-1">
                                  <span
                                    className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                                      m.tipo === 'Genérico'
                                        ? 'bg-emerald-500/15 text-emerald-400'
                                        : 'bg-sky-500/15 text-sky-400'
                                    }`}
                                  >
                                    {m.tipo}
                                  </span>
                                  <span
                                    className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                                      m.receita === 'MSRM'
                                        ? 'bg-rose-500/15 text-rose-400'
                                        : 'bg-slate-500/15 text-slate-400'
                                    }`}
                                  >
                                    {m.receita}
                                  </span>
                                </div>
                                <h2 className="font-bold text-sm sm:text-base">{m.nome}</h2>
                                <p className={`text-xs ${mutedCls}`}>
                                  {m.dci} • {m.dosagem} • {m.forma}
                                </p>
                              </div>
                              <div className="text-right shrink-0">
                                <div className={`text-lg font-extrabold ${acentoText}`}>{fmtEUR(preco)}</div>
                                <div className={`text-[10px] ${mutedCls}`}>CNP {m.cnp}</div>
                              </div>
                            </div>

                            {gen && (
                              <div className="mt-2.5 p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-between gap-2 text-xs">
                                <span className="text-emerald-400 font-medium">
                                  Poupe {fmtEUR(poupanca)} com <strong>{gen.nome}</strong>
                                </span>
                                <button
                                  type="button"
                                  onClick={() => alterarQtd(gen.id, 1)}
                                  className="px-2 py-1 rounded-lg bg-emerald-600 text-white text-[10px] font-semibold shrink-0"
                                >
                                  + Genérico
                                </button>
                              </div>
                            )}
                          </div>

                          <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-800/40">
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => alternarFavorito(m.id)}
                                className={`p-2 rounded-xl border transition ${
                                  fav
                                    ? 'border-amber-500/50 bg-amber-500/15 text-amber-400'
                                    : escuro
                                    ? 'border-slate-700 text-slate-400 hover:text-amber-400'
                                    : 'border-slate-200 text-slate-500 hover:text-amber-500'
                                }`}
                                title="Favorito"
                                aria-label="Favorito"
                              >
                                <Star size={14} fill={fav ? 'currentColor' : 'none'} />
                              </button>
                              <button
                                type="button"
                                onClick={() => alternarComparar(m.id)}
                                className={`p-2 rounded-xl border transition ${
                                  comp
                                    ? `${tema.activeBorder} ${acentoSoft}`
                                    : escuro
                                    ? 'border-slate-700 text-slate-400'
                                    : 'border-slate-200 text-slate-500'
                                }`}
                                title="Comparar"
                                aria-label="Comparar"
                              >
                                <Columns2 size={14} />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => alterarQtd(m.id, 1)}
                              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
                                foiAdicionado ? 'bg-emerald-600 text-white' : tema.solid
                              }`}
                            >
                              {foiAdicionado ? (
                                <>
                                  <Check size={14} />
                                  Adicionado
                                </>
                              ) : (
                                <>
                                  <Plus size={14} />
                                  Lista
                                </>
                              )}
                            </button>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </main>
            </div>
          </div>
        )}
      </div>

      {/* ==================== MODAL: A MINHA LISTA ==================== */}
      {verLista && (
        <div className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className={`${cardCls} w-full max-w-2xl rounded-t-3xl sm:rounded-3xl max-h-[90vh] flex flex-col overflow-hidden`}>
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800/50 no-print">
              <div>
                <h2 className="font-bold text-base">A minha lista ({totalUnidades})</h2>
                <p className={`text-xs ${mutedCls}`}>{nomeRegime}</p>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setModoBalcao((v) => !v)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition ${
                    modoBalcao
                      ? `${tema.activeBorder} ${acentoSoft}`
                      : escuro
                      ? 'border-slate-700 hover:bg-slate-800'
                      : 'border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {modoBalcao ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
                  <span>Modo Balcão</span>
                </button>
                <button
                  type="button"
                  onClick={() => setVerLista(false)}
                  className="p-1.5 rounded-xl hover:bg-slate-500/20"
                  aria-label="Fechar lista"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div id="area-impressao" className="p-5 overflow-y-auto space-y-3 flex-1">
              {cestoDetalhado.length === 0 ? (
                <div className="py-10 text-center space-y-2">
                  <ShoppingBag size={32} className={`mx-auto ${mutedCls}`} />
                  <p className="text-sm font-semibold">A sua lista está vazia.</p>
                  <p className={`text-xs ${mutedCls}`}>Adicione medicamentos para comparar preços e preparar o seu pedido.</p>
                </div>
              ) : (
                <>
                  {cestoDetalhado.map((item) => {
                    const alt = genericoMaisBarato(item);
                    return (
                      <div
                        key={item.id}
                        className={`p-3 rounded-2xl ${escuro ? 'bg-slate-800/70' : 'bg-slate-100'}`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <div className={`font-bold ${modoBalcao ? 'text-xl' : 'text-sm'}`}>
                              {item.qtd}x {item.nome}
                            </div>
                            <div className={`${modoBalcao ? 'text-base' : 'text-xs'} ${mutedCls}`}>
                              {item.dci} • {item.dosagem} • CNP {item.cnp}
                            </div>
                          </div>
                          <div className={`font-bold shrink-0 ${modoBalcao ? 'text-xl' : 'text-sm'}`}>
                            {fmtEUR(item.subtotal)}
                          </div>
                        </div>

                        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 no-print">
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => alterarQtd(item.id, -1)}
                              className="p-1.5 rounded-lg bg-slate-500/20 hover:bg-slate-500/30"
                              aria-label="Diminuir quantidade"
                            >
                              <Minus size={13} />
                            </button>
                            <span className="w-6 text-center text-sm font-semibold">{item.qtd}</span>
                            <button
                              type="button"
                              onClick={() => alterarQtd(item.id, 1)}
                              className="p-1.5 rounded-lg bg-slate-500/20 hover:bg-slate-500/30"
                              aria-label="Aumentar quantidade"
                            >
                              <Plus size={13} />
                            </button>
                          </div>
                          {alt && (
                            <button
                              type="button"
                              onClick={() => trocarPorGenerico(item.id, alt.id)}
                              className="text-[11px] font-semibold text-emerald-400 hover:underline"
                            >
                              Trocar por {alt.nome} ({fmtEUR(precoDe(alt))})
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}

                  <div className={`p-4 rounded-2xl border ${escuro ? 'border-slate-700 bg-slate-800/40' : 'border-slate-200 bg-slate-50'}`}>
                    <div className="flex items-center justify-between font-bold text-base">
                      <span>Total estimado</span>
                      <span className={acentoText}>{fmtEUR(totalCesto)}</span>
                    </div>
                    <p className={`text-xs mt-1 ${mutedCls}`}>
                      Para tratamento contínuo: ~{fmtEUR(totalCesto)}/mês • ~{fmtEUR(totalCesto * 12)}/ano
                    </p>
                    {poupancaCestoGenericos > 0 && (
                      <p className="text-xs mt-1 text-emerald-400 font-semibold">
                        Poupança estimada com genéricos: {fmtEUR(poupancaCestoGenericos)}/mês ({fmtEUR(poupancaCestoGenericos * 12)}/ano)
                      </p>
                    )}
                  </div>
                </>
              )}
            </div>

            {cestoDetalhado.length > 0 && (
              <div className="p-4 border-t border-slate-800/50 space-y-2 no-print">
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={copiarLista}
                    className={`flex items-center justify-center gap-1 py-2 rounded-xl text-xs font-semibold ${escuro ? 'bg-slate-800 hover:bg-slate-700' : 'bg-slate-100 hover:bg-slate-200'}`}
                  >
                    {copiadoLista ? <Check size={14} /> : <Copy size={14} />}
                    {copiadoLista ? 'Copiado' : 'Copiar'}
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className={`flex items-center justify-center gap-1 py-2 rounded-xl text-xs font-semibold ${escuro ? 'bg-slate-800 hover:bg-slate-700' : 'bg-slate-100 hover:bg-slate-200'}`}
                  >
                    <Printer size={14} />
                    Imprimir
                  </button>
                  <button
                    type="button"
                    onClick={partilharWhatsApp}
                    className="flex items-center justify-center gap-1 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold"
                  >
                    <Share2 size={14} />
                    WhatsApp
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setVerLista(false);
                    setEncomendaFeita(null);
                    setVerCheckout(true);
                  }}
                  className={`w-full py-2.5 rounded-xl text-sm font-semibold ${tema.solid}`}
                >
                  Comprar agora (Simulação)
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================== MODAL: CHECKOUT SIMULADO ==================== */}
      {verCheckout && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`${cardCls} w-full max-w-md rounded-3xl p-5 space-y-4`}>
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-base">
                {encomendaFeita ? 'Pedido registado' : 'Finalizar encomenda (Simulação)'}
              </h2>
              <button type="button" onClick={() => setVerCheckout(false)} className="p-1 rounded-lg hover:bg-slate-500/20">
                <X size={18} />
              </button>
            </div>

            {encomendaFeita ? (
              <div className="text-center space-y-3 py-3">
                <CheckCircle2 size={44} className="mx-auto text-emerald-500" />
                <div className="font-bold text-lg">{encomendaFeita.id}</div>
                <p className={`text-xs ${mutedCls}`}>
                  {encomendaFeita.farmacia} • Total: <strong>{fmtEUR(encomendaFeita.total)}</strong>
                </p>
                <button
                  type="button"
                  onClick={() => setVerCheckout(false)}
                  className={`w-full py-2.5 rounded-xl text-sm font-semibold ${tema.solid}`}
                >
                  Concluir
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setMetodoEntrega('levantamento')}
                    className={`p-3 rounded-xl border text-xs font-semibold flex flex-col items-center gap-1 ${
                      metodoEntrega === 'levantamento'
                        ? `${tema.activeBorder} ${acentoSoft}`
                        : escuro
                        ? 'border-slate-700'
                        : 'border-slate-200'
                    }`}
                  >
                    <Store size={16} />
                    Levantamento
                  </button>
                  <button
                    type="button"
                    onClick={() => setMetodoEntrega('entrega')}
                    className={`p-3 rounded-xl border text-xs font-semibold flex flex-col items-center gap-1 ${
                      metodoEntrega === 'entrega'
                        ? `${tema.activeBorder} ${acentoSoft}`
                        : escuro
                        ? 'border-slate-700'
                        : 'border-slate-200'
                    }`}
                  >
                    <Truck size={16} />
                    Entrega
                  </button>
                </div>

                {metodoEntrega === 'levantamento' && (
                  <div>
                    <label className={`block text-xs mb-1 ${mutedCls}`}>Farmácia para levantamento</label>
                    <select
                      value={indiceFarmacia}
                      onChange={(e) => setIndiceFarmacia(Number(e.target.value))}
                      className={`w-full px-3 py-2 rounded-xl text-xs ${inputCls}`}
                    >
                      {FARMACIAS_SERVICO.map((f, idx) => (
                        <option key={f.nome} value={idx}>
                          {f.nome} ({f.distancia}) — {f.stockDisponivel ? 'Em stock' : 'Stock limitado'}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {temMSRM && (
                  <div>
                    <label className={`flex items-center gap-1 text-xs mb-1 ${mutedCls}`}>
                      <FileText size={13} />
                      N.º / Código da Receita Médica (MSRM)
                    </label>
                    <input
                      type="text"
                      value={codigoReceita}
                      onChange={(e) => setCodigoReceita(e.target.value)}
                      placeholder="Ex.: 1234567890123456789"
                      className={`w-full px-3 py-2 rounded-xl text-xs ${inputCls}`}
                    />
                  </div>
                )}

                <div className="flex gap-2">
                  {[
                    { id: 'mbway', label: 'MB WAY' },
                    { id: 'cartao', label: 'Cartão' },
                  ].map((pg) => (
                    <button
                      key={pg.id}
                      type="button"
                      onClick={() => setMetodoPagamento(pg.id)}
                      className={`flex-1 py-2 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1 ${
                        metodoPagamento === pg.id
                          ? `${tema.activeBorder} ${acentoSoft}`
                          : escuro
                          ? 'border-slate-700'
                          : 'border-slate-200'
                      }`}
                    >
                      <CreditCard size={13} />
                      {pg.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={confirmarEncomenda}
                  className={`w-full py-2.5 rounded-xl text-sm font-semibold ${tema.solid}`}
                >
                  Confirmar ({fmtEUR(totalCesto)})
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* ==================== MODAL: COMPARADOR ==================== */}
      {verComparador && (
        <div className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`${cardCls} w-full max-w-3xl rounded-3xl p-5 space-y-4 max-h-[85vh] overflow-y-auto`}>
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-base">Comparar medicamentos</h2>
              <button type="button" onClick={() => setVerComparador(false)} className="p-1 rounded-lg hover:bg-slate-500/20">
                <X size={18} />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {compararIds.map((id) => {
                const m = medicamentosPorId[id];
                if (!m) return null;
                return (
                  <div key={id} className={`p-3 rounded-2xl ${escuro ? 'bg-slate-800/70' : 'bg-slate-100'}`}>
                    <div className="flex justify-between items-start gap-2">
                      <div className="font-bold text-sm">{m.nome}</div>
                      <button type="button" onClick={() => alternarComparar(id)} className={mutedCls}>
                        <X size={14} />
                      </button>
                    </div>
                    <p className={`text-xs mt-1 ${mutedCls}`}>{m.dci}</p>
                    <p className={`text-xs ${mutedCls}`}>
                      {m.dosagem} • {m.forma}
                    </p>
                    <p className={`text-lg font-extrabold mt-2 ${acentoText}`}>{fmtEUR(precoDe(m))}</p>
                    <p className={`text-[11px] ${mutedCls}`}>
                      {m.tipo} • {m.receita}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Notificação flutuante (Toast) */}
      {notificacao && (
        <div className="fixed bottom-4 right-4 z-50 max-w-sm px-4 py-3 rounded-2xl bg-slate-900 border border-slate-700 text-white text-xs font-medium shadow-xl flex items-center gap-3 no-print">
          <span className="flex-1">{notificacao}</span>
          <button
            type="button"
            onClick={() => setNotificacao(null)}
            className="text-slate-400 hover:text-white"
            aria-label="Fechar notificação"
          >
            <X size={14} />
          </button>
        </div>
      )}
    </div>
  );
}