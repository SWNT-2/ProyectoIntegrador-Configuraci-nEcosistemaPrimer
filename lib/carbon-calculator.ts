export type ActivityCategory = "food" | "transport" | "energy" | "other";

export interface CarbonActivity {
  description: string;
  category: ActivityCategory;
  amount: number;
  unit: string;
  co2Kg: number;
}

export interface CarbonResult {
  activities: CarbonActivity[];
  totalCo2Kg: number;
  summary: string;
}

interface EmissionRule {
  keywords: string[];
  category: ActivityCategory;
  unit: string;
  co2PerUnit: number;
  defaultAmount?: number;
  label: string;
}

const EMISSION_RULES: EmissionRule[] = [
  {
    keywords: ["carne", "res", "ternera", "cerdo", "pollo asado con piel"],
    category: "food",
    unit: "porción",
    co2PerUnit: 5.4,
    defaultAmount: 1,
    label: "Consumo de carne",
  },
  {
    keywords: ["pollo", "pescado", "marisco"],
    category: "food",
    unit: "porción",
    co2PerUnit: 1.8,
    defaultAmount: 1,
    label: "Proteína animal ligera",
  },
  {
    keywords: ["vegetariano", "vegano", "ensalada", "verdura", "fruta", "legumbre"],
    category: "food",
    unit: "comida",
    co2PerUnit: 0.5,
    defaultAmount: 1,
    label: "Comida vegetal",
  },
  {
    keywords: ["bus", "autobús", "autobus", "micro", "colectivo"],
    category: "transport",
    unit: "km",
    co2PerUnit: 0.089,
    label: "Transporte en bus",
  },
  {
    keywords: ["coche", "auto", "carro", "automóvil", "automovil", "conducí", "conduje", "manejé", "maneje"],
    category: "transport",
    unit: "km",
    co2PerUnit: 0.21,
    label: "Transporte en coche",
  },
  {
    keywords: ["tren", "metro", "subte", "subway"],
    category: "transport",
    unit: "km",
    co2PerUnit: 0.041,
    label: "Transporte en tren/metro",
  },
  {
    keywords: ["avión", "avion", "vuelo", "volé", "vole"],
    category: "transport",
    unit: "km",
    co2PerUnit: 0.255,
    label: "Vuelo en avión",
  },
  {
    keywords: ["bicicleta", "bici", "ciclé", "cicle", "pedaleé", "pedalee"],
    category: "transport",
    unit: "km",
    co2PerUnit: 0.0,
    label: "Transporte en bicicleta",
  },
  {
    keywords: ["caminé", "camine", "caminata", "a pie"],
    category: "transport",
    unit: "km",
    co2PerUnit: 0.0,
    label: "Caminata",
  },
  {
    keywords: ["moto", "motocicleta", "scooter"],
    category: "transport",
    unit: "km",
    co2PerUnit: 0.113,
    label: "Transporte en moto",
  },
  {
    keywords: ["uber", "taxi", "cabify", "didi"],
    category: "transport",
    unit: "km",
    co2PerUnit: 0.21,
    label: "Transporte en taxi/Uber",
  },
  {
    keywords: ["luz", "electricidad", "aire acondicionado", "calefacción", "calefaccion"],
    category: "energy",
    unit: "kWh",
    co2PerUnit: 0.45,
    defaultAmount: 5,
    label: "Consumo eléctrico",
  },
];

function extractDistance(text: string): number | null {
  const patterns = [
    /(\d+(?:[.,]\d+)?)\s*(?:km|kilómetros|kilometros|k\b)/i,
    /(?:viaj[eé]|recorr[ií]|conduj[eé]|manej[eé]|vol[eé]|pedale[eé]|camine[eé])\w*\s+(?:\w+\s+){0,3}(\d+(?:[.,]\d+)?)/i,
  ];

  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match) {
      return parseFloat(match[1].replace(",", "."));
    }
  }
  return null;
}

function extractKwh(text: string): number | null {
  const match = text.match(/(\d+(?:[.,]\d+)?)\s*(?:kwh|kilovatios?)/i);
  return match ? parseFloat(match[1].replace(",", ".")) : null;
}

function normalizeText(text: string): string {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

export function parseNaturalLanguage(input: string): CarbonResult {
  const normalized = normalizeText(input);
  const activities: CarbonActivity[] = [];
  const matchedRules = new Set<number>();

  for (let i = 0; i < EMISSION_RULES.length; i++) {
    const rule = EMISSION_RULES[i];
    const matched = rule.keywords.some((kw) => normalized.includes(normalizeText(kw)));

    if (matched && !matchedRules.has(i)) {
      matchedRules.add(i);

      let amount = rule.defaultAmount ?? 1;

      if (rule.unit === "km") {
        const distance = extractDistance(normalized);
        if (distance !== null) amount = distance;
      } else if (rule.unit === "kWh") {
        const kwh = extractKwh(normalized);
        if (kwh !== null) amount = kwh;
      }

      const co2Kg = Math.round(amount * rule.co2PerUnit * 100) / 100;

      activities.push({
        description: rule.label,
        category: rule.category,
        amount,
        unit: rule.unit,
        co2Kg,
      });
    }
  }

  const totalCo2Kg = Math.round(activities.reduce((sum, a) => sum + a.co2Kg, 0) * 100) / 100;

  let summary: string;
  if (activities.length === 0) {
    summary =
      "No detectamos actividades conocidas. Intenta describir acciones como: comer carne, viajar en bus, conducir, usar electricidad.";
  } else if (totalCo2Kg === 0) {
    summary = "¡Excelente! Tus actividades de hoy tienen huella de carbono cero. Sigue así.";
  } else if (totalCo2Kg < 5) {
    summary = "Huella baja. Estás por debajo del promedio diario global (~16 kg CO₂).";
  } else if (totalCo2Kg < 16) {
    summary = "Huella moderada. Considera alternativas sostenibles para reducir tu impacto.";
  } else {
    summary = "Huella elevada. Pequeños cambios en transporte y alimentación pueden marcar la diferencia.";
  }

  return { activities, totalCo2Kg, summary };
}

export function getCategoryIcon(category: ActivityCategory): string {
  const icons: Record<ActivityCategory, string> = {
    food: "🍽️",
    transport: "🚌",
    energy: "⚡",
    other: "📋",
  };
  return icons[category];
}

export function getCategoryLabel(category: ActivityCategory): string {
  const labels: Record<ActivityCategory, string> = {
    food: "Alimentación",
    transport: "Transporte",
    energy: "Energía",
    other: "Otros",
  };
  return labels[category];
}
