export interface JournalArticle {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: 'Tendencias 2026' | 'Destinos' | 'Moda Nupcial' | 'Gastronomía' | 'Escenografía';
  categoryTag: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  publishDate: string;
  readTime: string;
  issueNumber: string;
  heroImage: string;
  secondaryImage?: string;
  excerpt: string;
  pullQuote: string;
  content: {
    intro: string;
    sections: {
      heading: string;
      body: string;
      highlight?: string;
      image?: string;
      imageCaption?: string;
    }[];
    conclusion: string;
    trendTakeaway: string[];
  };
  pinterestPinUrl: string;
  instagramTag: string;
  isFeatured?: boolean;
}

export const journalArticlesData: JournalArticle[] = [
  {
    id: 'velo-catedral-caribe-2026',
    slug: 'el-velo-catedral-vuelve-version-caribe-2026',
    title: 'El Velo Catedral en Seda & Brisa Marina',
    subtitle: 'El retorno de la alta costura sacra adaptada a los vientos alisios de Cartagena',
    category: 'Moda Nupcial',
    categoryTag: 'TENDENCIA 2026 &bull; ALTA COSTURA',
    author: {
      name: 'Dirección Creativa Infinity',
      role: 'Editorial Haute Couture Council',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
    },
    publishDate: 'Agosto 2026',
    readTime: '4 min lectura',
    issueNumber: 'VOL. 08 &bull; EDICIÓN NOVIAS',
    heroImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=1200&q=80',
    excerpt: 'Tras años de minimalismo y velos cortos, el 2026 consagra la silueta monumental: tules de seda italiana de 4.5 metros bordados con motivos botánicos caribeños que flotan con el viento de las murallas.',
    pullQuote: '«El velo catedral ya no es solo tradición conventual; en 2026 es una pieza escultórica que dialoga con los arcos del siglo XVII y la brisa del Caribe.»',
    content: {
      intro: 'La moda nupcial para bodas de destino en Colombia experimenta su transformación más poética. En las pasarelas de Milán y París, así como en las bodas más sofisticadas celebradas en el Sofitel Santa Clara y la Catedral Santa Catalina, el dramatismo refinado ha vuelto para desplazar a la sobriedad extrema.',
      sections: [
        {
          heading: '1. Seda Micro-Pervaporada y Bordado Botánico',
          body: 'El reto histórico del velo catedral en el trópico siempre fue el peso térmico y la humedad. Los grandes talleres de costura están empleando tules de seda de gramaje ultra-ligero (menos de 18 g/m²), enriquecidos con microperlas mate e hilo de lino orgánico que forman siluetas de orquídeas y follaje nativo sin añadir rigidez.',
          highlight: 'El tejido debe respirar y tener memoria de movimiento para que la brisa de las 17:30 h en los baluartes cree un vuelo cinemático perfecto.',
          image: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1000&q=80',
          imageCaption: 'Detalle de caída fluida sobre escalinatas coloniales de San Pedro Claver.'
        },
        {
          heading: '2. Del Altar Sacro al Coctel Sunset',
          body: 'La arquitectura del vestido incorpora broches invisibles de oro blanco o perla barroca para transformar el velo en una capa fluida durante el atardecer, permitiendo a la novia transitar del recogimiento del claustro al festejo costero sin perder el impacto visual.',
          highlight: 'El protocolo moderno ya no exige despojarse del velo: exige reinventarlo en cada tiempo del evento.'
        }
      ],
      conclusion: 'En Infinity hemos integrado esta directriz en nuestras guías de estilismo nupcial para novias de Nueva York, Madrid y Bogotá, coordinando pruebas de movimiento directamente en las locaciones con luz natural.',
      trendTakeaway: [
        'Largo recomendado: 4.20 a 4.80 metros con caída circular.',
        'Paleta de velo: Blanco yeso cálido (#FAF7F2) y Champagne pálido en lugar de blanco óptico frío.',
        'Peinado asociado: Moño bajo pulido con raya al medio para contrarrestar el volumen de la cola.'
      ]
    },
    pinterestPinUrl: 'https://co.pinterest.com/search/pins/?q=velo%20catedral%20boda%20cartagena',
    instagramTag: '@infinityweddingsplanner',
    isFeatured: true
  },
  {
    id: 'los-3-colores-bocagrande-2026',
    slug: 'los-3-colores-que-dominaran-bocagrande-y-claustros',
    title: 'La Marea Neutra: Los 3 Tonos de 2026',
    subtitle: 'El fin del blanco absoluto: cómo el Arena Papel, Mocha Mousse y Oro Pálido redefinen la elegancia',
    category: 'Tendencias 2026',
    categoryTag: 'PRONÓSTICO CROMÁTICO &bull; DECOR',
    author: {
      name: 'Sofía Valderrama',
      role: 'Head of Scenography & Aesthetics',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80'
    },
    publishDate: 'Julio 2026',
    readTime: '3 min lectura',
    issueNumber: 'VOL. 07 &bull; COLOR FORECAST',
    heroImage: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1600&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1200&q=80',
    excerpt: 'El blanco polar de laboratorio queda atrás. 2026 abraza una paleta editorial táctil inspirada en el papel de revista vintage, piedras de cantera colonial y la arena seca de las islas caribeñas.',
    pullQuote: '«El verdadero lujo no deslumbra con brillo sintético; seduce a través de texturas mate y contrastes monocromáticos en tonos tierra suave.»',
    content: {
      intro: 'La saturación visual de eventos sobrecargados de color neón o blanco gélido ha provocado un giro hacia la quiet luxury nupcial. En Cartagena, donde la piedra coralina ya posee una pigmentación dorada natural, la cromática debe fundirse con la arquitectura en lugar de competir con ella.',
      sections: [
        {
          heading: '1. Arena Editorial (#F4EDE4 & #EFE6DA)',
          body: 'Utilizado en mantelerías de lino belga pesado sin planchado rígido, papelería botánica prensada a mano y tapicerías de sillas Wishbone. Aporta una calidez inmensa bajo la luz de las velas.',
          highlight: 'Refleja la luz dorada sin generar reflejos duros en la fotografía editorial.'
        },
        {
          heading: '2. Mocha Mousse & Taupe (#8B7E74)',
          body: 'El sustituto definitivo del negro o café oscuro en herrajes, tipografías impresas y estructuras florales. Es un tono aterciopelado que confiere profundidad sin sentirse sombrío.',
          image: 'https://images.unsplash.com/photo-1544077960-604201fe74bc?auto=format&fit=crop&w=1000&q=80',
          imageCaption: 'Mesas imperiales con centros botánicos en gradación arena y taupe.'
        },
        {
          heading: '3. Oro Fino Champagne (#C9B896)',
          body: 'Lejos de los dorados bronce chillones de antaño, este metalizado satinado mate emula la orfebrería de museo. Se aplica en cubertería de acero forjado, ribetes de cristalería tallada y candelabros de pie.',
          highlight: 'El brillo es táctil y difuso, creando una atmósfera cinematográfica al caer la noche.'
        }
      ],
      conclusion: 'Esta tríada cromática forma la base estructural de las nuevas Colecciones Infinity para la temporada 2026/2027.',
      trendTakeaway: [
        'Adiós al mantel blanco óptico; bienvenida la textura de lino natural.',
        'Mezcla de vajillas cerámicas artesanales con bordes irregulares.',
        'Velas cónicas en cera de abejas teñida en taupe y champagne.'
      ]
    },
    pinterestPinUrl: 'https://co.pinterest.com/search/pins/?q=paleta%20colores%20boda%20lujo%20neutros',
    instagramTag: '@infinityweddingsplanner',
    isFeatured: false
  },
  {
    id: 'banquetes-botanicos-claustros',
    slug: 'banquetes-botanicos-la-nueva-era-de-la-cena-nupcial',
    title: 'Banquetes Botánicos en Claustros del S. XVII',
    subtitle: 'La fusión de jardines suspendidos, árboles vivos y gastronomía sensorial por tiempos',
    category: 'Gastronomía',
    categoryTag: 'EXPERIENCIA SENSORIAL &bull; GOURMET',
    author: {
      name: 'Chef Andrés Mendoza & Infinity',
      role: 'Culinary Curation Partner',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
    },
    publishDate: 'Junio 2026',
    readTime: '5 min lectura',
    issueNumber: 'VOL. 06 &bull; TASTE & SPACE',
    heroImage: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1600&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1200&q=80',
    excerpt: 'El concepto tradicional de "mesa de banquete" evoluciona hacia una experiencia botánica inmersiva: techos vivos de helechos y pasifloras, iluminación cenital tenue y maridaje de autor de 5 tiempos.',
    pullQuote: '«Cenar bajo un claustro de 400 años no debe sentirse como un restaurante de gala; debe sentirse como un banquete señorial secreto en medio de un jardín privado.»',
    content: {
      intro: 'Las parejas internacionales que escogen Cartagena buscan más que una cena convencional: demandan una vivencia culinaria que honre la despensa caribeña con la técnica más rigurosa de la cocina contemporánea.',
      sections: [
        {
          heading: '1. Techos Suspendidos de Botánica Nativa',
          body: 'Nuestras puestas en escena en recintos como Casa 1537 y Baluarte San Francisco Javier reemplazan los toldos artificiales por estructuras autoportantes de vegetación tropical viva, suspendiendo follaje de monsteras, orquídeas blancas y ramas de olivo entre cientos de bombillos ámbar de filamento expuesto.',
          highlight: 'El aroma de las flores frescas interactúa sutilmente con los aromas de los platos servidos.'
        },
        {
          heading: '2. Menú en Sinfonía de 5 Tiempos',
          body: 'Del ceviche de langosta caribeña con reducción de maracuyá y crocante de plátano verde, al solomillo madurado en costra de café de la Sierra Nevada con puré de yuca trufada. Todo orquestado con tiempos cronometrados al segundo.',
          image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80',
          imageCaption: 'Presentación de alta cocina con ingredientes locales de alta gama.'
        }
      ],
      conclusion: 'La gastronomía nupcial Infinity es concebida como arte efímero que permanece en la memoria de los comensales para siempre.',
      trendTakeaway: [
        'Mesas infinitas sin divisiones visuales duras.',
        'Coctelería de autor personalizada servida al ritmo del cambio de plato.',
        'Menús impresos en lino textil con caligrafía manual en tinta dorada.'
      ]
    },
    pinterestPinUrl: 'https://co.pinterest.com/search/pins/?q=banquete%20boda%20claustro%20botanico',
    instagramTag: '@infinityweddingsplanner',
    isFeatured: false
  },
  {
    id: 'after-party-secreta-islas-baru',
    slug: 'after-parties-secretas-en-islas-privadas-de-baru',
    title: 'The Secret Island: After-Parties Privadas en Barú',
    subtitle: 'El segundo capítulo de la boda: traslados náuticos nocturnos y amanecer frente al mar',
    category: 'Destinos',
    categoryTag: 'DESTINATION WEDDINGS &bull; NIGHTLIFE VIP',
    author: {
      name: 'Dirección de Operaciones Infinity',
      role: 'VIP Logistics & Experiences',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80'
    },
    publishDate: 'Mayo 2026',
    readTime: '4 min lectura',
    issueNumber: 'VOL. 05 &bull; CARIBBEAN SECRETS',
    heroImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=85',
    secondaryImage: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80',
    excerpt: 'Cuando la orquesta en el centro histórico culmina a las 02:00 h, los invitados VIP abordan lanchas rápidas de lujo hacia una villa privada en Islas del Rosario para recibir el amanecer entre fogatas y DJs internacionales.',
    pullQuote: '«La boda de destino moderna ya no dura 6 horas; es una narrativa cinematográfica de 3 días con clímax en altamar.»',
    content: {
      intro: 'El formato tradicional de fin de fiesta ha sido transformado por las parejas cosmopolitas. El "Recovery Day" y el after-party en isla privada se han convertido en el sello distintivo de las bodas organizadas por Infinity.',
      sections: [
        {
          heading: '1. Logística Náutica de Precisión',
          body: 'Embarcaciones de 38 a 45 pies con tripulación certificada, seguridad privada, bar a bordo y sistema de audio satelital que trasladan a los novios e invitados clave bajo el cielo estrellado de la bahía de Cartagena.',
          highlight: 'Cero fricción logística con desembarque directo en muelles privados con alfombra de madera iluminada por antorchas.'
        },
        {
          heading: '2. Escenografía Boho-Chic con Fuego y Lounge',
          body: 'Camas balinesas sobre la arena, mixología hidratante con agua de coco fresca y frutas de temporada, DJ set de afro-house y fogatas junto a la orilla hasta el amanecer.',
          image: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1000&q=80',
          imageCaption: 'Amanecer caribeño en villa privada exclusiva para la corte nupcial.'
        }
      ],
      conclusion: 'Diseñamos cada fase con protocolos de seguridad, seguros internacionales y coordinación de hospitalidad cinco estrellas.',
      trendTakeaway: [
        'Códigos de vestimenta "Total White Linen" para la segunda jornada.',
        'Brunch gourmet con estaciones de ceviches frescos y mimosas de autor.',
        'Kit de bienvenida náutico personalizado para cada huésped.'
      ]
    },
    pinterestPinUrl: 'https://co.pinterest.com/search/pins/?q=after%20party%20boda%20playa%20lujo',
    instagramTag: '@infinityweddingsplanner',
    isFeatured: false
  },
  {
    id: 'arquitectura-de-la-luz-chandeliers',
    slug: 'arquitectura-de-la-luz-chandeliers-suspendidos-y-velas',
    title: 'Arquitectura de la Luz: Chandeliers & Velas',
    subtitle: 'Cómo iluminar piedra centenaria sin alterar el misticismo colonial',
    category: 'Escenografía',
    categoryTag: 'LUMINOTECNIA &bull; ARQUITECTURA',
    author: {
      name: 'Consejo de Diseño Infinity',
      role: 'Lighting Design & Engineering',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
    },
    publishDate: 'Abril 2026',
    readTime: '3 min lectura',
    issueNumber: 'VOL. 04 &bull; LIGHT & SHADOW',
    heroImage: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1600&q=85',
    excerpt: 'El secreto de la magia en los claustros de Cartagena reside en el ratio de luz cálida: 2400 Kelvin como estándar estricto, 1200+ cirios de cera natural en fanales de cristal y chandeliers de bronce suspendidos.',
    pullQuote: '«La luz no debe invadir el espacio histórico; debe esculpir las sombras para que los rostros luzcan sublimes y la atmósfera sea eterna.»',
    content: {
      intro: 'La fotografía editorial de bodas depende en un 80% de la temperatura y dirección lumínica. En Infinity prohibimos las luces frías o los reflectores agresivos en favor de una ingeniería de candelas y micro-spots dirigidos.',
      sections: [
        {
          heading: '1. El Estándar 2400K',
          body: 'Cada luminaria instalada en nuestros montajes es calibrada para emitir una luz ámbar que replica exactamente el brillo de la llama de una vela, embelleciendo los tonos de piel y la textura de la piedra coralina.',
          highlight: 'Resultado: Fotografías sin grano digital excesivo con la textura de una portada de revista de moda.'
        }
      ],
      conclusion: 'Transformamos recintos patrimoniales en templos de luz y romance sin comprometer la integridad estructural de los monumentos.',
      trendTakeaway: [
        'Fanales de vidrio soplado en 3 alturas escalonadas.',
        'Chandeliers de cristal baccarat para contrastar con la rusticidad colonial.',
        'Mapeo lumínico tridimensional para transiciones sutiles durante la noche.'
      ]
    },
    pinterestPinUrl: 'https://co.pinterest.com/search/pins/?q=iluminacion%20bodas%20velas%20chandeliers',
    instagramTag: '@infinityweddingsplanner',
    isFeatured: false
  }
];
