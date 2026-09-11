import { 
  Sparkles, 
  MapPin, 
  Calendar, 
  Heart, 
  ShieldCheck, 
  Star, 
  CheckCircle, 
  Users, 
  Music, 
  Wine, 
  Crown, 
  Palmtree, 
  Utensils, 
  Layers, 
  Smartphone, 
  Compass, 
  Award, 
  Flame, 
  Volume2, 
  Camera, 
  Clock, 
  Check,
  Building,
  Maximize2,
  Grid,
  FileCheck,
  Disc,
  Radio,
  Sliders,
  Sun,
  Waves
} from 'lucide-react';
import { LocationItem } from '../components/LocationDetailModal';

export interface ComponentItem {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  iconName: string;
  shortDesc: string;
  fullDesc: string;
  features: string[];
  image: string;
  badge: string;
  stats: { label: string; value: string }[];
}

export interface TimelineStepItem {
  number: string;
  title: string;
  phase: string;
  duration: string;
  desc: string;
  details: string[];
  deliverable: string;
  highlight: string;
}

export interface CollectionTier {
  id: string;
  name: string;
  subtitle: string;
  priceRange: string;
  investmentDisplay: string;
  budgetValue: string;
  tagline: string;
  idealFor: string;
  guestRange: string;
  badge?: string;
  isPopular?: boolean;
  heroImage: string;
  features: string[];
  highlights: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'inversion' | 'logistica' | 'certificacion' | 'tecnologia';
}

