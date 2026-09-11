import React, { useState } from 'react';
import { 
  Sparkles, 
  MapPin, 
  Calendar, 
  Heart, 
  ShieldCheck, 
  ArrowRight, 
  Star, 
  CheckCircle, 
  Phone, 
  Mail, 
  Users, 
  Music, 
  Camera, 
  Wine, 
  Crown, 
  Palmtree, 
  ChevronRight,
  ChevronDown,
  Menu,
  X,
  Clock,
  DollarSign,
  Utensils,
  Volume2,
  Layers,
  Smartphone,
  Compass,
  MessageCircle,
  HelpCircle,
  Award,
  Flame,
  Coffee,
  Sparkle,
  Check
} from 'lucide-react';
import { PlaneaTuBodaModal } from './PlaneaTuBodaModal';
import { LocationDetailModal, LocationItem } from './LocationDetailModal';
import { AboutInfinityModal } from './AboutInfinityModal';

interface LandingPageProps {
  onOpenLogin: () => void;
  onEnterPlanner: () => void;
  isLoggedIn: boolean;
  userName?: string | null;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onOpenLogin,
  onEnterPlanner,
  isLoggedIn,
  userName
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [inspirationDropdownOpen, setInspirationDropdownOpen] = useState(false);
  
  // Modals state
  const [isPlanModalOpen, setIsPlanModalOpen] = useState(false);
  const [planModalBudget, setPlanModalBudget] = useState('Desde 60 Millones COP en adelante');
  const [planModalSource, setPlanModalSource] = useState<string | undefined>(undefined);

