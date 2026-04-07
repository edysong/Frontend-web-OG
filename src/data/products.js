export const PRODUCTS = [
  {
    id: 1,
    name: "Lentes Digitales Premium",
    category: "digital",
    categoryLabel: "Digital",
    price: 185000,
    emoji: "👓",
    badge: "Más vendido",
    description:
      "Diseñados para uso prolongado frente a pantallas. Reducen la fatiga ocular con filtro de luz azul integrado y recubrimiento antirreflejo de alta definición.",
    features: [
      "Filtro de luz azul integrado",
      "Antirreflejo de alta definición",
      "Recubrimiento antirayones",
      "Garantía 12 meses",
    ],
    stock: true,
  },
  {
    id: 2,
    name: "Lentes Monofocales HD",
    category: "monofocal",
    categoryLabel: "Monofocal",
    price: 145000,
    emoji: "🔍",
    badge: null,
    description:
      "Alta precisión y nitidez visual para corrección de miopía, hipermetropía y astigmatismo. Fabricados con polímero de índice alto para máxima delgadez.",
    features: [
      "Índice refractivo alto (1.67)",
      "Nitidez superior en 360°",
      "Peso ultraligero",
      "Antirreflejo incluido",
    ],
    stock: true,
  },
  {
    id: 3,
    name: "Lentes Fotocromáticos",
    category: "foto",
    categoryLabel: "Fotocromático",
    price: 220000,
    emoji: "🌞",
    badge: "Nuevo",
    description:
      "Se adaptan automáticamente a la intensidad de la luz, oscureciéndose al exterior y aclarándose en interiores. Protección UV400 certificada.",
    features: [
      "Transición automática luz/sombra",
      "Protección UV400",
      "No requiere gafas de sol adicionales",
      "Disponible en varias tonalidades",
    ],
    stock: true,
  },
  {
    id: 4,
    name: "Montura Titanio Slim",
    category: "montura",
    categoryLabel: "Montura",
    price: 320000,
    emoji: "🕶️",
    badge: "Premium",
    description:
      "Montura de titanio puro de grado aeronáutico, ultrafina y flexible. Ergonomía perfecta con ajuste personalizado para máxima comodidad diaria.",
    features: [
      "Titanio puro grado aeronáutico",
      "Ultraligera (menos de 12g)",
      "Flexible y resistente",
      "Bisagras de resorte",
    ],
    stock: true,
  },
  {
    id: 5,
    name: "Lentes Progresivos Elite",
    category: "progresivo",
    categoryLabel: "Progresivo",
    price: 385000,
    emoji: "✨",
    badge: "Top",
    description:
      "Solución completa para presbicia con zonas de visión perfectamente diferenciadas: lejos, intermedio y cerca. Diseño digital personalizado.",
    features: [
      "Corrección lejos, intermedio y cerca",
      "Diseño digital personalizado",
      "Zona de transición suave",
      "Compatible con monturas modernas",
    ],
    stock: true,
  },
  {
    id: 6,
    name: "Kit Sol + Fórmula",
    category: "sol",
    categoryLabel: "Sol",
    price: 275000,
    emoji: "😎",
    badge: null,
    description:
      "Lentes de sol formulados con graduación. Combina protección solar máxima con corrección visual. Polarizado para máxima claridad.",
    features: [
      "Graduación incorporada",
      "Polarizado 100%",
      "Protección UV400",
      "Recubrimiento antirayones",
    ],
    stock: false,
  },
];

export const CATEGORIES = [
  { id: "all",        label: "Todos" },
  { id: "digital",   label: "Digital" },
  { id: "monofocal", label: "Monofocal" },
  { id: "foto",      label: "Fotocromático" },
  { id: "montura",   label: "Monturas" },
  { id: "progresivo",label: "Progresivos" },
  { id: "sol",       label: "Sol" },
];

export function formatPrice(price) {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

export function getProductById(id) {
  return PRODUCTS.find((p) => p.id === Number(id)) || null;
}