// 🏛️ LOCACIONES OFICIALES EN CARTAGENA CON COORDENADAS Y SLUGS
export const locationsData: (LocationItem & { slug: string; mapCoordinates: { lat: number; lng: number }; address: string })[] = [
  {
    id: 'santa-clara',
    slug: 'santa-clara',
    name: 'Sofitel Legend Santa Clara',
    tag: 'Claustro Histórico Siglo XVII',
    area: 'Centro Histórico - Barrio San Diego',
    address: 'Calle del Torno # 39-29, San Diego, Cartagena de Indias',
    capacity: 'Hasta 280 invitados',
    maxGuests: 280,
    mapCoordinates: { lat: 10.4286, lng: -75.5471 },
    description: 'Capilla San Jerónimo, bóvedas coloniales, albercas rodeadas de palmeras milenarias y alta gastronomía francesa-caribeña.',
    longDescription: 'El Sofitel Legend Santa Clara es el epicentro del lujo colonial en el Caribe colombiano. Antiguo convento de las Clarisas fundado en 1621, combina historia viva con hospitalidad de cinco estrellas. Sus salones abovedados, el claustro central al aire libre y la mística Capilla San Jerónimo ofrecen el marco más exclusivo para una celebración nupcial inigualable.',
    mainImage: 'https://images.unsplash.com/photo-1544077960-604201fe74bc?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=800&q=80'
    ],
    spaces: [
      'Capilla San Jerónimo (Ceremonias religiosas y simbólicas)',
      'Claustro Mayor Colonial (Cóctel y recepción al aire libre)',
      'Salón Santa Clara (Gran gala climatizada con candelabros)',
      'Jardines interiores y alberca de palmeras milenarias'
    ],
    includedServices: [
      'Alianza de exclusividad Infinity & Sofitel Santa Clara',
      'Plano de distribución 2D interactivo preconfigurado',
      'Coordinación de montaje de techos suspendidos y candelabros',
      'Degustación de menú para novios y sommelier de maridaje',
      'Suite nupcial de cortesía con amenidades de bienvenida'
    ],
    highlights: ['Patrimonio Histórico', 'Capilla Consagrada', 'Suites Nupciales Legend'],
    historyNote: 'Un rincón donde el realismo mágico de García Márquez cobra vida en cada arco de piedra coralina.'
  },
  {
    id: 'las-americas',
    slug: 'las-americas',
    name: 'Hotel Las Américas Resort',
    tag: 'Playa, Brisa & Resort Tropical',
    area: 'Sector Cielo Mar - Playa Manzanillo',
    address: 'Anillo Vial Km 7, Sector Cielo Mar, Cartagena de Indias',
    capacity: 'Hasta 500+ invitados',
    maxGuests: 500,
    mapCoordinates: { lat: 10.4632, lng: -75.5085 },
    description: 'Salones de gran formato y playa privada para ceremonias con el sol caribeño poniéndose sobre el océano.',
    longDescription: 'Las Américas Resort es el destino predilecto para parejas que sueñan con una boda frente al mar con infraestructura monumental. Sus amplias zonas de playa, pérgolas tropicales y el imponente Centro de Convenciones permiten recibir desde bodas íntimas en la arena hasta bodas multitudinarias con producción técnica de concierto.',
    mainImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1544077960-604201fe74bc?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80'
    ],
    spaces: [
      'Playa privada Manzanillo (Ceremonia Sunset en la arena)',
      'Pérgola Las Américas (Banquete tropical frente al mar)',
      'Gran Salón Nueva Granada (Fiesta de gala con aire acondicionado)',
      'Área Lounge & Piscinas Infinity frente a la bahía'
    ],
    includedServices: [
      'Permisos marítimos y montaje técnico de pasarela en playa',
      'Control acústico y permisos de música hasta altas horas',
      'Alojamiento con tarifas preferenciales para invitados',
      'Plan de contingencia y carpas estructurales de lujo',
      'Logística de transportes y traslados VIP desde el aeropuerto'
    ],
    highlights: ['Atardecer Sobre el Mar', 'Gran Capacidad', 'Alojamiento Integrado'],
    historyNote: 'La combinación perfecta entre la brisa del Caribe y la más avanzada tecnología para eventos.'
  },
  {
    id: 'casa-1537',
    slug: 'casa-1537',
    name: 'Casa 1537 Colonial',
    tag: 'Patrimonio de Alta Arquitectura',
    area: 'Ciudad Amurallada - Centro',
    address: 'Calle del Colegio # 34-45, Centro Histórico, Cartagena',
    capacity: 'Hasta 350 invitados',
    maxGuests: 350,
    mapCoordinates: { lat: 10.4239, lng: -75.5502 },
    description: 'Una de las mansiones coloniales más exclusivas de Latinoamérica con techos de 9 metros y jardines secretos.',
    longDescription: 'Casa 1537 es una joya restaurada del siglo XVI ubicada en el corazón de la ciudad amurallada. Sus vigas de madera noble, muros de calicanto y múltiples niveles crean una atmósfera teatral y sofisticada. Es la locación predilecta para novios que buscan un ambiente íntimo, refinado y cargado de historia.',
    mainImage: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1544077960-604201fe74bc?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80'
    ],
    spaces: [
      'Patio Central de los Arcos (Cena de gala bajo las estrellas)',
      'Salón Imperial Climatizado (Fiesta de baile y orquesta)',
      'Balcones coloniales con vista a las calles empedradas',
      'Jardín Secreto de las Bougainvilleas'
    ],
    includedServices: [
      'Acceso exclusivo durante 24 horas para montaje y desmontaje',
      'Diseño de iluminación arquitectónica resaltando arcos de época',
      'Plano 2D con optimización acústica de salones',
      'Seguridad privada y protocolo de recepción VIP'
    ],
    highlights: ['Privacidad Absoluta', 'Arquitectura Siglo XVI', 'Ubicación Premium'],
    historyNote: 'Elegancia señorial donde cada balcón evoca las leyendas doradas de la Cartagena virreinal.'
  },
  {
    id: 'teatro-heredia',
    slug: 'teatro-heredia',
    name: 'Teatro Heredia Adolfo Mejía',
    tag: 'Grandeza de Ópera & Clasicismo',
    area: 'Plaza de la Merced - Centro',
    address: 'Plaza de la Merced, Centro Histórico, Cartagena',
    capacity: 'Hasta 400 invitados',
    maxGuests: 400,
    mapCoordinates: { lat: 10.4262, lng: -75.5517 },
    description: 'Plafón pintado por Enrique Grau, palcos dorados de estilo italiano y una atmósfera teatral inigualable.',
    longDescription: 'Inaugurado en 1911 para conmemorar el centenario de la independencia, el Teatro Heredia es una obra maestra del eclecticismo clásico. Su auditorio en forma de herradura, sus escalinatas de mármol blanco y su fastuoso plafón decorativo ofrecen una experiencia escénica digna de una boda de la realeza.',
    mainImage: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1544077960-604201fe74bc?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80'
    ],
    spaces: [
      'Escenario Principal (Recepción de gala y banquete)',
      'Foyer de Mármol (Cóctel de bienvenida con cuarteto de cuerdas)',
      'Palcos Reales Dorados (Vistas panorámicas del montaje)',
      'Plaza de la Merced (Salida nupcial con antorchas)'
    ],
    includedServices: [
      'Ingeniería de sonido para acústica teatral',
      'Mapping de iluminación sobre los palcos y plafón',
      'Gestión patrimonial con el Instituto de Patrimonio y Cultura',
      'Coordinación de alfombra roja y recepción de invitados'
    ],
    highlights: ['Estilo Ópera Italiana', 'Plafón de Enrique Grau', 'Acústica Insuperable'],
    historyNote: 'El templo cultural de Cartagena, donde tu boda se convierte en una obra de arte inmortal.'
  },
  {
    id: 'islas-rosario',
    slug: 'islas-rosario',
    name: 'Islas del Rosario & Majagua',
    tag: 'Paraíso Insular Privado',
    area: 'Parque Nacional Corales del Rosario',
    address: 'Archipiélago de Nuestra Señora del Rosario, Isla Grande',
    capacity: 'Hasta 150 invitados',
    maxGuests: 150,
    mapCoordinates: { lat: 10.1783, lng: -75.7481 },
    description: 'Aguas turquesas y celebraciones náuticas con traslados en yate privado y sunsets exclusivos.',
    longDescription: 'A solo 45 minutos en lancha rápida o yate privado desde Cartagena, las Islas del Rosario ofrecen un entorno virgen rodeado de arrecifes de coral y mar turquesa. Ideal para bodas de destino de fin de semana, ceremonias descalzas al atardecer y celebraciones náuticas exclusivas.',
    mainImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=800&q=80'
    ],
    spaces: [
      'Muelle privado de madera sobre aguas cristalinas',
      'Playa blanca exclusiva para ceremonia y cena',
      'Deck lounge con palmeras y antorchas tiki',
      'Yates privados para Sunset Boat Party'
    ],
    includedServices: [
      'Coordinación de traslados náuticos seguros para invitados',
      'Planta eléctrica independiente y catering marino en vivo',
      'Permisos del Parque Nacional Natural Corales del Rosario',
      'Experiencia de fin de semana con brunch playero'
    ],
    highlights: ['Mar Turquesa', 'Exclusividad Marina', 'Sunset Boat Party'],
    historyNote: 'Un santuario natural caribeño para sellar su amor rodeados por el murmullo de las olas.'
  },
  {
    id: 'baluartes',
    slug: 'baluartes',
    name: 'Baluartes & Murallas de Cartagena',
    tag: 'Patrimonio de la Humanidad UNESCO',
    area: 'Murallas de San Ignacio & San Pedro',
    address: 'Baluarte de San Francisco Javier, Calle San Juan de Dios',
    capacity: 'Hasta 400 invitados',
    maxGuests: 400,
    mapCoordinates: { lat: 10.4215, lng: -75.5524 },
    description: 'Vistas de 360 grados al mar Caribe y a los rascacielos iluminados bajo el cielo estrellado.',
    longDescription: 'Los baluartes de San Francisco Javier y San Ignacio son las fortificaciones más imponentes de América. Situados sobre las murallas construidas por la corona española, ofrecen una brisa marina constante y una vista cinematográfica que une la historia colonial con la modernidad de Bocagrande.',
    mainImage: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1544077960-604201fe74bc?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80'
    ],
    spaces: [
      'Plataforma de Cañones (Gran banquete bajo las estrellas)',
      'Explanada del Baluarte (Pista de baile y show en vivo)',
      'Mirador hacia la Bahía de Cartagena',
      'Acceso monumental con antorchas coloniales'
    ],
    includedServices: [
      'Gestión de permisos ante la Escuela Taller Cartagena de Indias',
      'Diseño de estructuras aéreas y carpas panorámicas transparentes',
      'Iluminación de muros y baterías de cañones',
      'Pirotecnia y show de hora loca folclórica'
    ],
    highlights: ['Patrimonio UNESCO', 'Brisa Caribeña 360°', 'Vista a la Bahía'],
    historyNote: 'Muros centenarios que han resistido corsarios y hoy custodian las promesas de amor eterno.'
  }
];

