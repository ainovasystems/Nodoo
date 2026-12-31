// Datos del negocio. Fuente única para la web pública, los datos
// estructurados (SEO/AEO) y la demo de gestión.

export const SITE = {
  name: 'NODO Business Club',
  shortName: 'NODO',
  tagline: 'Where things start to happen',
  description:
    'Comunidad de profesionales, emprendedores y empresarios en A Coruña, Lugo y online: networking, centro de negocios y espacios de trabajo. Sin matrícula y sin permanencia.',
  email: 'info@nodobc.com',
  phone: '+34 611 724 527',
  phoneHref: '+34611724527',
  instagram: 'https://www.instagram.com/nodo.business/',
  linkedin: 'https://www.linkedin.com/company/nodo-business-club/',
} as const;

export type SedeId = 'coruna' | 'lugo';

export interface Sede {
  id: SedeId;
  slug: string;
  city: string;
  name: string;
  street: string;
  locality: string;
  region: string;
  mapsUrl: string;
  /** Horario publicado. `null` = pendiente de confirmar: no se muestra ni se marca. */
  hours: { opens: string; closes: string; label: string } | null;
  intro: string;
}

export const SEDES: Sede[] = [
  {
    id: 'coruna',
    slug: 'centro-de-negocios-a-coruna',
    city: 'A Coruña',
    name: 'NODO Business Club A Coruña',
    street: 'Avenida Linares Rivas, 5, 3º',
    locality: 'A Coruña',
    region: 'A Coruña',
    mapsUrl: 'https://maps.app.goo.gl/HskTP73yazNzW4Ru8',
    hours: { opens: '07:00', closes: '00:00', label: '07:00 – 00:00' },
    intro:
      'La comunidad NODO en A Coruña, frente al puerto. Puestos de trabajo, sala de reuniones, sala ejecutiva y un estudio con vistas al mar.',
  },
  {
    id: 'lugo',
    slug: 'centro-de-negocios-lugo',
    city: 'Lugo',
    name: 'NODO Business Club Lugo',
    street: 'Estrada da Granxa, 2, entreplanta',
    locality: 'Lugo',
    region: 'Lugo',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Estrada+da+Granxa+2+Lugo',
    hours: null,
    intro:
      'La comunidad NODO en Lugo, en Estrada da Granxa. Las mismas conexiones, ahora también aquí.',
  },
];

export const sedeById = (id: SedeId) => SEDES.find((s) => s.id === id)!;

export interface Photo {
  /** Nombre base en /public/img (sin sufijo de ancho ni extensión). */
  src: string;
  alt: string;
  w: number;
  h: number;
}

export interface Espacio {
  slug: string;
  name: string;
  kind: string;
  summary: string;
  lead: string;
  capacity: number | null;
  hours: string | null;
  highlights: string[];
  details: { title: string; text: string }[];
  photos: Photo[];
}

