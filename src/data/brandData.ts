export interface BrandColorToken {
  name: string;
  codeName: string;
  hex: string;
  role: string;
  usage: string;
  textColor: string;
  border?: boolean;
}

export interface TypographyToken {
  role: string;
  fontFamily: string;
  weights: string;
  sample: string;
  usage: string;
}

export const brandManifesto = {
  title: 'Manifiesto de Marca Infinity',
  tagline: 'No seguimos tendencias. Las dictaminamos en el Caribe Colombiano.',
  statement: 'Infinity Wedding Planner & Luxury Events no es una productora convencional de eventos. Infinity es la voz rectora de la moda nupcial y el diseño de bodas de destino en Colombia y la Costa Caribe. Concebimos cada celebración como una obra editorial de alta costura: atemporal, audaz, poética y ejecutada con la más alta rigurosidad arquitectónica.',
  pillars: [
    {
      title: 'Lujo Editorial & Alta Costura',
      desc: 'Rechazamos los clichés de eventos estándar. Apostamos por la pureza de líneas, el aire tipográfico generoso y la fotografía de moda de gran formato.'
    },
    {
      title: 'Autoridad & Tendencia',
      desc: 'Investigamos y anticipamos las tendencias globales de diseño, adaptándolas con orgullo a la herencia colonial y tropical de Cartagena de Indias.'
    },
    {
      title: 'Arquitectura Efímera',
      desc: 'Cada espacio es intervenido con criterio escenográfico, respetando la piedra coralina centenaria y creando atmósferas inmersivas inolvidables.'
    },
    {
      title: 'Tecnología & Precisión',
      desc: 'Combinamos la dirección artística más sensible con herramientas propietarias de planificación milimétrica en tiempo real.'
    }
  ]
};

export const remasteredPalette: BrandColorToken[] = [
  {
    name: 'Off-White Puro',
    codeName: '--color-infinity-cream-pure',
    hex: '#FCFAF7',
    role: 'Fondo Principal & Papel Editorial',
    usage: 'Lienzo base de toda la web, tarjetas de revista y fondos con máxima respiración visual.',
    textColor: '#181818',
    border: true
  },
  {
    name: 'Lino Editorial Claro',
    codeName: '--color-infinity-sand-light',
    hex: '#F4EDE4',
    role: 'Superficies Secundarias & Acentos Papel',
    usage: 'Reemplaza al pesado #E2CAB0. Aporta calidez táctil mate, fondos de citas y contenedores flotantes.',
    textColor: '#181818',
    border: true
  },
  {
    name: 'Arena Champagne Mate',
    codeName: '--color-infinity-sand',
    hex: '#EFE6DA',
    role: 'Bordes Suaves & Divisores Finos',
    usage: 'Líneas divisorias ultrafinas (1px), bordes de inputs y marcos de imágenes editoriales.',
    textColor: '#181818',
    border: true
  },
  {
    name: 'Mocha Mousse & Taupe',
    codeName: '--color-infinity-taupe',
    hex: '#8B7E74',
    role: 'Texto Secundario & Etiquetas Suaves',
    usage: 'Reemplaza el café oscuro y negro duro en subtítulos, metadatos, tags y líneas de tiempo.',
    textColor: '#FCFAF7'
  },
  {
    name: 'Oro Fino Satinado',
    codeName: '--color-infinity-gold',
    hex: '#C9B896',
    role: 'Acento de Lujo & Sello de Marca',
    usage: 'Insignias de colecciones, monograma infinito, botones de acción primaria y detalles de alta gama.',
    textColor: '#181818'
  },
  {
    name: 'Negro Editorial',
    codeName: '--color-infinity-dark',
    hex: '#181818',
    role: 'Tipografía Principal & Fondos Nocturnos',
    usage: 'Titulares de alto contraste, encabezados solemnes, topbar nocturna y fondos de gala.',
    textColor: '#FCFAF7'
  }
];

export const typographyTokens: TypographyToken[] = [
  {
    role: 'Titulares Editoriales de Moda',
    fontFamily: 'Cormorant Garamond / Playfair Display',
    weights: '400 Regular & 600 SemiBold (Italic activo)',
    sample: 'Bodas de Destino & Arquitectura de Lujo',
    usage: 'H1, H2, títulos de portada, citas destacadas y nombres de colecciones.'
  },
  {
    role: 'Cursiva Caligráfica Protagonista',
    fontFamily: 'Alex Brush / Great Vibes',
    weights: '400 Normal',
    sample: 'el encanto eterno de cartagena de indias',
    usage: 'Palabras de impacto visual en títulos, firmas de autor y dedicatorias de amor.'
  },
  {
    role: 'Cuerpo de Texto & UI',
    fontFamily: 'Manrope / Plus Jakarta Sans',
    weights: '300 Light, 400 Regular, 600 SemiBold',
    sample: 'Curaduría de recintos patrimoniales, alta gastronomía de autor y escenografía viva.',
    usage: 'Párrafos de lectura, botones, navegación, tablas y fichas técnicas.'
  },
  {
    role: 'Metadatos & Cifras de Precisión',
    fontFamily: 'JetBrains Mono / Inter Mono',
    weights: '500 Medium',
    sample: 'RNT 84920 &bull; 10.4286° N, 75.5471° W &bull; $60.000.000 COP',
    usage: 'Precios, coordenadas de mapas, códigos de contrato y contadores de tiempo.'
  }
];

export const brandRules = [
  {
    category: 'Composición',
    doRule: 'Generar al menos 40% de espacio en blanco (whitespace) en cada sección.',
    dontRule: 'No agrupar bloques densos de texto ni saturar con iconos decorativos innecesarios.'
  },
  {
    category: 'Fotografía',
    doRule: 'Fotografía cinematográfica con luz natural dorada (hora mágica 17:00 a 18:30 h), grano sutil y desenfoques artísticos.',
    dontRule: 'Prohibido usar fotos de stock genéricas con saturación plástica o flashes directos sin difusor.'
  },
  {
    category: 'Cromática',
    doRule: 'Fondos suaves en #FCFAF7 y #F4EDE4 con tipografía en #181818 y toques discretos en Oro #C9B896.',
    dontRule: 'Nunca utilizar degradados arcoíris, morados saturados o fondos café oscuro pesado.'
  },
  {
    category: 'Voz & Tono',
    doRule: 'Voz asertiva, poética, sofisticada y con autoridad de alta costura ("Pronóstico", "Curaduría", "Manifiesto").',
    dontRule: 'Evitar lenguaje transaccional barato ("¡Aprovecha!", "Super combo", "Paquete económico").'
  }
];