// 💎 LOS 7 COMPONENTES DE EXCELENCIA INFINITY (TAREA 4 & 5)
export const componentsList: ComponentItem[] = [
  {
    id: 'planificacion-360',
    title: 'Planificación Integral 360°',
    subtitle: 'Dirección Estratégica & Curaduría de Lujo',
    tag: 'DIRECCIÓN EJECUTIVA',
    iconName: 'Compass',
    shortDesc: 'Acompañamiento absoluto desde el primer boceto conceptual hasta el post-boda, garantizando una boda de destino sin fricciones.',
    fullDesc: 'Nuestro servicio insignia de dirección de bodas de destino. Diseñado para parejas locales e internacionales que buscan perfección absoluta, curaduría de proveedores de élite, gestión de presupuestos transparente y una ejecución impecable sin estrés.',
    features: [
      'Gerente de proyecto y wedding planner senior asignado 24/7',
      'Gestión integral de contratación y negociación con proveedores de élite',
      'Control de cronograma de hitos y pagos con alertas automáticas',
      'Asesoría en trámites legales civiles y eclesiásticos en Cartagena'
    ],
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80',
    badge: 'EXPERIENCIA BOUTIQUE',
    stats: [
      { label: 'Bodas Producidas', value: '380+' },
      { label: 'Satisfacción', value: '100%' },
      { label: 'Acompañamiento', value: '360°' }
    ]
  },
  {
    id: 'app-exclusiva',
    title: 'Plataforma Digital & App Exclusiva',
    subtitle: 'Tecnología Privada para los Novios',
    tag: 'SOFTWARE PROPIETARIO',
    iconName: 'Smartphone',
    shortDesc: 'Portal exclusivo en tiempo real: control de presupuesto multidivisa, confirmación de RSVP con código QR y contratos digitales.',
    fullDesc: 'La única agencia en Cartagena con suite tecnológica propia. Permite a los novios gestionar su boda desde Nueva York, Madrid o Bogotá con total transparencia: invitados, presupuestos en COP/USD/EUR, check-in en vivo y planos de mesa en la palma de su mano.',
    features: [
      'Portal web interactivo para los novios y portal móvil para invitados',
      'Confirmación de asistencia RSVP con dietas y eventos múltiples',
      'Control presupuestal multidivisa sincronizado en la nube',
      'Firma digital de contratos y repositorio seguro de cotizaciones'
    ],
    image: 'https://images.unsplash.com/photo-1544077960-604201fe74bc?auto=format&fit=crop&w=900&q=80',
    badge: 'TECNOLOGÍA PROPIA',
    stats: [
      { label: 'Monedas Soportadas', value: 'COP/USD/EUR' },
      { label: 'RSVP Digital', value: 'Con QR' },
      { label: 'Sincronización', value: 'En la Nube' }
    ]
  },
  {
    id: 'diseno-planos-2d',
    title: 'Diseño de Mapas & Planos 2D',
    subtitle: 'Planificación Espacial con Precisión Arquitectónica',
    tag: 'ARQUITECTURA EFÍMERA',
    iconName: 'Layers',
    shortDesc: 'Diagramación interactiva de mesas, pasarelas, pistas de baile y escenarios con cálculo milimétrico de flujos y capacidades.',
    fullDesc: 'Transformamos recintos históricos y playas vírgenes mediante planos interactivos 2D de alta precisión. Diseñamos la distribución óptima de mesas redondas, imperiales, tarimas de orquesta, barras de cóctel y salidas de servicio con rotación de 360 grados.',
    features: [
      'Modelado de distribución de mesas redondas, imperiales y cóctel',
      'Asignación inteligente de comensales por afinidad y restricciones',
      'Diseño de zonas lounge, pistas de baile y tarimas técnicas',
      'Exportación en alta resolución para protocolo y catering'
    ],
    image: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&q=80',
    badge: 'PRECISIÓN ARQUITECTÓNICA',
    stats: [
      { label: 'Rotación 360°', value: 'Activa' },
      { label: 'Tipos de Mesas', value: 'Redonda / Imperial' },
      { label: 'Optimización', value: 'Flujos VIP' }
    ]
  },
  {
    id: 'coordinacion-dia-d',
    title: 'Coordinación del Día D & Minuto a Minuto',
    subtitle: 'Supervisión Presencial de Alta Precisión',
    tag: 'LOGÍSTICA MINUTO A MINUTO',
    iconName: 'Clock',
    shortDesc: 'Equipo de hasta 10 coordinadores en sitio con comunicación por radiofrecuencia, cronograma al segundo y concierge de novios.',
    fullDesc: 'El día de tu boda solo debes dedicarte a sentir y celebrar. Nuestro equipo de coordinación desplegará un minucioso operativo logístico para recibir proveedores, sincronizar música, dirigir la ceremonia y cuidar a cada invitado con atención de primer nivel.',
    features: [
      'Cronograma minuto a minuto coordinado por radiofrecuencia',
      'Asistente personal exclusivo (Bridal Concierge) para la novia',
      'Supervisión y pruebas de sonido antes del ingreso de invitados',
      'Gestión de emergencias y kit de socorro nupcial de alta gama'
    ],
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80',
    badge: 'OPERATIVO PRESENCIAL',
    stats: [
      { label: 'Coordinadores en Sitio', value: 'Hasta 10' },
      { label: 'Cobertura', value: '16+ Horas' },
      { label: 'Protocolo', value: 'Minuto a Minuto' }
    ]
  },
  {
    id: 'curaduria-gastronomica',
    title: 'Curaduría Gastronómica de Autor',
    subtitle: 'Banquetes de Alta Cocina & Sommelier',
    tag: 'ALTA COCINA CARIBEÑA',
    iconName: 'Utensils',
    shortDesc: 'Diseño de menús degustación de 3 a 5 tiempos, estaciones en vivo, maridajes de autor y barras libres de coctelería prémium.',
    fullDesc: 'Fusionamos los sabores más exquisitos del Caribe con la sofisticación de la gastronomía internacional. Trabajamos con los mejores chefs ejecutivos de la región para ofrecer una experiencia sensorial que sorprenderá a los paladares más exigentes.',
    features: [
      'Degustación privada para los novios previa al evento',
      'Menús personalizados para dietas especiales, veganas y celíacas',
      'Estaciones gastronómicas en vivo: cevichería, cortes madurados y mesa dulce',
      'Mixología de autor con frutas tropicales e insumos prémium'
    ],
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
    badge: 'ALTA GASTRONOMÍA',
    stats: [
      { label: 'Tiempos de Menú', value: '3 a 5 Tiempos' },
      { label: 'Maridaje', value: 'Sommelier Certificado' },
      { label: 'Dietas Especiales', value: '100% Adaptable' }
    ]
  },
  {
    id: 'produccion-musical',
    title: 'Producción Musical & Iluminación Sensorial',
    subtitle: 'Curaduría Sonora & Shows de Impacto',
    tag: 'PRODUCCIÓN ACÚSTICA & SHOWS',
    iconName: 'Music',
    shortDesc: 'Desde cuartetos de cuerdas para la ceremonia hasta orquestas de gala de 16 músicos, DJs de talla internacional y la tradicional Hora Loca.',
    fullDesc: 'La música es el alma de la fiesta. Curamos la banda sonora de cada momento: acordes emotivos en el altar, melodías lounge con saxo al atardecer frente a las murallas y una fiesta monumental con orquestas en vivo y efectos especiales.',
    features: [
      'Música clásica y contemporánea en vivo para la ceremonia',
      'Saxo live & chillout sessions para el cóctel de bienvenida',
      'Orquestas de formato completo de salsa, merengue y pop caribeño',
      'Hora Loca temática cartagenera con bailarines y tambores de folclor'
    ],
    image: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=900&q=80',
    badge: 'ENTRETENIMIENTO TOP',
    stats: [
      { label: 'Artistas Aliados', value: '45+ Formatos' },
      { label: 'Ingeniería Sonora', value: 'D&B / Meyer Sound' },
      { label: 'Iluminación', value: 'Robótica DMX' }
    ]
  },
  {
    id: 'diseno-escenografico',
    title: 'Diseño Escenográfico & Ambientación',
    subtitle: 'Dirección Artística de Espacios Efímeros',
    tag: 'ESCENOGRAFÍA & FLORISTERÍA',
    iconName: 'Sparkles',
    shortDesc: 'Techos suspendidos de orquídeas y follaje, pasarelas de cristal, candelabros de cristal de Bohemia y mobiliario exclusivo de autor.',
    fullDesc: 'Creamos universos mágicos donde cada rincón cuenta una historia de amor. Desde estructuras monumentales de flores hasta cascadas de velas cálidas, nuestro equipo de diseño floral y escenografía transforma cualquier espacio en una obra de arte.',
    features: [
      'Instalaciones florales aéreas y techos suspendidos con follaje natural',
      'Mobiliario de autor: sillas Chanel, mesas espejadas y livings de terciopelo',
      'Iluminación arquitectónica perimetral cálida con miles de velas',
      'Pasarelas de cristal sobre albercas coloniales y tarimas flotantes'
    ],
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80',
    badge: 'ARTE BOTÁNICO',
    stats: [
      { label: 'Flores Naturales', value: 'Alta Selección' },
      { label: 'Iluminación', value: 'Velas & Cristal' },
      { label: 'Mobiliario', value: 'Colección Privada' }
    ]
  }
];