export const ESPACIOS: Espacio[] = [
  {
    slug: 'the-hive',
    name: 'The Hive',
    kind: 'Sala de trabajo',
    summary: 'Tu puesto de trabajo diario, con cajonera personal y una comunidad profesional alrededor.',
    lead: 'La sala de trabajo de NODO: puestos asignados, mobiliario ergonómico y el ritmo de trabajo de quien viene a avanzar.',
    capacity: null,
    hours: null,
    highlights: [
      'Puesto personal asignado',
      'Silla ergonómica y cajonera personal',
      'WiFi de alta velocidad',
      'Acceso a las zonas comunes',
    ],
    details: [
      {
        title: 'Puestos de trabajo',
        text: 'Mesa propia, cajonera personal y silla ergonómica de alta calidad. Llegas, te sientas y trabajas.',
      },
      {
        title: 'Zonas de colaboración',
        text: 'Mesas pensadas tanto para profesionales independientes como para equipos pequeños.',
      },
      { title: 'Conectividad', text: 'Conexión WiFi de alta velocidad en toda la sala.' },
      {
        title: 'Comunidad profesional',
        text: 'Un entorno de networking empresarial, productivo y dinámico, donde surgen colaboraciones entre marcas y profesionales.',
      },
    ],
    photos: [
      { src: 'hive-1', alt: 'Sala de trabajo The Hive con mesas de madera, sillas ergonómicas y cajoneras', w: 6000, h: 4000 },
      { src: 'hive-2', alt: 'Puestos de trabajo de The Hive junto a plantas naturales y lámparas de pie', w: 6000, h: 4000 },
      { src: 'hive-3', alt: 'Vista de The Hive con luz natural entrando por los ventanales', w: 2974, h: 3717 },
      { src: 'hive-4', alt: 'Mesas de trabajo individuales en The Hive', w: 3200, h: 4000 },
    ],
  },
  {
    slug: 'chatroom',
    name: 'Chatroom',
    kind: 'Sala de reuniones',
    summary: 'Sala de reuniones para 10 personas con videoconferencia, pantalla y pizarra.',
    lead: 'Una sala corporativa para reunirte con clientes o con tu equipo, con reserva previa.',
    capacity: 10,
    hours: null,
    highlights: [
      'Hasta 10 participantes',
      'Videoconferencia HD',
      'Pantalla de TV con HDMI',
      'Pizarra y rotuladores',
    ],
    details: [
      { title: 'Capacidad', text: 'Hasta 10 participantes alrededor de una mesa de reunión.' },
      {
        title: 'Tecnología',
        text: 'Sistema audiovisual con pantalla, cámara, micrófono y conexión HDMI para videoconferencias.',
      },
      { title: 'Mobiliario', text: 'Mesa de reunión y sillas ergonómicas de alta calidad.' },
      {
        title: 'Modalidad de uso',
        text: 'Disponible para miembros y para externos, siempre con reserva previa.',
      },
    ],
    photos: [
      { src: 'chatroom-1', alt: 'Sala de reuniones Chatroom con mesa para diez personas y pantalla de videoconferencia', w: 3854, h: 2890 },
      { src: 'chatroom-2', alt: 'Mesa de reuniones del Chatroom con pantalla de TV en la pared', w: 5356, h: 3571 },
    ],
  },
  {
    slug: 'the-office',
    name: 'The Office',
    kind: 'Sala ejecutiva',
    summary: 'Sala ejecutiva para 8 personas con vistas panorámicas al mar y aseo propio.',
    lead: 'La sala para las reuniones que importan: vistas al puerto, aseo integrado y todo el equipamiento para presentar y decidir.',
    capacity: 8,
    hours: null,
    highlights: [
      'Hasta 8 participantes',
      'Vistas panorámicas al mar',
      'Aseo integrado en la sala',
      'Videoconferencia HD y pantalla de TV',
      'Pizarra magnética',
      'WiFi dedicado',
    ],
    details: [
      { title: 'Instalaciones', text: 'Aseo integrado en la propia sala.' },
      { title: 'Mobiliario', text: 'Mesa de reunión con capacidad para hasta 8 personas.' },
      {
        title: 'Tecnología',
        text: 'Sistema de videoconferencia con pantalla, cámara, micrófono y conexión HDMI. Pizarra magnética y material de escritura.',
      },
    ],
    photos: [
      { src: 'office-1', alt: 'The Office: sala ejecutiva con ventanales y vistas al puerto de A Coruña', w: 4032, h: 3024 },
      { src: 'office-2', alt: 'Vistas al mar y al puerto desde los ventanales de The Office', w: 5366, h: 3577 },
    ],
  },
  {
    slug: 'atlantic-studio',
    name: 'Atlantic Studio',
    kind: 'Sala y estudio',
    summary: 'Sala polivalente y estudio fotográfico para 12 personas, con luz natural y vistas al mar.',
    lead: 'Un espacio que cambia contigo: sala de reuniones por la mañana, estudio de fotografía por la tarde. Con luz natural todo el día.',
    capacity: 12,
    hours: '07:00 – 21:00',
    highlights: [
      'Hasta 12 participantes',
      'Fondo fotográfico de 170 cm',
      'Cambiador y burro para ropa',
      'Videoconferencia HD y pantalla de TV',
      'Pizarra magnética',
      'Luz natural y vistas al mar',
    ],
    details: [
      {
        title: 'Equipamiento profesional',
        text: 'Fondo fotográfico blanco de papel (170 cm), vestuario individual, sistema para colgar prendas y zona de apoyo para equipos informáticos y material técnico.',
      },
      {
        title: 'Iluminación',
        text: 'Luz natural a través de los ventanales, complementada con iluminación artificial.',
      },
      { title: 'Mobiliario', text: 'Mesa de reunión con capacidad para 10-12 personas.' },
      {
        title: 'Tecnología',
        text: 'Pantalla interactiva con cámara y micrófono integrados, videoconferencia con conexión HDMI y WiFi dedicado de alta velocidad.',
      },
      {
        title: 'Herramientas de trabajo',
        text: 'Pizarra magnética y material de escritura para sesiones de trabajo y lluvia de ideas.',
      },
      { title: 'Horario de acceso', text: 'Disponible de 07:00 a 21:00.' },
    ],
    photos: [
      { src: 'atlantic-1', alt: 'Atlantic Studio con mesa de reuniones para doce personas y ventanales al mar', w: 6000, h: 4000 },
      { src: 'atlantic-2', alt: 'Ventanales de madera de Atlantic Studio con luz natural', w: 6000, h: 4000 },
      { src: 'atlantic-3', alt: 'Vistas al puerto de A Coruña desde Atlantic Studio', w: 5715, h: 3810 },
    ],
  },
  {
    slug: 'espacios-comunes',
    name: 'Espacios comunes',
    kind: 'Hall, zona de estar y cocina-bar',
    summary: 'Sofás, cocina equipada y zona de estar para las pausas, el café y las conversaciones que no caben en una sala.',
    lead: 'Incluidos para todos los miembros. El lugar donde se hace una llamada rápida, se toma un café o se conoce a quien trabaja en la mesa de al lado.',
    capacity: null,
    hours: null,
    highlights: [
      'Sofás y mesas para pausas',
      'Cocina equipada: microondas, hervidor, nevera y cafetera',
      'Vajilla y cubiertos',
      'Acceso a 2 aseos',
    ],
    details: [
      {
        title: 'Hall y zona de estar',
        text: 'Sofás y mesa para pausas, café, llamadas informales, charlas relajadas y desconexión.',
      },
      {
        title: 'Cocina-bar',
        text: 'Cocina equipada con microondas, hervidor, nevera, cafetera, vajilla y cubiertos.',
      },
      { title: 'Aseos', text: 'Acceso a 2 aseos.' },
    ],
    photos: [
      { src: 'comunes-1', alt: 'Zona de estar de NODO con mesa alta y taburetes sobre una alfombra', w: 2880, h: 3841 },
    ],
  },
];

