
import type { Virtue, Scores } from './types';
import { HeartIcon, SunIcon, SparklesIcon, ClockIcon, GiftIcon, ShieldCheckIcon, CloudIcon, UserGroupIcon, ScaleIcon } from './components/Icons';

export const VIRTUES: Virtue[] = [
  {
    id: "amor",
    name: "Amor",
    question: "¿Cómo manifiesto amor genuino en mis relaciones diarias?",
    description: "Un amor incondicional y sacrificial que busca el bien de los demás.",
    verses: ["1 Corintios 13:4-7", "Juan 13:34-35"],
    tips: ["Escucha activamente a alguien sin interrumpir.", "Realiza un acto de servicio anónimo.", "Expresa verbalmente tu aprecio por alguien cercano."],
    icon: HeartIcon,
  },
  {
    id: "gozo",
    name: "Gozo",
    question: "¿Mantengo gozo en medio de las dificultades?",
    description: "Una alegría profunda y duradera que no depende de las circunstancias.",
    verses: ["Filipenses 4:4", "Nehemías 8:10"],
    tips: ["Escribe tres cosas por las que estás agradecido cada día.", "Celebra los pequeños logros.", "Comparte una buena noticia con un amigo."],
    icon: SunIcon,
  },
  {
    id: "paz",
    name: "Paz",
    question: "¿Experimento paz interior en situaciones estresantes?",
    description: "Una calma y tranquilidad interna que viene de confiar en Dios.",
    verses: ["Filipenses 4:6-7", "Juan 14:27"],
    tips: ["Dedica 5 minutos a la meditación y oración en silencio.", "Ante una situación estresante, respira profundo antes de reaccionar.", "Delega una tarea que te abrume."],
    icon: SparklesIcon,
  },
  {
    id: "paciencia",
    name: "Paciencia",
    question: "¿Cómo manejo la espera y las frustraciones?",
    description: "La capacidad de soportar dificultades o demoras sin quejarse.",
    verses: ["Romanos 12:12", "Santiago 5:7-8"],
    tips: ["Practica la espera consciente en una fila sin usar el celular.", "Cuando te sientas impaciente, cuenta hasta diez antes de hablar.", "Establece metas realistas para tus proyectos."],
    icon: ClockIcon,
  },
  {
    id: "benignidad",
    name: "Benignidad",
    question: "¿Practico actos de bondad espontáneos?",
    description: "Una amabilidad y gentileza genuina en el trato con los demás.",
    verses: ["Efesios 4:32", "Lucas 6:35"],
    tips: ["Ofrece un cumplido sincero a un compañero o amigo.", "Cede tu asiento o lugar a alguien.", "Deja una nota de ánimo para un familiar."],
    icon: GiftIcon,
  },
  {
    id: "bondad",
    name: "Bondad",
    question: "¿Mi carácter refleja la bondad de Dios?",
    description: "Integridad moral y un deseo activo de hacer el bien.",
    verses: ["Gálatas 6:10", "2 Tesalonicenses 1:11"],
    tips: ["Defiende a alguien que está siendo tratado injustamente.", "Contribuye a una causa benéfica.", "Ofrece tu ayuda en una tarea comunitaria."],
    icon: ShieldCheckIcon,
  },
  {
    id: "fe",
    name: "Fe",
    question: "¿Confío en Dios en todas las circunstancias?",
    description: "Una confianza firme y segura en Dios y sus promesas.",
    verses: ["Hebreos 11:1", "2 Corintios 5:7"],
    tips: ["Lee una historia bíblica sobre la fe (ej. Abraham, David).", "Ora sobre un área de tu vida donde necesites más confianza en Dios.", "Da un pequeño paso fuera de tu zona de confort."],
    icon: CloudIcon,
  },
  {
    id: "mansedumbre",
    name: "Mansedumbre",
    question: "¿Tengo un espíritu humilde y enseñable?",
    description: "Fuerza bajo control; ser sumiso a Dios y considerado con los demás.",
    verses: ["Mateo 5:5", "Colosenses 3:12"],
    tips: ["Pide opinión sobre un tema en el que crees tener la razón.", "Admite un error y discúlpate.", "Permite que otros tomen el crédito por un trabajo en equipo."],
    icon: UserGroupIcon,
  },
  {
    id: "templanza",
    name: "Templanza",
    question: "¿Ejercito autocontrol en mis decisiones?",
    description: "Dominio propio y moderación en pensamientos, sentimientos y acciones.",
    verses: ["1 Corintios 9:25", "2 Pedro 1:5-6"],
    tips: ["Establece un límite de tiempo para redes sociales y cúmplelo.", "Elige una opción saludable en tu próxima comida.", "Piensa en las consecuencias a largo plazo antes de una compra impulsiva."],
    icon: ScaleIcon,
  },
];

export const INITIAL_SCORES: Scores = {
  amor: 5,
  gozo: 5,
  paz: 5,
  paciencia: 5,
  benignidad: 5,
  bondad: 5,
  fe: 5,
  mansedumbre: 5,
  templanza: 5,
};

export const INSPIRATIONAL_QUOTES: string[] = [
  "El fruto auténtico no se fuerza, se cultiva.",
  "Tu crecimiento espiritual es un viaje, no un destino.",
  "Dios está más interesado en tu carácter que en tu comodidad.",
  "Los árboles fuertes tienen raíces profundas.",
  "Cada día es una nueva oportunidad para crecer.",
];