// ⏳ TIMELINE VERTICAL INMERSIVO DE 7 PASOS (TAREA 3)
export const timelineStepsData: TimelineStepItem[] = [
  {
    number: '01',
    title: 'Descubrimiento & Sueño',
    phase: 'Fase Inicial',
    duration: 'Mes 1',
    desc: 'Sesión estratégica para conocer su visión, estilo estético, presupuesto estimado y número preliminar de comensales.',
    details: [
      'Videollamada de asesoría con la Gerencia General de Infinity',
      'Definición del perfil de boda (Colonial, Playa, Gran Gala o Insular)',
      'Estructura presupuestal estimada en COP, USD o EUR',
      'Activación de su cuenta privada en la Plataforma Infinity'
    ],
    deliverable: 'Master Plan Conceptual & Hoja de Ruta',
    highlight: 'El punto de partida hacia una boda irrepetible.'
  },
  {
    number: '02',
    title: 'Diseño & Curaduría de Concepto',
    phase: 'Dirección de Arte',
    duration: 'Mes 2 - 3',
    desc: 'Creación del Moodboard de diseño, paleta cromática, texturas, bocetos de escenografía y atmósfera sensorial.',
    details: [
      'Moodboard personalizado con estilo botánico, floral y mobiliario',
      'Propuesta de iluminación arquitectónica, mapping y velas',
      'Diseño preliminar de papelería, invitaciones y monograma de pareja',
      'Selección de fragancia ambiental exclusiva para la boda'
    ],
    deliverable: 'Libro de Estilo & Dirección de Arte Visual',
    highlight: 'La identidad visual y estética de su gran día.'
  },
  {
    number: '03',
    title: 'Selección de Locación Icónica & Proveedores Top',
    phase: 'Contratación Estratégica',
    duration: 'Mes 3 - 5',
    desc: 'Recorrido VIP (presencial o virtual 360°) por las locaciones más exclusivas de Cartagena y cierre con proveedores certificados.',
    details: [
      'Scouting privado en Sofitel Santa Clara, Casa 1537, Las Américas o Baluartes',
      'Negociación de tarifas preferenciales corporativas Infinity',
      'Contratos blindados con fotografía, video, sonido y floristería',
      'Reserva de fechas y seguros de responsabilidad civil'
    ],
    deliverable: 'Contratos Firmados & Fechas Reservadas',
    highlight: 'Acceso a recintos donde solo empresas certificadas operan.'
  },
  {
    number: '04',
    title: 'Diseño Gastronómico & Producción Musical',
    phase: 'Experiencia Sensorial',
    duration: 'Mes 5 - 7',
    desc: 'Degustación privada de menús con chefs ejecutivos y diseño de la curva emocional sonora desde el altar hasta la madrugada.',
    details: [
      'Cena de degustación para los novios con maridaje de vinos y cócteles',
      'Selección de orquestas en vivo, vallenato VIP y DJ internacional',
      'Diseño del show temático de Hora Loca caribeña',
      'Definición de postres, mesa de dulces y estaciones en vivo'
    ],
    deliverable: 'Menú Oficial & Minutero Musical Aprobado',
    highlight: 'Sabores y ritmos que cautivarán a sus invitados.'
  },
  {
    number: '05',
    title: 'Planificación Logística con Nuestra App Exclusiva',
    phase: 'Ingeniería de Bodas',
    duration: 'Mes 7 - 9',
    desc: 'Diagramación de planos de mesa 2D, gestión de confirmación de invitados RSVP con QR y cronograma minuto a minuto.',
    details: [
      'Diseño y asignación de puestos en el plano interactivo de mesas 2D',
      'Seguimiento automático de RSVP de invitados y restricciones dietarias',
      'Sincronización de transportes terrestres y traslados marítimos',
      'Cronograma técnico de montajes y tiempos de ensayo'
    ],
    deliverable: 'Plano 2D Final & Lista de Invitados con QR',
    highlight: 'Control total en la palma de su mano sin estrés.'
  },
  {
    number: '06',
    title: 'Montaje Escenográfico & Pruebas Técnicas',
    phase: 'Semana Previa',
    duration: 'Días -3 a -1',
    desc: 'Instalación de estructuras, techos florales, pruebas acústicas y ensayo general de cortejo con el equipo de protocolo.',
    details: [
      'Supervisión del ingreso de mobiliario de autor y luminarias de cristal',
      'Pruebas de sonido, ecualización y calibración de luces DMX',
      'Recepción de invitados foráneos y entrega de Welcome Bags',
      'Ensayo general de ceremonia con novios, cortejo y oficiante'
    ],
    deliverable: 'Escenario Terminado & Check-in General de Proveedores',
    highlight: 'Todo listo y verificado con precisión suiza.'
  },
  {
    number: '07',
    title: 'El Gran Día: Coordinación 360° & Concierge VIP',
    phase: 'El Gran Día',
    duration: 'Día D (16+ Horas)',
    desc: 'Despliegue de nuestro equipo en terreno: Bridal Concierge dedicada, control por radiofrecuencia y una fiesta inolvidable.',
    details: [
      'Acompañamiento a la novia en suite: peinado, maquillaje y sesión fotográfica',
      'Recepción de invitados con bienvenida de cóctel y asignación de asientos',
      'Dirección y coordinación en vivo de la ceremonia, banquete y brindis',
      'Supervisión de barra libre, show musical, Hora Loca y cierre perfecto'
    ],
    deliverable: 'Una Boda Soñada, Memorable y Absolutamente Perfecta',
    highlight: 'Ustedes disfrutan, nosotros cuidamos cada segundo.'
  }
];