export const FAQS: { q: string; a: string }[] = [
  {
    q: '¿Qué es NODO Business Club?',
    a: 'NODO Business Club es una comunidad de profesionales, emprendedores y empresarios que comparten conocimientos, establecen conexiones y generan nuevas oportunidades de negocio. Cuenta además con centro de negocios en A Coruña y Lugo.',
  },
  {
    q: '¿La comunidad es presencial u online?',
    a: 'Las dos cosas. Se puede participar en NODO desde sus espacios de A Coruña y Lugo o a través de los encuentros online.',
  },
  {
    q: '¿Hay matrícula o permanencia?',
    a: 'No. En NODO no hay matrícula ni permanencia.',
  },
  {
    q: '¿Puedo asistir a un encuentro sin ser miembro?',
    a: 'Sí. A los encuentros profesionales pueden asistir participantes externos, previamente validados por NODO. Rellena el cuestionario de participación y te responderemos.',
  },
  {
    q: '¿Dónde están los espacios de NODO?',
    a: 'En A Coruña, en Avenida Linares Rivas, 5, 3º, frente al puerto; y en Lugo, en Estrada da Granxa, 2, entreplanta.',
  },
  {
    q: '¿Qué horario tiene NODO?',
    a: 'La sede de A Coruña abre de 07:00 a 00:00. Atlantic Studio está disponible de 07:00 a 21:00.',
  },
  {
    q: '¿Cómo consulto disponibilidad?',
    a: 'Envía el formulario de contacto indicando la sede y lo que necesitas, escribe a info@nodobc.com o llama al +34 611 724 527.',
  },
];

/** Devuelve las URLs de una foto en sus anchos generados. */
export function photoSrcset(p: Photo): string {
  return [640, 1280, 1920]
    .filter((w) => w <= p.w)
    .map((w) => `/img/${p.src}-${w}.webp ${w}w`)
    .join(', ');
}