  const [selectedLocation, setSelectedLocation] = useState<LocationItem | null>(null);
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);

  const [isAboutModalOpen, setIsAboutModalOpen] = useState(false);
  const [aboutInitialTab, setAboutInitialTab] = useState<'about' | 'mission' | 'vision' | 'team'>('about');

  // Active tab for Gastronomy section
  const [activeGastroTab, setActiveGastroTab] = useState<'entradas' | 'fuertes' | 'postres' | 'bebidas' | 'estaciones'>('entradas');

  const openPlanModal = (budget?: string, source?: string) => {
    if (budget) setPlanModalBudget(budget);
    if (source) setPlanModalSource(source);
    setIsPlanModalOpen(true);
  };

  const openLocationDetail = (loc: LocationItem) => {
    setSelectedLocation(loc);
    setIsLocationModalOpen(true);
  };

  const openAboutModal = (tab: 'about' | 'mission' | 'vision' | 'team') => {
    setAboutInitialTab(tab);
    setIsAboutModalOpen(true);
  };

  // Detailed Locations Data
  const locations: LocationItem[] = [
    {
      id: 'santa-clara',
      name: 'Sofitel Legend Santa Clara',
      tag: 'Claustro Histórico Siglo XVII',
      area: 'Centro Histórico - San Diego',
      capacity: 'Hasta 280 invitados',
      maxGuests: 280,
      description: 'Capilla San Jerónimo, bóvedas coloniales, albercas rodeadas de palmeras milenarias y alta gastronomía francesa-caribeña.',
      longDescription: 'El Sofitel Legend Santa Clara es el epicentro del lujo colonial en el Caribe colombiano. Antiguo convento de las Clarisas fundado en 1621, combina historia viva con hospitalidad de cinco estrellas. Sus salones abovedados, el claustro central al aire libre y la mística Capilla San Jerónimo ofrecen el marco más exclusivo para una celebración nupcial inigualable.',
      mainImage: 'https://images.unsplash.com/photo-1544077960-604201fe74bc?auto=format&fit=crop&w=1200&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80'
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
        'Degustación de menú para novios y sommelier'
      ],
      highlights: ['Patrimonio Histórico', 'Capilla Consagrada', 'Suites Nupciales Legend'],
      historyNote: 'Un rincón donde el realismo mágico de García Márquez cobra vida en cada arco de piedra coralina.'
    },
    {
      id: 'las-americas',
      name: 'Hotel Las Américas Resort',
      tag: 'Playa, Brisa & Resort Tropical',
      area: 'Sector Cielo Mar - Playa Manzanillo',
      capacity: 'Hasta 500+ invitados',
      maxGuests: 500,
      description: 'Salones de gran formato y playa privada para ceremonias con el sol caribeño poniéndose sobre el océano.',
      longDescription: 'Las Américas Resort es el destino predilecto para parejas que sueñan con una boda frente al mar con infraestructura monumental. Sus amplias zonas de playa, pérgolas tropicales y el imponente Centro de Convenciones permiten recibir desde bodas íntimas en la arena hasta bodas multitudinarias con producción técnica de concierto.',
      mainImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1544077960-604201fe74bc?auto=format&fit=crop&w=800&q=80'
      ],
      spaces: [
        'Playa privada Manzanillo (Ceremonia Sunset en la arena)',
        'Pérgola Las Américas (Banquete tropical frente al mar)',
        'Gran Salón Nueva Granada (Fiesta de gala con aire acondicionado)',
        'Área Lounge & Piscinas Infinity'
      ],
      includedServices: [
        'Permisos marítimos y montaje técnico de pasarela en playa',
        'Control acústico y permisos de música hasta altas horas',
        'Alojamiento con tarifas preferenciales para invitados',
        'Plan de contingencia y carpas estructurales de lujo'
      ],
      highlights: ['Atardecer Sobre el Mar', 'Gran Capacidad', 'Alojamiento Integrado'],
      historyNote: 'La combinación perfecta entre la brisa del Caribe y la más avanzada tecnología para eventos.'
    },
    {
      id: 'casa-1537',
      name: 'Casa 1537 Colonial',
      tag: 'Patrimonio de Alta Arquitectura',
      area: 'Ciudad Amurallada',
      capacity: 'Hasta 350 invitados',
      maxGuests: 350,
      description: 'Una de las mansiones coloniales más exclusivas de Latinoamérica con techos de 9 metros y jardines secretos.',
      longDescription: 'Casa 1537 es una joya restaurada del siglo XVI ubicada en el corazón de la ciudad amurallada. Sus vigas de madera noble, muros de calicanto y múltiples niveles crean una atmósfera teatral y sofisticada. Es la locación predilecta para novios que buscan un ambiente íntimo, refinado y cargado de historia.',
      mainImage: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1544077960-604201fe74bc?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80'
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
        'Seguridad privada y protocolo de recepción'
      ],
      highlights: ['Privacidad Absoluta', 'Arquitectura Siglo XVI', 'Ubicación Premium'],
      historyNote: 'Elegancia señorial donde cada balcón evoca las leyendas doradas de la Cartagena virreinal.'
    },
    {
      id: 'teatro-heredia',
      name: 'Teatro Heredia Adolfo Mejía',
      tag: 'Grandeza de Ópera & Clasicismo',
      area: 'Plaza de la Merced',
      capacity: 'Hasta 400 invitados',
      maxGuests: 400,
      description: 'Plafón pintado por Enrique Grau, palcos dorados de estilo italiano y una atmósfera teatral inigualable.',
      longDescription: 'Inaugurado en 1911 para conmemorar el centenario de la independencia, el Teatro Heredia es una obra maestra del eclecticismo clásico. Su auditorio en forma de herradura, sus escalinatas de mármol blanco y su fastuoso plafón decorativo ofrecen una experiencia escénica digna de una boda de la realeza.',
      mainImage: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1544077960-604201fe74bc?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80'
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
      name: 'Islas del Rosario & Majagua',
      tag: 'Paraíso Insular Privado',
      area: 'Parque Nacional Corales del Rosario',
      capacity: 'Hasta 150 invitados',
      maxGuests: 150,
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
      name: 'Baluartes & Murallas de Cartagena',
      tag: 'Patrimonio de la Humanidad UNESCO',
      area: 'Murallas de San Ignacio & San Pedro',
      capacity: 'Hasta 400 invitados',
      maxGuests: 400,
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

  // Packages / Colecciones according to TAREAS 7 & 8
  const packageCards = [
    {
      id: 'esencial',
      title: 'Colección Esencial',
      price: 'Desde 60 Millones COP',
      budgetValue: 'Desde 60 Millones COP en adelante',
      description: 'Para bodas íntimas o de tamaño medio con un estándar refinado, diseño botánico y coordinación integral.',
      guestTarget: 'Hasta 80 invitados',
      features: [
        'Planeación integral y dirección de montaje segundo a segundo',
        'Locación en claustro colonial o casona histórica aliada',
        'Diseño floral botánico de autor y velas aromáticas cálidas',
        'Banquete gourmet de 3 tiempos con maridaje sugerido',
        'Música en vivo para ceremonia y DJ profesional para recepción',
        'Acceso a nuestra App de Bodas con plano 2D y RSVP digital'
      ],
      popular: false,
      badge: 'LA ESENCIA'
    },
    {
      id: 'mas-elegido',
      title: 'Colección Signature',
      price: 'Entre 100 y 180 Millones COP',
      budgetValue: 'Entre 100 y 180 Millones COP',
      description: 'La experiencia caribeña por excelencia: producción escenográfica completa, fin de semana náutico y banquete de autor.',
      guestTarget: '100 a 220 invitados',
      features: [
        'Organización 360° con equipo directivo de 8 coordinadores',
        'Locación premium (Santa Clara, Las Américas o Casa 1537)',
        'Día 1: Sunset Boat Party en yate privado & Cóctel de bienvenida',
        'Día 2: Ceremonia soñada, banquete de gala, orquesta & Hora Loca',
        'Día 3: Beach Recovery Brunch en club de playa caribeño',
        'Diseño escenográfico monumental, iluminación arquitectónica & mapping'
      ],
      popular: true,
      badge: 'LA MÁS ELEGIDA'
    },
    {
      id: 'exclusivo',
      title: 'Colección Grand Luxury',
      price: 'Desde 200 Millones COP',
      budgetValue: 'Desde 200 Millones COP',
      description: 'Lujo editorial sin precedentes, locaciones monumentales, alta gastronomía de autor y producción de concierto.',
      guestTarget: '200 a 450+ invitados',
      features: [
        'Dirección ejecutiva con equipo de 14 coordinadores y concierge VIP',
        'Locación monumental exclusiva (Teatro Heredia / Santa Clara / Baluartes)',
        'Diseño de estructuras aéreas, techos suspendidos e ingeniería de luces',
        'Catering de alta gastronomía internacional con barra libre premium ilimitada',
        'Producción técnica de concierto con orquestas de gala y pirotecnia fría',
        'Gestión documental completa, contratos legales y Google Drive VIP'
      ],
      popular: false,
      badge: 'EXCLUSIVIDAD TOTAL'
    }
  ];

  // Gastronomy Menu Data
  const gastronomyData = {
    entradas: [
      {
        name: 'Ceviche de Corvina al Maracuyá',
        desc: 'Pesca fresca del día curada en leche de tigre de maracuyá, maíz chulpi crocante, aguacate criollo y microbrotes de cilantro.',
        image: 'https://images.unsplash.com/photo-1535399831218-d5bd36d1a6b3?auto=format&fit=crop&w=600&q=80',
        tag: 'Caribe Fusión'
      },
      {
        name: 'Carimañolas Gourmet de Cangrejo Azul',
        desc: 'Masa artesanal de yuca rellena de jaiba azul cartagenera sobre emulsión de suero costeño trufado y polvo de tocineta.',
        image: 'https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&w=600&q=80',
        tag: 'Herencia Autóctona'
      },
      {
        name: 'Carpaccio de Lomo al Carbón',
        desc: 'Finas láminas de res selladas a la brasa con emulsión de alcaparras, virutas de queso Paipa madurado y chips de plátano verde.',
        image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80',
        tag: 'Clásico & Sofisticado'
      }
    ],
    fuertes: [
      {
        name: 'Posta Negra Cartagenera Tradicional',
        desc: 'Lomo fino braseado lentamente en reducción dulce de panela, clavos de olor y ají dulce, acompañado de arroz con coco titoté y plátano tentación.',
        image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
        tag: 'Plato Insignia'
      },
      {
        name: 'Salmón Glaseado en Tamarindo & Jengibre',
        desc: 'Filete de salmón salvaje sobre risotto cremoso de palmitos de Putumayo y reducción agridulce de tamarindo caribeño.',
        image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=600&q=80',
        tag: 'Mar & Selva'
      },
      {
        name: 'Medallón de Solomillo al Cacao de Montes de María',
        desc: 'Corte premium de res bañado en demi-glace de cacao fino de aroma, puré sedoso de ñame espino y vegetales baby salteados.',
        image: 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=600&q=80',
        tag: 'Alta Cocina de Autor'
      }
    ],
    postres: [
      {
        name: 'Torta Nupcial de Autor & Fondant de Seda',
        desc: 'Capas esponjosas de vainilla bourbon y amaretto con ganache de maracuyá y chocolate blanco, decorada con flores comestibles de oro.',
        image: 'https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=600&q=80',
        tag: 'Pastelería Real'
      },
      {
        name: 'Mesa Dulce de Bocados Típicos Cartageneros',
        desc: 'Mini enyucados con queso costeño, cocadas de arequipe y guayaba agria, trufas de chocolate de la Sierra Nevada y suspiros de limón.',
        image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=600&q=80',
        tag: 'Mesa de Dulces VIP'
      }
    ],
    bebidas: [
      {
        name: 'Mojito de Corozo Artesanal & Menta Silvestre',
        desc: 'Ron reserva caribeño infusionado con almíbar de corozo maduro, zumo de lima recién exprimido y menta fresca.',
        image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=600&q=80',
        tag: 'Cóctel de Bienvenida'
      },
      {
        name: 'Gin Tonic de Botánicos Caribeños & Romero',
        desc: 'Ginebra destilada premium con agua tónica artesanal, bayas de enebro, rodajas de carambolo y romero fresco flameado.',
        image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=600&q=80',
        tag: 'Barra Libre Premium'
      }
    ],
    estaciones: [
      {
        name: 'Live Ceviche & Oyster Bar',
        desc: 'Estación interactiva en vivo con chefs preparando ceviches al gusto de los invitados y ostras frescas con vinagreta de chalotas.',
        image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80',
        tag: 'Show Cooking Marino'
      },
      {
        name: 'Estación de Fritos Típicos Gourmet en Vivo',
        desc: 'Arepas de huevo de codorniz miniatura, buñuelos de frijol cabecita negra y empanaditas de carne especiada servidas calientes.',
        image: 'https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&w=600&q=80',
        tag: 'Tradición de Trasnocho'
      }
    ]
  };

  // Music & Entertainment Data according to TAREA 6
  const musicOptions = [
    {
      icon: Music,
      title: 'DJs Profesionales & Mixología Sonora',
      desc: 'Sets musicales personalizados, mezclas continuas en vivo, iluminación robótica de última generación y sonido envolvente para mantener la pista encendida hasta el amanecer.',
      badge: 'Imprescindible en Fiesta'
    },
    {
      icon: Volume2,
      title: 'Grupos Musicales & Tropical Band',
      desc: 'Formaciones de 6 a 8 integrantes con repertorios de son cubano, pop latino, boleros acústicos y salsa brava para animar el cóctel y la apertura de fiesta.',
      badge: 'Sabor Caribeño'
    },
    {
      icon: Heart,
      title: 'Cuartetos de Cuerdas para Ceremonia',
      desc: 'Violines, viola y violonchelo con adaptaciones de música clásica de gala y versiones orquestadas de canciones pop contemporáneas para la entrada nupcial.',
      badge: 'Solemnidad Clásica'
    },
    {
      icon: Crown,
      title: 'Orquestas de Gran Gala (12 a 16 Músicos)',
      desc: 'Metales, percusión mayor, cantantes solistas y show escénico de alta fidelidad para bodas monumentales que exigen un concierto en vivo privado.',
      badge: 'Alta Producción'
    },
    {
      icon: Sparkles,
      title: 'Músicos en Vivo Solistas (Sunset & Cóctel)',
      desc: 'Saxofonistas al atardecer, guitarristas flamencos, arpistas románticos y violinistas eléctricos para ambientar los momentos de cóctel y banquete.',
      badge: 'Toque Sensorial'
    },
    {
      icon: Flame,
      title: 'Hora Loca Cartagenera & Show Folclórico',
      desc: 'Comparsas tradicionales, bailarines de cumbia y champeta urbana, zanqueros luminosos, tambores batientes y antifaces artesanales de lujo.',
      badge: 'Explosión de Alegría'
    }
  ];

  return (
    <div className="min-h-screen bg-[#F9F5F0] text-[#1A1A1A] font-sans antialiased selection:bg-[#E2CAB0] selection:text-[#1A1A1A]">
      
      {/* 🌟 TOP NAVIGATION BAR */}
      <header className="sticky top-0 z-40 bg-[#F9F5F0]/95 backdrop-blur-md border-b border-[#E2CAB0] transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* LOGO TEXT */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#1A1A1A] text-[#C5A36A] flex items-center justify-center font-serif font-bold text-lg shadow-sm border border-[#C5A36A]/40">
              ∞
            </div>
            <div>
              <span className="font-serif text-xl font-bold tracking-wider text-[#1A1A1A] block leading-none">
                INFINITY
              </span>
              <span className="text-[9.5px] uppercase tracking-[0.25em] text-[#A68A5B] font-bold block mt-0.5">
                Wedding Planner
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-xs font-bold text-[#1A1A1A] tracking-wide uppercase">
            <a href="#inicio" className="hover:text-[#C5A36A] transition-colors">Inicio</a>
            <a href="#servicios" className="hover:text-[#C5A36A] transition-colors">Servicios</a>
            <a href="#colecciones" className="hover:text-[#C5A36A] transition-colors">Colecciones</a>
            
            {/* Dropdown Inspiración */}
            <div className="relative group">
              <button
                type="button"
                onClick={() => setInspirationDropdownOpen(!inspirationDropdownOpen)}
                onMouseEnter={() => setInspirationDropdownOpen(true)}
                className="flex items-center gap-1 hover:text-[#C5A36A] transition-colors cursor-pointer py-2 uppercase"
              >
                <span>Inspiración</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#C5A36A] group-hover:rotate-180 transition-transform" />
              </button>

              <div 
                onMouseLeave={() => setInspirationDropdownOpen(false)}
                className={`absolute top-full left-0 w-60 bg-[#F9F5F0] rounded-2xl shadow-xl border border-[#E2CAB0] py-2.5 px-1.5 space-y-1 transition-all z-50 normal-case ${
                  inspirationDropdownOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0'
                }`}
              >
                <a 
                  href="#locaciones"
                  onClick={() => setInspirationDropdownOpen(false)}
                  className="flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium text-[#1A1A1A] hover:bg-[#E2CAB0] hover:text-[#1A1A1A] transition-colors"
                >
                  <MapPin className="w-4 h-4 text-[#C5A36A]" />
                  <div>
                    <span className="font-bold block">Locaciones Icónicas</span>
                    <span className="text-[10px] text-[#6B5E51] font-normal">Claustros, playas y casonas</span>
                  </div>
                </a>
                <a 
                  href="#gastronomia"
                  onClick={() => setInspirationDropdownOpen(false)}
                  className="flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium text-[#1A1A1A] hover:bg-[#E2CAB0] hover:text-[#1A1A1A] transition-colors"
                >
                  <Utensils className="w-4 h-4 text-[#C5A36A]" />
                  <div>
                    <span className="font-bold block">Alta Gastronomía</span>
                    <span className="text-[10px] text-[#6B5E51] font-normal">Menús de autor & maridajes</span>
                  </div>
                </a>
                <a 
                  href="#musica"
                  onClick={() => setInspirationDropdownOpen(false)}
                  className="flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium text-[#1A1A1A] hover:bg-[#E2CAB0] hover:text-[#1A1A1A] transition-colors"
                >
                  <Music className="w-4 h-4 text-[#C5A36A]" />
                  <div>
                    <span className="font-bold block">Música & Puesta en Escena</span>
                    <span className="text-[10px] text-[#6B5E51] font-normal">Orquestas, cuerdas & DJs</span>
                  </div>
                </a>
                <a 
                  href="#proceso"
                  onClick={() => setInspirationDropdownOpen(false)}
                  className="flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium text-[#1A1A1A] hover:bg-[#E2CAB0] hover:text-[#1A1A1A] transition-colors"
                >
                  <Sparkles className="w-4 h-4 text-[#C5A36A]" />
                  <div>
                    <span className="font-bold block">Nuestro Proceso</span>
                    <span className="text-[10px] text-[#6B5E51] font-normal">Metodología paso a paso</span>
                  </div>
                </a>
              </div>
            </div>
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            {isLoggedIn ? (
              <button
                type="button"
                onClick={onEnterPlanner}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1A1A1A] text-[#F9F5F0] hover:bg-[#2C241D] text-xs font-bold tracking-wide transition-all shadow-sm cursor-pointer active:scale-95 border border-[#C5A36A]/30"
              >
                <span>Acceder a Mis Proyectos</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#C5A36A]" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onOpenLogin}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-[#1A1A1A] bg-[#E2CAB0] hover:bg-[#D6BEA4] border border-[#C5A36A]/40 transition-all cursor-pointer shadow-xs active:scale-95"
              >
                <span>Iniciar Sesión</span>
                <ArrowRight className="w-3 h-3 text-[#1A1A1A]" />
              </button>
            )}
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl text-[#1A1A1A] hover:bg-[#E2CAB0]"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#F9F5F0] border-b border-[#E2CAB0] px-6 py-5 space-y-4 text-sm font-semibold">
            <a 
              href="#inicio" 
              onClick={() => setMobileMenuOpen(false)}
              className="block text-[#1A1A1A] hover:text-[#C5A36A]"
            >
              Inicio
            </a>
            <a 
              href="#servicios" 
              onClick={() => setMobileMenuOpen(false)}
              className="block text-[#1A1A1A] hover:text-[#C5A36A]"
            >
              Servicios de Lujo
            </a>
            <a 
              href="#proceso" 
              onClick={() => setMobileMenuOpen(false)}
              className="block text-[#1A1A1A] hover:text-[#C5A36A]"
            >
              Nuestro Proceso
            </a>
            <a 
              href="#colecciones" 
              onClick={() => setMobileMenuOpen(false)}
              className="block text-[#1A1A1A] hover:text-[#C5A36A]"
            >
              Colecciones Nupciales
            </a>
            <a 
              href="#locaciones" 
              onClick={() => setMobileMenuOpen(false)}
              className="block text-[#1A1A1A] hover:text-[#C5A36A]"
            >
              Locaciones en Cartagena
            </a>
            <a 
              href="#gastronomia" 
              onClick={() => setMobileMenuOpen(false)}
              className="block text-[#1A1A1A] hover:text-[#C5A36A]"
            >
              Alta Gastronomía
            </a>
            <a 
              href="#musica" 
              onClick={() => setMobileMenuOpen(false)}
              className="block text-[#1A1A1A] hover:text-[#C5A36A]"
            >
              Música & Producción
            </a>
            
            <div className="pt-4 border-t border-[#E2CAB0] flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openPlanModal();
                }}
                className="w-full py-3 rounded-xl bg-[#C5A36A] text-white font-bold text-center text-xs shadow-md hover:bg-[#A68A5B]"
              >
                Planear tu Boda
              </button>
              
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenLogin();
                }}
                className="w-full py-2.5 rounded-xl bg-[#E2CAB0] border border-[#C5A36A]/40 text-[#1A1A1A] font-bold text-center text-xs"
              >
                {isLoggedIn ? 'Ir al Workspace de Proyectos' : 'Iniciar Sesión'}
              </button>
            </div>
          </div>
        )}
      </header>

      {/* 🌴 HERO SECTION: Luxury Cartagena Setting */}
      <section id="inicio" className="relative min-h-[92vh] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2000&q=85"
            alt="Boda en Cartagena de Indias"
            className="w-full h-full object-cover object-center scale-105 transition-transform duration-10000 hover:scale-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#14100D] via-[#1A1A1A]/70 to-[#1A1A1A]/35"></div>
          <div className="absolute inset-0 bg-radial from-transparent via-[#14100D]/40 to-[#14100D]/90"></div>
        </div>

        {/* Content Container */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-[#F9F5F0] py-24">
          
          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#E2CAB0]/15 backdrop-blur-md border border-[#C5A36A]/60 text-[#E2CAB0] text-xs font-semibold uppercase tracking-[0.2em] mb-6">
            <Palmtree className="w-3.5 h-3.5 text-[#C5A36A]" />
            <span>Cartagena de Indias &bull; Bodas de Destino & Lujo</span>
          </div>

          {/* Script typography */}
          <div className="mb-3">
            <span className="font-script text-4xl sm:text-6xl md:text-7xl text-[#E2CAB0] font-normal leading-none block drop-shadow-md">
              Noche de bodas
            </span>
          </div>

          {/* Main Editorial Headline */}
          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-normal tracking-tight text-white leading-[1.15] max-w-4xl mx-auto">
            La celebración de tus sueños en el <span className="italic font-serif-luxury text-[#E2CAB0]">Caribe histórico</span>
          </h1>

          {/* Subtitle */}
          <p className="mt-6 text-sm sm:text-base md:text-lg text-stone-200 font-light max-w-2xl mx-auto leading-relaxed">
            Fusionamos el misticismo colonial de los claustros del siglo XVII con la brisa cálida de las islas. Planificación integral 360°, diseño escenográfico en planos 2D y concierge de clase mundial.
          </p>

          {/* Actions */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              id="btn-hero-planear-boda"
              type="button"
              onClick={() => openPlanModal('Desde 60 Millones COP en adelante', 'Hero Principal')}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#C5A36A] hover:bg-[#A68A5B] text-white font-bold text-xs uppercase tracking-widest transition-all shadow-xl hover:shadow-[#C5A36A]/30 hover:-translate-y-0.5 active:scale-95 cursor-pointer flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-amber-100" />
              <span>Planear tu Boda</span>
            </button>

            <a
              href="#locaciones"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#E2CAB0]/20 hover:bg-[#E2CAB0]/35 backdrop-blur-md text-white border border-[#E2CAB0]/50 font-bold text-xs uppercase tracking-widest transition-all hover:-translate-y-0.5 cursor-pointer flex items-center justify-center gap-2"
            >
              <span>Explorar Locaciones</span>
              <ChevronRight className="w-4 h-4 text-[#E2CAB0]" />
            </a>
          </div>

          {/* Trust stats bar */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto pt-8 border-t border-[#E2CAB0]/20 text-stone-200">
            <div className="text-center p-2">
              <span className="font-serif text-2xl sm:text-3xl font-bold text-[#C5A36A] block">12+</span>
              <span className="text-[11px] uppercase tracking-wider text-[#E2CAB0]/80 font-medium">Años de Trayectoria</span>
            </div>
            <div className="text-center p-2">
              <span className="font-serif text-2xl sm:text-3xl font-bold text-[#C5A36A] block">350+</span>
              <span className="text-[11px] uppercase tracking-wider text-[#E2CAB0]/80 font-medium">Bodas en Cartagena</span>
            </div>
            <div className="text-center p-2">
              <span className="font-serif text-2xl sm:text-3xl font-bold text-[#C5A36A] block">15+</span>
              <span className="text-[11px] uppercase tracking-wider text-[#E2CAB0]/80 font-medium">Locaciones Aliadas</span>
            </div>
            <div className="text-center p-2">
              <span className="font-serif text-2xl sm:text-3xl font-bold text-[#C5A36A] block">100%</span>
              <span className="text-[11px] uppercase tracking-wider text-[#E2CAB0]/80 font-medium">Plataforma Digital</span>
            </div>
          </div>

        </div>
      </section>

      {/* 💎 SECCIÓN 1: SERVICIOS DE LUJO (FONDO #F9F5F0 + CARDS EN #E2CAB0) */}
      <section id="servicios" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-[11px] uppercase tracking-[0.25em] text-[#C5A36A] font-bold block mb-2">
            Servicios Exclusivos
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#1A1A1A] tracking-tight">
            Curaduría & Producción Integral <span className="font-serif italic text-[#A68A5B]">de Alto Nivel</span>
          </h2>
          
          {/* Note: Todos los servicios aplican para todos los rangos de presupuesto */}
          <div className="mt-3 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E2CAB0] border border-[#C5A36A]/40 text-xs text-[#1A1A1A] font-semibold">
            <CheckCircle className="w-4 h-4 text-[#A68A5B] shrink-0" />
            <span>Nuestros estándares y servicios de lujo aplican para todos los presupuestos: <strong>60M+</strong>, <strong>100-180M</strong> y <strong>200M+</strong></span>
          </div>

          <p className="mt-4 text-xs sm:text-sm text-[#6B5E51] font-light leading-relaxed">
            Sin importar el tamaño de tu celebración, cada pareja disfruta de nuestra tecnología exclusiva, dirección artística y acompañamiento logístico total.
          </p>
        </div>

        {/* 4 Cards con fondo #E2CAB0 para máximo contraste editorial y textura táctil */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* 1. Tecnología Aplicada */}
          <div className="bg-[#E2CAB0] rounded-3xl p-7 border border-[#C5A36A]/40 shadow-xs hover:shadow-xl hover:border-[#C5A36A] transition-all duration-300 group flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#F9F5F0] border border-[#C5A36A]/30 group-hover:bg-[#1A1A1A] group-hover:text-[#C5A36A] text-[#A68A5B] flex items-center justify-center transition-colors shadow-xs">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-lg font-bold text-[#1A1A1A]">
                Tecnología Aplicada
              </h3>
              <p className="text-xs text-[#1A1A1A]/85 leading-relaxed font-light">
                Plataforma digital en tiempo real para control presupuestal multidivisa (COP, USD, EUR), gestión de contratos, firma digital y repositorio seguro en la nube.
              </p>
            </div>
            <div className="pt-6 border-t border-[#C5A36A]/25 mt-6 flex items-center text-[11px] font-bold text-[#1A1A1A] gap-1">
              <span>Sincronización Total</span>
              <CheckCircle className="w-3.5 h-3.5 text-emerald-800" />
            </div>
          </div>

          {/* 2. Nuestra App de Bodas */}
          <div className="bg-[#E2CAB0] rounded-3xl p-7 border border-[#C5A36A]/40 shadow-xs hover:shadow-xl hover:border-[#C5A36A] transition-all duration-300 group flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#F9F5F0] border border-[#C5A36A]/30 group-hover:bg-[#1A1A1A] group-hover:text-[#C5A36A] text-[#A68A5B] flex items-center justify-center transition-colors shadow-xs">
                <Smartphone className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-lg font-bold text-[#1A1A1A]">
                Nuestra App de Bodas
              </h3>
              <p className="text-xs text-[#1A1A1A]/85 leading-relaxed font-light">
                Acceso exclusivo para los novios: confirmación de asistencia RSVP en línea, asignación de mesas, control de intolerancias alimentarias y portal interactivo para invitados.
              </p>
            </div>
            <div className="pt-6 border-t border-[#C5A36A]/25 mt-6 flex items-center text-[11px] font-bold text-[#1A1A1A] gap-1">
              <span>Exclusiva de Infinity</span>
              <CheckCircle className="w-3.5 h-3.5 text-emerald-800" />
            </div>
          </div>

          {/* 3. Diseños de Mapas 2D */}
          <div className="bg-[#E2CAB0] rounded-3xl p-7 border border-[#C5A36A]/40 shadow-xs hover:shadow-xl hover:border-[#C5A36A] transition-all duration-300 group flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#F9F5F0] border border-[#C5A36A]/30 group-hover:bg-[#1A1A1A] group-hover:text-[#C5A36A] text-[#A68A5B] flex items-center justify-center transition-colors shadow-xs">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-lg font-bold text-[#1A1A1A]">
                Diseños de Mapas 2D
              </h3>
              <p className="text-xs text-[#1A1A1A]/85 leading-relaxed font-light">
                Planificación espacial interactiva: distribución milimétrica de mesas redondas o imperiales, pista de baile, pasarela nupcial, tarima de orquesta y zonas lounge.
              </p>
            </div>
            <div className="pt-6 border-t border-[#C5A36A]/25 mt-6 flex items-center text-[11px] font-bold text-[#1A1A1A] gap-1">
              <span>Precisión Arquitectónica</span>
              <CheckCircle className="w-3.5 h-3.5 text-emerald-800" />
            </div>
          </div>

          {/* 4. Coordinación Día del Evento */}
          <div className="bg-[#E2CAB0] rounded-3xl p-7 border border-[#C5A36A]/40 shadow-xs hover:shadow-xl hover:border-[#C5A36A] transition-all duration-300 group flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#F9F5F0] border border-[#C5A36A]/30 group-hover:bg-[#1A1A1A] group-hover:text-[#C5A36A] text-[#A68A5B] flex items-center justify-center transition-colors shadow-xs">
                <Crown className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-lg font-bold text-[#1A1A1A]">
                Coordinación Día del Evento
              </h3>
              <p className="text-xs text-[#1A1A1A]/85 leading-relaxed font-light">
                Minutero segundo a segundo, dirección de proveedores en vivo, concierge VIP para invitados y resolución discreta de imprevistos para que ustedes solo vivan su fiesta.
              </p>
            </div>
            <div className="pt-6 border-t border-[#C5A36A]/25 mt-6 flex items-center text-[11px] font-bold text-[#1A1A1A] gap-1">
              <span>Tranquilidad Absoluta</span>
              <CheckCircle className="w-3.5 h-3.5 text-emerald-800" />
            </div>
          </div>

        </div>
      </section>

      {/* ⏳ SECCIÓN 2: NUESTRO PROCESO (FONDO #E2CAB0 + CARDS EN #F9F5F0) */}
      <section id="proceso" className="py-24 bg-[#E2CAB0] border-y border-[#C5A36A]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#A68A5B] font-bold block mb-2">
              Metodología Infinity
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#1A1A1A] tracking-tight">
              Nuestro Proceso <span className="font-serif italic text-[#A68A5B]">de Planeación</span>
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-[#1A1A1A]/80 font-light leading-relaxed">
              Un viaje fluido y emocionante de 4 fases para convertir su visión en una celebración cartagenera impecable.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {[
              {
                step: '01',
                title: 'Diagnóstico & Visión',
                subtitle: 'Mes 1 - 2',
                desc: 'Entrevista de estilo, estructuración del presupuesto maestro multidivisa y selección de la locación histórica o caribeña ideal.',
                icon: Compass
              },
              {
                step: '02',
                title: 'Curaduría & Alianzas',
                subtitle: 'Mes 3 - 5',
                desc: 'Degustación privada de alta gastronomía, selección de diseño botánico floral, fotografía editorial y contratación de orquesta.',
                icon: Heart
              },
              {
                step: '03',
                title: 'Diseño 2D & Producción',
                subtitle: 'Mes 6 - 8',
                desc: 'Simulación arquitectónica de planos de mesas, ingeniería lumínica, minuta de tiempos segundo a segundo y confirmación RSVP.',
                icon: Layers
              },
              {
                step: '04',
                title: 'Coordinación In Situ',
                subtitle: 'Semana de Boda',
                desc: 'Despliegue del equipo de 8 a 14 coordinadores in situ, concierge VIP para invitados y dirección absoluta del gran día.',
                icon: Sparkles
              }
            ].map((p, idx) => {
              const Icon = p.icon;
              return (
                <div key={idx} className="bg-[#F9F5F0] rounded-3xl p-7 border border-[#C5A36A]/30 shadow-xs relative flex flex-col justify-between group hover:shadow-lg transition-all">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-2xl font-bold text-[#C5A36A] group-hover:text-[#A68A5B] transition-colors">
                        {p.step}
                      </span>
                      <div className="w-10 h-10 rounded-xl bg-[#E2CAB0] text-[#1A1A1A] flex items-center justify-center border border-[#C5A36A]/40">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>

                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-[#A68A5B] block">
                        {p.subtitle}
                      </span>
                      <h3 className="font-serif text-base font-bold text-[#1A1A1A] mt-0.5">
                        {p.title}
                      </h3>
                    </div>

                    <p className="text-xs text-[#1A1A1A]/80 leading-relaxed font-light">
                      {p.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#DECBB7] mt-6 flex items-center text-[11px] font-semibold text-[#A68A5B]">
                    <span>Fase Certificada</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 🏰 SECCIÓN 3: COLECCIONES NUPCIALES (FONDO #F9F5F0 + CARDS #E2CAB0 & #1A1A1A) */}
      <section id="colecciones" className="py-24 bg-[#F9F5F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#C5A36A] font-bold block mb-2">
              Nuestras Colecciones
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#1A1A1A] tracking-tight">
              Colecciones Nupciales <span className="font-serif italic text-[#A68A5B]">a tu Medida</span>
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-[#6B5E51] font-light leading-relaxed">
              Transparencia presupuestal desde el primer día. Selecciona la colección que mejor se adapte a tu visión y cotízala al instante.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8">
            {packageCards.map((pkg) => (
              <div 
                key={pkg.id}
                className={`rounded-3xl p-8 transition-all flex flex-col justify-between relative ${
                  pkg.popular 
                    ? 'bg-[#1A1A1A] text-white shadow-2xl scale-102 lg:-translate-y-2 border-2 border-[#C5A36A]' 
                    : 'bg-[#E2CAB0] text-[#1A1A1A] border border-[#C5A36A]/40 shadow-xs hover:shadow-lg'
                }`}
              >
                {/* Badges on all cards */}
                {pkg.badge && (
                  <div className={`absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-[10.5px] font-bold uppercase tracking-widest shadow-md ${
                    pkg.popular 
                      ? 'bg-[#C5A36A] text-[#1A1A1A] font-bold border border-amber-300/40' 
                      : 'bg-[#1A1A1A] text-[#E2CAB0] border border-[#C5A36A]/50'
                  }`}>
                    {pkg.badge}
                  </div>
                )}

                <div className="space-y-6">
                  <div>
                    <h3 className="font-serif text-2xl font-bold mt-1">
                      {pkg.title}
                    </h3>
                    <div className="mt-2">
                      <span className={`text-xl font-bold font-serif ${pkg.popular ? 'text-[#E2CAB0]' : 'text-[#A68A5B]'}`}>
                        {pkg.price}
                      </span>
                      <span className={`text-[11px] block mt-0.5 ${pkg.popular ? 'text-stone-300' : 'text-[#6B5E51]'}`}>
                        {pkg.guestTarget}
                      </span>
                    </div>
                    <p className={`text-xs mt-3 leading-relaxed ${pkg.popular ? 'text-stone-300' : 'text-[#1A1A1A]/85'}`}>
                      {pkg.description}
                    </p>
                  </div>

                  <div className={`h-px ${pkg.popular ? 'bg-white/15' : 'bg-[#C5A36A]/30'}`} />

                  <ul className="space-y-3 text-xs">
                    {pkg.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2.5">
                        <CheckCircle className={`w-4 h-4 shrink-0 mt-0.5 ${pkg.popular ? 'text-[#C5A36A]' : 'text-[#A68A5B]'}`} />
                        <span className={pkg.popular ? 'text-stone-200' : 'text-[#1A1A1A]'}>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-8 mt-8 border-t border-inherit">
                  <button
                    type="button"
                    onClick={() => openPlanModal(pkg.budgetValue, pkg.title)}
                    className={`w-full py-4 rounded-full font-bold text-xs uppercase tracking-widest transition-all shadow-md cursor-pointer active:scale-95 flex items-center justify-center gap-2 ${
                      pkg.popular
                        ? 'bg-[#C5A36A] hover:bg-[#A68A5B] text-[#FFFFFF] shadow-lg hover:shadow-[#C5A36A]/30'
                        : 'bg-[#1A1A1A] hover:bg-[#2C241D] text-[#FFFFFF]'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-200" />
                    <span>Cotizar Colección</span>
                  </button>
                </div>

              </div>
            ))}
          </div>

          {/* CTA Adicional tras Colecciones */}
          <div className="mt-12 p-6 rounded-3xl bg-[#E2CAB0] border border-[#C5A36A]/40 max-w-2xl mx-auto text-center flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs">
            <div className="text-left">
              <h4 className="font-serif font-bold text-sm text-[#1A1A1A]">¿Tienes un presupuesto personalizado?</h4>
              <p className="text-xs text-[#1A1A1A]/80 font-light">Diseñamos propuestas a medida para cualquier número de invitados.</p>
            </div>
            <button
              type="button"
              onClick={() => openPlanModal('Por definir con mi Asesor', 'Propuesta a Medida')}
              className="px-6 py-2.5 rounded-full bg-[#C5A36A] hover:bg-[#A68A5B] text-white text-xs font-bold uppercase tracking-wider transition-all cursor-pointer shrink-0"
            >
              Cotizar Ahora
            </button>
          </div>

        </div>
      </section>

      {/* 🏛️ SECCIÓN 4: LOCACIONES ICÓNICAS (FONDO #E2CAB0 + CARDS #F9F5F0) */}
      <section id="locaciones" className="py-24 bg-[#E2CAB0] border-y border-[#C5A36A]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <span className="text-[11px] uppercase tracking-[0.25em] text-[#A68A5B] font-bold block mb-2">
                Locaciones Exclusivas
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#1A1A1A] tracking-tight">
                Escenarios Icónicos en <span className="font-serif italic text-[#A68A5B]">Cartagena de Indias</span>
              </h2>
            </div>
            <p className="text-xs text-[#1A1A1A]/85 max-w-md font-light leading-relaxed">
              Mantenemos alianzas directas con los recintos más codiciados de Cartagena. Haz clic en cualquiera de ellas para explorar fotos, capacidad, mapa y servicios.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {locations.map((loc) => (
              <div 
                key={loc.id}
                onClick={() => openLocationDetail(loc)}
                className="bg-[#F9F5F0] rounded-3xl overflow-hidden border border-[#C5A36A]/30 shadow-xs hover:shadow-xl transition-all duration-300 group cursor-pointer"
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={loc.mainImage} 
                    alt={loc.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent"></div>
                  <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-full text-white text-[10px] font-bold">
                    Ver Galería & Espacios
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-[#1A1A1A] text-[#E2CAB0] px-2.5 py-1 rounded-md backdrop-blur-xs border border-[#C5A36A]/40">
                      {loc.area}
                    </span>
                    <h3 className="font-serif text-lg font-bold mt-1 text-white">
                      {loc.name}
                    </h3>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <p className="text-xs text-[#1A1A1A]/80 leading-relaxed line-clamp-2 font-light">
                    {loc.description}
                  </p>

                  <div className="flex items-center justify-between pt-3 border-t border-[#DECBB7] text-[11px] text-[#1A1A1A]">
                    <span className="font-semibold text-[#A68A5B] flex items-center gap-1">
                      <Users className="w-3.5 h-3.5" />
                      {loc.capacity}
                    </span>
                    
                    <span className="text-xs font-bold text-[#1A1A1A] group-hover:text-[#C5A36A] flex items-center gap-1">
                      <span>Ver Detalles</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 🍽️ SECCIÓN 5: ALTA GASTRONOMÍA (FONDO #F9F5F0 + TABS & CARDS EN #E2CAB0) */}
      <section id="gastronomia" className="py-24 bg-[#F9F5F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#C5A36A] font-bold block mb-1">
              Alta Cocina de Autor
            </span>
            <div className="font-script text-3xl sm:text-5xl text-[#C5A36A] mb-1">
              Sabores que enamoran
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#1A1A1A] tracking-tight">
              Una Experiencia Gastronómica <span className="font-serif italic text-[#A68A5B]">Inolvidable</span>
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-[#6B5E51] font-light leading-relaxed">
              Inspirada en la alta cocina colonial francesa y del Caribe moderno. Menús curados con ingredientes locales, maridajes de sommelier y degustaciones privadas previas a la boda.
            </p>
          </div>

          {/* Interactive Categories Tabs con tono #E2CAB0 */}
          <div className="flex flex-wrap justify-center gap-2.5 mt-10">
            {[
              { id: 'entradas', label: 'Entradas', icon: Utensils },
              { id: 'fuertes', label: 'Platos Fuertes', icon: Sparkles },
              { id: 'postres', label: 'Postres & Mesa Dulce', icon: Heart },
              { id: 'bebidas', label: 'Bebidas & Coctelería', icon: Wine },
              { id: 'estaciones', label: 'Estaciones en Vivo', icon: Flame }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeGastroTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveGastroTab(tab.id as any)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#1A1A1A] text-[#E2CAB0] shadow-md border border-[#C5A36A]'
                      : 'bg-[#E2CAB0] text-[#1A1A1A] hover:bg-[#D6BEA4] border border-[#C5A36A]/40'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#C5A36A]' : 'text-[#A68A5B]'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Dishes Grid con Cards #E2CAB0 */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gastronomyData[activeGastroTab].map((dish, dIdx) => (
              <div 
                key={dIdx}
                className="bg-[#E2CAB0] rounded-3xl overflow-hidden border border-[#C5A36A]/40 shadow-xs hover:shadow-lg transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={dish.image} 
                      alt={dish.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    />
                    <div className="absolute top-3 left-3 bg-[#1A1A1A]/90 backdrop-blur-xs text-[#E2CAB0] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md border border-[#C5A36A]/30">
                      {dish.tag}
                    </div>
                  </div>

                  <div className="p-5 space-y-2">
                    <h3 className="font-serif text-base font-bold text-[#1A1A1A]">
                      {dish.name}
                    </h3>
                    <p className="text-xs text-[#1A1A1A]/85 leading-relaxed font-light">
                      {dish.desc}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <div className="pt-3 border-t border-[#C5A36A]/25 flex items-center justify-between text-[11px] text-[#A68A5B] font-semibold">
                    <span>Incluido en degustación</span>
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-800" />
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 🎵 SECCIÓN 6: MÚSICA & ENTRETENIMIENTO (FONDO #E2CAB0 + CARDS EN #F9F5F0) */}
      <section id="musica" className="py-24 bg-[#E2CAB0] border-y border-[#C5A36A]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#A68A5B] font-bold block mb-1">
              Ritmo & Puesta en Escena
            </span>
            <div className="font-script text-3xl sm:text-5xl text-[#A68A5B] mb-1">
              Emoción en cada nota
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#1A1A1A] tracking-tight">
              La Música de tu <span className="font-serif italic text-[#A68A5B]">Sueño Caribeño</span>
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-[#1A1A1A]/80 font-light leading-relaxed">
              Desde la solemnidad clásica de un cuarteto de cuerdas en la ceremonia colonial hasta orquestas de gala en vivo y la vibrante hora loca cartagenera.
            </p>
          </div>

          {/* Music Options Cards */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {musicOptions.map((opt, oIdx) => {
              const Icon = opt.icon;
              return (
                <div 
                  key={oIdx}
                  className="bg-[#F9F5F0] rounded-3xl p-7 border border-[#C5A36A]/30 shadow-xs hover:shadow-lg transition-all group flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-2xl bg-[#E2CAB0] border border-[#C5A36A]/40 group-hover:bg-[#1A1A1A] group-hover:text-[#C5A36A] text-[#A68A5B] flex items-center justify-center transition-colors">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-[10px] uppercase font-bold tracking-wider text-[#1A1A1A] bg-[#E2CAB0] border border-[#C5A36A]/40 px-2.5 py-1 rounded-full">
                        {opt.badge}
                      </span>
                    </div>

                    <h3 className="font-serif text-base sm:text-lg font-bold text-[#1A1A1A]">
                      {opt.title}
                    </h3>

                    <p className="text-xs text-[#1A1A1A]/80 leading-relaxed font-light">
                      {opt.desc}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-[#DECBB7] mt-6 flex items-center justify-between text-[11px] text-[#A68A5B] font-semibold">
                    <span>Producción Sonora Certificada</span>
                    <Sparkles className="w-3.5 h-3.5 text-[#C5A36A]" />
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 💌 SECCIÓN 7: CONTACTO & SOLICITUD VIP (FONDO OSCURO #1A1A1A + CARD FORMULARIO #E2CAB0) */}
      <section id="contacto" className="py-24 bg-[#1A1A1A] text-[#F9F5F0] relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <div className="space-y-6">
              <span className="text-[11px] uppercase tracking-[0.25em] text-[#C5A36A] font-bold block">
                Conversemos sobre tu boda
              </span>
              <div className="font-script text-4xl sm:text-6xl text-[#E2CAB0]">
                El inicio de tu historia
              </div>
              <h2 className="font-serif text-2xl sm:text-4xl text-white tracking-tight leading-tight">
                Empecemos a diseñar tu boda soñada en Cartagena
              </h2>
              <p className="text-xs sm:text-sm text-stone-300 font-light leading-relaxed">
                Agenda una sesión de asesoría virtual o presencial con nuestra Gerencia de Bodas. Evaluaremos disponibilidad de locaciones, estimación presupuestal y concepto estético inicial.
              </p>

              <div className="space-y-3 pt-4 text-xs text-stone-300">
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-[#C5A36A]" />
                  <span>Edificio Infinitum &bull; Bocagrande, Cartagena de Indias, Colombia</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#C5A36A]" />
                  <span>+57 300 892 4411 &bull; Atención Telefónica & Citas</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#C5A36A]" />
                  <span>gerencia@infinityweddingcartagena.com</span>
                </div>
              </div>
            </div>

            {/* Quick CTA Box en #E2CAB0 */}
            <div className="bg-[#E2CAB0] text-[#1A1A1A] rounded-3xl p-8 border-2 border-[#C5A36A] shadow-2xl text-center space-y-5">
              <div className="w-14 h-14 rounded-2xl bg-[#F9F5F0] text-[#C5A36A] border border-[#C5A36A]/30 mx-auto flex items-center justify-center">
                <Sparkles className="w-7 h-7" />
              </div>
              
              <h3 className="font-serif text-2xl font-bold text-[#1A1A1A]">
                Solicitar Asesoría Gratuita
              </h3>
              <p className="text-xs text-[#1A1A1A]/85 max-w-sm mx-auto leading-relaxed font-light">
                Completa nuestro formulario interactivo y recibe una propuesta inicial personalizada en menos de 24 horas.
              </p>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => openPlanModal('Desde 60 Millones COP en adelante', 'Banner Contacto')}
                  className="w-full py-4 rounded-2xl bg-[#C5A36A] hover:bg-[#A68A5B] text-white text-xs font-bold uppercase tracking-widest shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-amber-100" />
                  <span>Planear mi Boda Ahora</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 🏛️ SECCIÓN 8: FOOTER CORPORATIVO (FONDO #14100D) */}
      <footer className="bg-[#14100D] text-stone-400 py-16 border-t border-[#C5A36A]/30 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
            
            {/* 1. Infinity Brand Summary */}
            <div className="space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-white/10 text-[#C5A36A] flex items-center justify-center font-serif font-bold text-base border border-[#C5A36A]/40">
                  ∞
                </div>
                <span className="font-serif text-base font-bold text-white tracking-widest">
                  INFINITY
                </span>
              </div>
              <p className="text-[11px] text-stone-400 leading-relaxed font-light">
                Empresa boutique líder en diseño escenográfico, coordinación logística y bodas de destino en Cartagena de Indias, Colombia.
              </p>
              <div className="text-[10px] text-stone-500 font-mono pt-1">
                NIT 901.458.732-4 &bull; RNT 84920
              </div>
            </div>

            {/* 2. Navegación */}
            <div className="space-y-2">
              <h3 className="font-serif text-sm font-bold text-[#C5A36A]">Navegación</h3>
              <ul className="space-y-1.5 text-[11px]">
                <li><a href="#inicio" className="hover:text-[#E2CAB0] transition-colors">Inicio</a></li>
                <li><a href="#servicios" className="hover:text-[#E2CAB0] transition-colors">Servicios de Lujo</a></li>
                <li><a href="#proceso" className="hover:text-[#E2CAB0] transition-colors">Nuestro Proceso</a></li>
                <li><a href="#colecciones" className="hover:text-[#E2CAB0] transition-colors">Colecciones Nupciales</a></li>
                <li><a href="#locaciones" className="hover:text-[#E2CAB0] transition-colors">Locaciones en Cartagena</a></li>
                <li><a href="#gastronomia" className="hover:text-[#E2CAB0] transition-colors">Alta Gastronomía</a></li>
                <li><a href="#musica" className="hover:text-[#E2CAB0] transition-colors">Música & Producción</a></li>
              </ul>
            </div>

            {/* 3. Acerca de Infinity */}
            <div className="space-y-2">
              <h3 className="font-serif text-sm font-bold text-[#C5A36A]">Acerca de Infinity</h3>
              <ul className="space-y-1.5 text-[11px]">
                <li>
                  <button 
                    type="button" 
                    onClick={() => openAboutModal('about')}
                    className="hover:text-[#E2CAB0] transition-colors text-left cursor-pointer"
                  >
                    Quiénes Somos
                  </button>
                </li>
                <li>
                  <button 
                    type="button" 
                    onClick={() => openAboutModal('mission')}
                    className="hover:text-[#E2CAB0] transition-colors text-left cursor-pointer"
                  >
                    Nuestra Misión
                  </button>
                </li>
                <li>
                  <button 
                    type="button" 
                    onClick={() => openAboutModal('vision')}
                    className="hover:text-[#E2CAB0] transition-colors text-left cursor-pointer"
                  >
                    Nuestra Visión
                  </button>
                </li>
                <li>
                  <button 
                    type="button" 
                    onClick={() => openAboutModal('team')}
                    className="hover:text-[#E2CAB0] transition-colors text-left cursor-pointer"
                  >
                    Equipo de Planners
                  </button>
                </li>
              </ul>
            </div>

            {/* 4. Contacto & Ubicación */}
            <div className="space-y-2.5">
              <h3 className="font-serif text-sm font-bold text-[#C5A36A]">Contacto en Cartagena</h3>
              <div className="text-[11px] text-stone-400 space-y-1.5 leading-relaxed">
                <p className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#C5A36A] shrink-0 mt-0.5" />
                  <span>Edificio Infinitum, Cra. 3 # 6-34, Bocagrande, Cartagena de Indias</span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#C5A36A] shrink-0" />
                  <span>+57 300 892 4411</span>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#C5A36A] shrink-0" />
                  <span>gerencia@infinityweddingcartagena.com</span>
                </p>
                <p className="text-[10px] text-stone-500 pt-1">
                  Atención: Lunes a Sábado 8:00 AM - 7:00 PM
                </p>
              </div>
            </div>

          </div>

          <div className="mt-12 pt-8 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between text-[10.5px] text-stone-500 gap-4">
            <p>
              &copy; {new Date().getFullYear()} Infinity Wedding Planner & Events S.A.S. Todos los derechos reservados.
            </p>
            <p>
              Certificación IADWP &bull; ABC Wedding Planners Association
            </p>
          </div>
        </div>
      </footer>

      {/* 🌟 MODALS */}
      {/* 1. Modal Planea tu Boda (TAREA 1 & 2) */}
      <PlaneaTuBodaModal
        isOpen={isPlanModalOpen}
        onClose={() => setIsPlanModalOpen(false)}
        initialBudget={planModalBudget}
        sourceTitle={planModalSource}
      />

      {/* 2. Modal Página Interna de Locación (TAREA 4) */}
      <LocationDetailModal
        location={selectedLocation}
        isOpen={isLocationModalOpen}
        onClose={() => setIsLocationModalOpen(false)}
        onPlanWedding={(locName) => {
          openPlanModal('Desde 60 Millones COP en adelante', `Locación: ${locName}`);
        }}
      />

      {/* 3. Modal Acerca de Infinity (TAREA 8) */}
      <AboutInfinityModal
        isOpen={isAboutModalOpen}
        onClose={() => setIsAboutModalOpen(false)}
        initialTab={aboutInitialTab}
        onPlanWedding={() => {
          setIsAboutModalOpen(false);
          openPlanModal('Desde 60 Millones COP en adelante', 'Acerca de Infinity');
        }}
      />

    </div>
  );
};