// 💎 LAS 3 COLECCIONES OFICIALES (TAREA 6)
export const collectionsTiers: CollectionTier[] = [
  {
    id: 'esencia',
    name: 'Colección Esencia',
    subtitle: 'Elegancia & Sofisticación Boutique',
    priceRange: 'Desde 60 Millones COP',
    investmentDisplay: '$60.000.000 COP+',
    budgetValue: 'Desde 60 Millones COP en adelante',
    tagline: 'Diseñada para bodas íntimas o de formato medio que exigen un estándar impecable de curaduría y dirección logística.',
    idealFor: 'Parejas que buscan una celebración refinada de 40 a 90 invitados en casonas coloniales o terrazas boutique con banquete gourmet y coordinación experta.',
    guestRange: '40 a 90 Invitados',
    badge: 'ESENCIA ÍNTIMA',
    heroImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=80',
    features: [
      'Planeación integral y dirección de montaje segundo a segundo',
      'Acceso exclusivo a nuestra App de Bodas con plano 2D y RSVP digital',
      'Curaduría de locación en claustro colonial o casona histórica aliada',
      'Diseño floral botánico de autor y velas aromáticas cálidas',
      'Banquete gourmet de 3 tiempos con maridaje sugerido',
      'Música en vivo para ceremonia y DJ profesional para recepción',
      'Equipo de 4 coordinadores en sitio durante 12 horas de cobertura',
      'Degustación de menú para 2 personas previa a la boda'
    ],
    highlights: ['Bodas Íntimas & Boutique', 'Control Presupuestal App', 'Coordinación Presencial 12h']
  },
  {
    id: 'atelier-signature',
    name: 'Colección Atelier Signature',
    subtitle: 'La Experiencia Caribeña por Excelencia',
    priceRange: '100 a 180 Millones COP',
    investmentDisplay: '$100M – $180M COP',
    budgetValue: 'Entre 100 y 180 Millones COP',
    tagline: 'Nuestra propuesta más aclamada por novios internacionales: producción escenográfica de gran formato, fin de semana náutico y banquete de autor.',
    idealFor: 'Bodas de destino de 80 a 220 invitados en recintos emblemáticos como Sofitel Santa Clara, Las Américas o Casa 1537.',
    guestRange: '80 a 220 Invitados',
    badge: 'LA MÁS ELEGIDA POR NOVIOS',
    isPopular: true,
    heroImage: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1000&q=80',
    features: [
      'Organización 360° con equipo directivo y wedding planner senior dedicado',
      'Locación en Sofitel Santa Clara, Casa 1537 o Las Américas Resort',
      'Día 1: Sunset Boat Party en yate privado por las Islas del Rosario & Cóctel de bienvenida',
      'Día 2: Ceremonia soñada, banquete de gala de 4 tiempos, orquesta en vivo & Hora Loca',
      'Techos suspendidos de orquídeas, candelabros y mobiliario de colección privada',
      'Bridal Concierge exclusiva dedicada a la novia durante todo el día de la boda',
      'Producción técnica de audio D&B, iluminación arquitectónica DMX y efectos',
      'App Infinity con control multi-evento (Cóctel, Ceremonia y Brunch post-boda)',
      'Equipo de 8 coordinadores con radiofrecuencia y cobertura extendida de 16h'
    ],
    highlights: ['Sunset Yacht Party Incluido', 'Orquesta en Vivo & Show', 'Techos Suspendidos de Flores']
  },
  {
    id: 'grandeur-prive',
    name: 'Colección Grandeur Privé',
    subtitle: 'Producción de Alta Costura & Ultra-Lujo',
    priceRange: 'Desde 200 Millones COP',
    investmentDisplay: '$200.000.000 COP+',
    budgetValue: 'Más de 200 Millones COP (Ultra Lujo)',
    tagline: 'Una oda al lujo absoluto, arquitectura efímera monumental y hospitalidad sin precedentes para bodas de realeza y alta sociedad.',
    idealFor: 'Celebraciones de 150 a 400+ invitados con personalización total, múltiples días de fiesta insular y artistas de talla internacional.',
    guestRange: '150 a 400+ Invitados',
    badge: 'ULTRA LUJO & ALTA COSTURA',
    heroImage: 'https://images.unsplash.com/photo-1544077960-604201fe74bc?auto=format&fit=crop&w=1000&q=80',
    features: [
      'Dirección artística ejecutiva y diseño arquitectónico 3D/2D a la medida',
      'Reserva en exclusiva de recintos patrimoniales, teatros históricos o islas privadas',
      'Experiencia de 3 días: Sunset White Party, Gala Nupcial Monumental y Pool Brunch VIP',
      'Banquete de 5 tiempos diseñado por Chef de Estrella Michelin / Alta Autoría',
      'Artistas y orquestas internacionales de primera línea con rider técnico de concierto',
      'Escenografía monumental con pasarelas de cristal flotantes y miles de flores importadas',
      'Servicio de Concierge VIP personalizado para todos los invitados (vuelos y hoteles)',
      'Pirotecnia sincronizada sobre la bahía de Cartagena y show de mapping sobre murallas',
      'Equipo directivo de 12 coordinadores con protocolo diplomático y seguridad privada'
    ],
    highlights: ['Experiencia Multi-Día Completa', 'Chefs & Artistas Top', 'Arquitectura Efímera Monumental']
  }
];

