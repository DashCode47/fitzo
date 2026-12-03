// Shared content for the landing page. Keep facts here so every section stays consistent.

const WHATSAPP_NUMBER = "593978724619";

export function whatsappLink(message = "Hola, me interesa una demo de Fitzo para mi gimnasio 💪") {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_DEMO = whatsappLink();

export const STORE_LINKS = {
  appStore: "https://apps.apple.com/us/app/fitzo/id6824596481",
  googlePlay: "https://play.google.com/store/apps/details?id=com.fitzo.one",
};

export type Plan = {
  id: "base" | "completo";
  // TODO: confirm plan names.
  name: string;
  price: number;
  description: string;
  features: string[];
  highlighted?: boolean;
};

const baseFeatures = [
  "App para tus miembros en iOS y Android",
  "Tu marca: colores, logo y nombre del ranking",
  "Check-in automático por geolocalización",
  "Rankings y rangos por fuerza",
  "Rutinas, plan semanal y progresión",
  "Catálogo de productos",
  "Notificaciones push automáticas",
  "Configuración incluida y soporte 24/7",
];

export const PLANS: Plan[] = [
  {
    id: "base",
    name: "Base",
    price: 35,
    description: "Todo lo que necesitas para gamificar tu gimnasio y retener a tus miembros.",
    features: baseFeatures,
  },
  {
    id: "completo",
    name: "Completo",
    price: 45,
    description: "Todo lo del plan Base, más nutrición con IA y comunidad para tus miembros.",
    features: ["Todo lo del plan Base", "Nutrición con IA", "Comunidad"],
    highlighted: true,
  },
];

export const PLAN_TERMS = "Por gimnasio, al mes · USD · 1 mes gratis, sin tarjeta, sin contratos";

export const FAQS = [
  {
    q: "¿Cuánto cuesta Fitzo?",
    a: "Hay dos planes por gimnasio: Base a $35/mes y Completo a $45/mes. El plan Completo incluye todo lo del Base, más nutrición con IA y comunidad.",
  },
  {
    q: "¿Hay prueba gratis?",
    a: "Sí. El primer mes es gratis y no te pedimos tarjeta de crédito.",
  },
  {
    q: "¿Tengo que firmar un contrato?",
    a: "No. No hay contratos: puedes cancelar cuando quieras.",
  },
  {
    q: "¿Cuánto tarda en estar listo mi gimnasio?",
    a: "Tu gimnasio queda listo en 24 horas. Tú nos das los datos básicos y nosotros configuramos todo: perfiles, notificaciones y personalización.",
  },
  {
    q: "¿Mis miembros verán mi marca?",
    a: "Sí. Desde el panel de administración personalizas los colores, el logo, el nombre del ranking, las recompensas, los banners y las promociones.",
  },
  {
    q: "¿En qué teléfonos funciona la app?",
    a: "La app para miembros está disponible en iOS y Android.",
  },
  {
    q: "¿Cómo se registra la asistencia de mis miembros?",
    a: "Fitzo detecta automáticamente la entrada y salida del gimnasio mediante geolocalización. Cada entrenamiento validado suma XP, mantiene la racha y cuenta para el ranking.",
  },
  {
    q: "¿Necesito un nutricionista para ofrecer planes de alimentación?",
    a: "No. Con el plan Completo, Fitzo calcula automáticamente las calorías y los macros según el peso, la altura, la edad y el objetivo de cada miembro, y le asigna un plan de alimentación.",
  },
];