// ❓ PREGUNTAS FRECUENTES FAQ EN HOME (TAREA 10)
export const faqList: FAQItem[] = [
  {
    question: '¿Cuál es el rango de inversión para realizar una boda con Infinity?',
    answer: 'Nuestras bodas se estructuran a partir de 60 Millones COP en la Colección Esencia, entre 100 y 180 Millones COP en la Colección Atelier Signature (la más elegida), y desde 200 Millones COP en adelante para producciones monumentales Grandeur Privé. Este presupuesto incluye locación, banquete de autor, escenografía floral, producción musical y nuestra dirección integral con la App Exclusiva.',
    category: 'inversion'
  },
  {
    question: '¿Con cuánta anticipación debemos reservar nuestra fecha en Cartagena?',
    answer: 'Para locaciones de alta demanda como el Sofitel Legend Santa Clara, Casa 1537 o los Baluartes históricos, recomendamos reservar entre 8 y 14 meses de anticipación, especialmente si la fecha coincide con temporada alta (diciembre a abril y julio a agosto). Sin embargo, nuestro equipo ha producido bodas exprés de lujo en plazos de 3 a 4 meses con resultados extraordinarios.',
    category: 'logistica'
  },
  {
    question: '¿Qué ventajas nos otorga que Infinity sea una empresa CERTIFICADA?',
    answer: 'Nuestra certificación ante la IADWP (International Association of Destination Wedding Professionals) y la ABC (Association of Bridal Consultants) nos califica oficialmente como wedding planners con aval internacional. En Cartagena, esto nos otorga acceso prioritario a conventos históricos, claustros de cinco estrellas y baluartes patrimoniales donde organizadores informales no tienen permitido operar. Además, garantizamos contratos legalmente blindados, pólizas de cumplimiento y respaldo institucional.',
    category: 'certificacion'
  },
  {
    question: 'Vivimos fuera de Colombia (USA/Europa/Latam), ¿cómo es el proceso a distancia?',
    answer: 'Más del 75% de nuestras parejas residen en el extranjero. Para ellos diseñamos un ecosistema 100% digital: videollamadas periódicas de avance, recorridos virtuales 360° por locaciones, y el uso de nuestra App Exclusiva donde pueden ver presupuestos en dólares/euros/pesos, revisar planos de mesas 2D, recibir contratos y dar seguimiento a los RSVP de sus invitados en tiempo real.',
    category: 'tecnologia'
  },
  {
    question: '¿Cómo funciona la App Exclusiva de Planificación de Infinity?',
    answer: 'Al iniciar su proyecto, reciben credenciales para su portal privado. La plataforma incluye: Gestor de Invitados con confirmación QR y dietas especiales, Plano Interactivo 2D con rotación 360°, Control Presupuestal en tiempo real con alertas de pagos a proveedores, Cronograma del Día D y bóveda de contratos digitales.',
    category: 'tecnologia'
  },
  {
    question: '¿Podemos personalizar el menú gastronómico y el show musical?',
    answer: 'Absolutamente. En Infinity no existen plantillas genéricas. Cada banquete es una obra de autor curada con chefs ejecutivos y sommelier, adaptada a dietas celíacas, veganas o preferencias culturales de sus familias. La música y la puesta en escena se diseñan minuto a minuto según la vibra y deseos de los novios.',
    category: 'logistica'
  }
];

// 🍽️ DATOS DE ALTA GASTRONOMÍA PARA LA PÁGINA /gastronomia
export const gastronomyPageData = {
  entradas: [
    {
      name: 'Ceviche de Corvina en Leche de Tigre de Maracuyá',
      desc: 'Corvina fresca del mar Caribe marinada en cítricos locales, chips de plátano verde crocante y maíz chulpi tostado.',
      tag: 'Entrada Fría',
      image: 'https://images.unsplash.com/photo-1535400255456-984241443b29?auto=format&fit=crop&w=800&q=80',
      pair: 'Sauvignon Blanc Reserva Casablanca'
    },
    {
      name: 'Carpaccio de Pulpo al Olivo con Alcaparras Fritas',
      desc: 'Láminas finas de pulpo cocido a baja temperatura, emulsión de aceituna botija peruana y microbrotes orgánicos.',
      tag: 'Alta Mar',
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
      pair: 'Chardonnay Gran Reserva del Valle de Leyda'
    },
    {
      name: 'Tartar de Atún Rojo con Emulsión de Aguacate',
      desc: 'Atún aleta amarilla en cubos sobre crema de aguacate criollo, aceite de sésamo tostado y perlas de soya.',
      tag: 'Fusión Contemporánea',
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
      pair: 'Rosé Provence Francés'
    }
  ],
  fuertes: [
    {
      name: 'Mero en Costra de Almendras sobre Risotto de Coco Titoté',
      desc: 'Filete de mero fresco con reducción de tamarindo caribeño, arroz con coco quemado tradicional y espárragos grillados.',
      tag: 'Plato Insignia',
      image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80',
      pair: 'Pinot Noir Reserva del Valle de Uco'
    },
    {
      name: 'Lomo Fino de Res en Salsa de Corozo y Vino Oporto',
      desc: 'Corte de res madurado cocinado al término perfecto, puré aterciopelado de ñame espino y vegetales glaseados.',
      tag: 'Tierra & Sabores',
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
      pair: 'Cabernet Sauvignon Gran Reserva Maipo'
    },
    {
      name: 'Langosta del Caribe a la Mantequilla de Ajo y Finas Hierbas',
      desc: 'Cola de langosta fresca flameada con ron caribeño añejo de 12 años, risotto de azafrán y vegetales baby.',
      tag: 'Gran Gala',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
      pair: 'Champagne Brut Imperial Möet'
    }
  ],
  postres: [
    {
      name: 'Domo de Chocolate Santander con Corazón de Maracuyá',
      desc: 'Cacao colombiano 70%, ganache untuosa, crocante de avellanas y helado artesanal de vainilla Bourbon.',
      tag: 'Mesa Dulce',
      image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80',
      pair: 'Vino de Oporto Tawny 10 Años'
    },
    {
      name: 'Milhoja Caramelizada con Arequipe de Antaño & Frutos Rojos',
      desc: 'Hojaldre artesanal horneado con mantequilla francesa, crema diplomática y coulis de frambuesas silvestres.',
      tag: 'Clásico Imperial',
      image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=800&q=80',
      pair: 'Moscato d’Asti Italiano'
    }
  ],
  bebidas: [
    {
      name: 'Coctelería de Autor con Ron Dictador & Frutas Nativas',
      desc: 'Mojitos de corozo, Gin Tonic con infusión de flor de hibisco y margaritas con sal de mar volcánica.',
      tag: 'Mixología VIP',
      image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80',
      pair: 'Barra Libre Ilimitada Prémium'
    }
  ]
};
