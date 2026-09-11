import React, { useState, useMemo } from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  Calendar, 
  Clock, 
  Bookmark, 
  Share2, 
  X, 
  Check, 
  MessageCircle, 
  TrendingUp, 
  Flame, 
  ChevronRight,
  Search,
  ExternalLink,
  Layers
} from 'lucide-react';
import { journalArticlesData, JournalArticle } from '../data/journalData';
import { SocialShareBlock } from '../components/SocialShareBlock';

interface JournalPageProps {
  onNavigate: (path: string) => void;
  onOpenPlanModal: (budget?: string, source?: string) => void;
}

export const JournalPage: React.FC<JournalPageProps> = ({
  onNavigate,
  onOpenPlanModal
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [readingArticle, setReadingArticle] = useState<JournalArticle | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  const categories = [
    { id: 'all', label: 'Todos los Reportes' },
    { id: 'Tendencias 2026', label: 'Tendencias 2026' },
    { id: 'Moda Nupcial', label: 'Moda & Alta Costura' },
    { id: 'Gastronomía', label: 'Gastronomía & Banquete' },
    { id: 'Destinos', label: 'Destinos & Islas' },
    { id: 'Escenografía', label: 'Escenografía & Luz' }
  ];

  const filteredArticles = useMemo(() => {
    return journalArticlesData.filter(art => {
      const matchesCat = selectedCategory === 'all' || art.category === selectedCategory;
      const matchesSearch = searchQuery.trim() === '' || 
        art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        art.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        art.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const featuredArticle = journalArticlesData.find(a => a.isFeatured) || journalArticlesData[0];

  const handleCopy = (slug: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(`${window.location.origin}/journal#${slug}`);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  return (
    <div className="bg-[#FCFAF7] text-[#181818] min-h-screen">
      
      {/* 1. HERO HEADER EDITORIAL INFINITY WEDDINGS */}
      <section className="relative py-20 lg:py-28 bg-[#181818] text-[#FCFAF7] overflow-hidden border-b border-[#C9B896]/30">
        
        {/* Background Texture with warm ambient overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2000&q=85" 
            alt="Editorial Infinity Weddings Journal" 
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-[#181818]/80 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          {/* Sello de Autoridad de Tendencia */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-[#C9B896]/50 text-[#C9B896] text-[11px] font-bold uppercase tracking-[0.25em] mb-6 shadow-xl">
            <Sparkles className="w-3.5 h-3.5" />
            <span>EDITORIAL DE AUTOR &bull; CARIBBEAN TREND REPORT 2026</span>
          </div>

          <h1 className="font-serif text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.05] text-[#FCFAF7]">
            The Wedding <br className="hidden sm:inline" />
            <span className="font-script text-6xl sm:text-8xl lg:text-9xl text-[#C9B896] font-normal lowercase block sm:inline mt-2 sm:mt-0">
              Journal
            </span>
          </h1>

          <p className="mt-6 text-base sm:text-xl text-stone-300 max-w-3xl mx-auto font-light leading-relaxed">
            Infinity investiga y proyecta las tendencias del diseño nupcial en el Caribe Colombiano. Reportes de alta costura, pronósticos cromáticos, recintos históricos y arte botánico para bodas contemporáneas.
          </p>

          {/* Social Proof Badge */}
          <div className="mt-8 inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/5 border border-white/10 text-xs text-stone-300">
            <span>Síguenos para novedades diarias en</span>
            <a 
              href="https://www.instagram.com/infinityweddingsplanner/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-[#C9B896] font-bold hover:underline"
            >
              @infinityweddingsplanner
            </a>
          </div>

        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* 2. COVER STORY / FEATURED ARTICLE (Gran Formato Editorial) */}
        {featuredArticle && selectedCategory === 'all' && searchQuery.trim() === '' && (
          <div className="mb-16">
            <div className="flex items-center justify-between mb-4 border-b border-[#EFE6DA] pb-2">
              <span className="text-[11px] uppercase tracking-[0.25em] text-[#8B7E74] font-bold">
                PORTADA PRINCIPAL &bull; {featuredArticle.issueNumber}
              </span>
              <span className="text-[11px] text-[#C9B896] font-mono font-medium">
                EDICIÓN DESTACADA
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-[#F4EDE4] p-6 sm:p-10 rounded-3xl border border-[#EFE6DA]">
              
              {/* Image side with editorial frame */}
              <div className="lg:col-span-7 relative group overflow-hidden rounded-2xl">
                <img 
                  src={featuredArticle.heroImage} 
                  alt={featuredArticle.title}
                  className="w-full h-[360px] sm:h-[480px] object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-[#181818]/80 backdrop-blur-md text-[#C9B896] text-[10.5px] font-bold uppercase tracking-wider border border-[#C9B896]/40">
                  {featuredArticle.category}
                </div>
              </div>

              {/* Text side */}
              <div className="lg:col-span-5 space-y-5">
                <div className="flex items-center gap-3 text-xs text-[#8B7E74]">
                  <span className="font-mono">{featuredArticle.publishDate}</span>
                  <span>&bull;</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{featuredArticle.readTime}</span>
                  </span>
                </div>

                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#181818] leading-[1.15]">
                  {featuredArticle.title}
                </h2>

                <p className="text-base sm:text-lg text-[#8B7E74] font-light leading-relaxed italic font-serif">
                  {featuredArticle.subtitle}
                </p>

                <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                  {featuredArticle.excerpt}
                </p>

                {/* Author credit */}
                <div className="pt-2 flex items-center gap-3 border-t border-[#EFE6DA]">
                  <img 
                    src={featuredArticle.author.avatar} 
                    alt={featuredArticle.author.name} 
                    className="w-10 h-10 rounded-full object-cover border border-[#C9B896]"
                  />
                  <div>
                    <div className="text-xs font-bold text-[#181818]">{featuredArticle.author.name}</div>
                    <div className="text-[11px] text-[#8B7E74]">{featuredArticle.author.role}</div>
                  </div>
                </div>

                {/* Action button */}
                <div className="pt-3 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setReadingArticle(featuredArticle)}
                    className="px-6 py-3.5 rounded-full bg-[#181818] hover:bg-[#2C241D] text-[#FCFAF7] text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 shadow-md hover:shadow-lg transition-all cursor-pointer"
                  >
                    <span>Leer Reporte Completo</span>
                    <ArrowRight className="w-4 h-4 text-[#C9B896]" />
                  </button>

                  <a
                    href={featuredArticle.pinterestPinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3.5 rounded-full bg-white hover:bg-stone-50 border border-[#EFE6DA] text-[#E60023] transition-all cursor-pointer"
                    title="Ver en Pinterest"
                  >
                    <Bookmark className="w-4 h-4 fill-current" />
                  </a>
                </div>

              </div>

            </div>
          </div>
        )}

        {/* 3. CATEGORY FILTER TABS & SEARCH BAR */}
        <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#EFE6DA] pb-6">
          
          {/* Categories Pill Nav */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map(cat => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#181818] text-[#C9B896] shadow-sm font-bold'
                    : 'bg-[#F4EDE4] text-[#8B7E74] hover:text-[#181818] hover:bg-[#EFE6DA]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#8B7E74] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar tendencia, color, tela..."
              className="w-full pl-10 pr-4 py-2 rounded-full bg-[#F4EDE4] border border-[#EFE6DA] text-xs text-[#181818] placeholder-[#8B7E74] focus:outline-hidden focus:ring-2 focus:ring-[#C9B896]"
            />
          </div>

        </div>

        {/* 4. ASYMMETRICAL EDITORIAL MASONRY GRID */}
        {filteredArticles.length === 0 ? (
          <div className="py-20 text-center space-y-3">
            <p className="text-stone-500 font-serif text-xl">No encontramos reportes con este criterio de búsqueda.</p>
            <button
              type="button"
              onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
              className="text-xs font-bold text-[#C9B896] uppercase tracking-wider hover:underline cursor-pointer"
            >
              Restablecer Filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArticles.map((article, idx) => (
              <article 
                key={article.id}
                className="group flex flex-col bg-[#FCFAF7] rounded-3xl border border-[#EFE6DA] overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                {/* Image Container with high aspect ratio */}
                <div className="relative h-64 sm:h-72 overflow-hidden bg-stone-100">
                  <img 
                    src={article.heroImage} 
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#181818]/85 backdrop-blur-xs text-[#C9B896] text-[10px] font-bold uppercase tracking-wider border border-[#C9B896]/40">
                    {article.category}
                  </div>
                  <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-white/90 text-[#181818] text-[10px] font-mono">
                    {article.issueNumber.split('&bull;')[0]}
                  </div>
                </div>

                {/* Article Info */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-[11px] text-[#8B7E74]">
                      <span>{article.publishDate}</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>{article.readTime}</span>
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl font-bold text-[#181818] leading-snug group-hover:text-[#8B7E74] transition-colors">
                      {article.title}
                    </h3>

                    <p className="text-xs text-[#8B7E74] line-clamp-2 leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>

                  {/* Read Trigger */}
                  <div className="pt-4 border-t border-[#EFE6DA] flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setReadingArticle(article)}
                      className="text-xs font-bold uppercase tracking-wider text-[#181818] group-hover:text-[#C9B896] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <span>Leer Reporte</span>
                      <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </button>

                    <a
                      href={article.pinterestPinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#8B7E74] hover:text-[#E60023] transition-colors p-1"
                      title="Guardar en Pinterest"
                    >
                      <Bookmark className="w-4 h-4" />
                    </a>
                  </div>

                </div>
              </article>
            ))}
          </div>
        )}

        {/* 5. EDITORIAL GAZETTE NOTE */}
        <section className="mt-16 p-8 sm:p-10 rounded-3xl bg-[#181818] text-[#FCFAF7] text-center relative overflow-hidden border border-[#C9B896]/30">
          <div className="relative z-10 max-w-2xl mx-auto space-y-3">
            <span className="text-[10.5px] font-bold uppercase tracking-[0.25em] text-[#C9B896]">
              Infinity Private Gazette
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#FCFAF7]">
              Curaduría Editorial Periódica
            </h3>
            <p className="text-xs sm:text-sm text-stone-300 font-light leading-relaxed">
              Exploramos trimestralmente paletas botánicas, arquitectura colonial y nuevas propuestas estéticas para bodas de destino en Cartagena de Indias.
            </p>
          </div>
        </section>

        {/* 6. SOCIAL SHARE BLOCK */}
        <SocialShareBlock 
          title="The Wedding Journal &bull; Infinity Tendencias 2026"
          category="Editorial Nupcial & Bodas de Lujo en Cartagena"
          pinterestQuery="revista editorial bodas de lujo cartagena colombia"
        />

      </div>

      {/* 7. MODAL DE LECTURA EDITORIAL COMPLETA (READER VIEW) */}
      {readingArticle && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-[#181818]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
          
          <div className="bg-[#FCFAF7] rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-[#C9B896]/50 shadow-2xl relative text-[#181818]">
            
            {/* Sticky Top Header */}
            <div className="sticky top-0 bg-[#FCFAF7]/95 backdrop-blur-md px-6 py-4 border-b border-[#EFE6DA] flex items-center justify-between z-20">
              <div className="flex items-center gap-2 text-xs text-[#8B7E74]">
                <span className="font-bold text-[#C9B896] uppercase">{readingArticle.issueNumber}</span>
                <span>&bull;</span>
                <span>{readingArticle.category}</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopy(readingArticle.slug)}
                  className="px-3 py-1.5 rounded-full bg-[#F4EDE4] hover:bg-[#EFE6DA] text-xs font-semibold text-[#181818] inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5 text-[#C9B896]" />}
                  <span>{copiedLink ? 'Copiado' : 'Compartir'}</span>
                </button>

                <a
                  href={readingArticle.pinterestPinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-full bg-[#E60023] hover:bg-[#B8001C] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Bookmark className="w-3.5 h-3.5 fill-current" />
                  <span>Pinterest</span>
                </a>

                <button
                  type="button"
                  onClick={() => setReadingArticle(null)}
                  className="p-1.5 rounded-full bg-stone-200 hover:bg-stone-300 text-stone-700 cursor-pointer ml-2"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Article Content */}
            <div className="p-6 sm:p-10 space-y-8">
              
              {/* Headings */}
              <div className="space-y-4 text-center max-w-2xl mx-auto">
                <div className="inline-block px-3 py-1 rounded-full bg-[#F4EDE4] text-[#8B7E74] text-[10.5px] font-bold uppercase tracking-widest">
                  {readingArticle.categoryTag}
                </div>

                <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#181818] leading-[1.1]">
                  {readingArticle.title}
                </h2>

                <p className="text-base sm:text-xl text-[#8B7E74] font-serif italic">
                  {readingArticle.subtitle}
                </p>

                {/* Author row */}
                <div className="pt-2 flex items-center justify-center gap-3 text-xs text-[#8B7E74]">
                  <img 
                    src={readingArticle.author.avatar} 
                    alt={readingArticle.author.name} 
                    className="w-8 h-8 rounded-full object-cover border border-[#C9B896]"
                  />
                  <span>Por <strong>{readingArticle.author.name}</strong></span>
                  <span>&bull;</span>
                  <span>{readingArticle.publishDate}</span>
                </div>
              </div>

              {/* Full Hero Image */}
              <div className="rounded-2xl overflow-hidden shadow-lg">
                <img 
                  src={readingArticle.heroImage} 
                  alt={readingArticle.title} 
                  className="w-full h-[350px] sm:h-[450px] object-cover"
                />
              </div>

              {/* Intro */}
              <p className="text-base sm:text-lg text-stone-800 leading-relaxed font-light first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:mr-2 first-letter:float-left first-letter:text-[#C9B896]">
                {readingArticle.content.intro}
              </p>

              {/* Pull Quote */}
              <blockquote className="my-8 p-8 rounded-2xl bg-[#F4EDE4] border-l-4 border-[#C9B896] text-center">
                <p className="font-serif text-xl sm:text-2xl italic text-[#181818] leading-relaxed">
                  {readingArticle.pullQuote}
                </p>
              </blockquote>

              {/* Sections */}
              <div className="space-y-8">
                {readingArticle.content.sections.map((sec, sIdx) => (
                  <div key={sIdx} className="space-y-3">
                    <h3 className="font-serif text-2xl font-bold text-[#181818]">
                      {sec.heading}
                    </h3>
                    <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
                      {sec.body}
                    </p>
                    {sec.highlight && (
                      <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#EFE6DA] text-xs font-semibold text-[#8B7E74]">
                        ✦ {sec.highlight}
                      </div>
                    )}
                    {sec.image && (
                      <div className="pt-2">
                        <img 
                          src={sec.image} 
                          alt={sec.heading}
                          className="w-full h-64 sm:h-80 object-cover rounded-xl shadow-md"
                        />
                        {sec.imageCaption && (
                          <p className="text-[11px] text-[#8B7E74] italic text-center mt-2">
                            {sec.imageCaption}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Trend Takeaway Box */}
              <div className="p-6 sm:p-8 rounded-2xl bg-[#181818] text-[#FCFAF7] space-y-4">
                <div className="flex items-center gap-2 text-[#C9B896] text-xs font-bold uppercase tracking-widest">
                  <TrendingUp className="w-4 h-4" />
                  <span>Directrices para tu Boda &bull; Takeaways de Tendencia</span>
                </div>
                <ul className="space-y-2.5 text-xs sm:text-sm text-stone-300">
                  {readingArticle.content.trendTakeaway.map((item, tIdx) => (
                    <li key={tIdx} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C9B896] mt-2 shrink-0"></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Conclusion & CTA */}
              <div className="pt-4 border-t border-[#EFE6DA] text-center space-y-4">
                <p className="text-xs sm:text-sm text-[#8B7E74] italic">
                  {readingArticle.content.conclusion}
                </p>

                <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setReadingArticle(null);
                      onOpenPlanModal('Desde 60 Millones COP en adelante', `Journal: ${readingArticle.title}`);
                    }}
                    className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#C9B896] hover:bg-[#A89269] text-[#181818] text-xs font-bold uppercase tracking-wider shadow-lg transition-all cursor-pointer"
                  >
                    <span>Planear mi Boda con esta Tendencia</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setReadingArticle(null)}
                    className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-[#F4EDE4] hover:bg-[#EFE6DA] text-xs font-semibold text-[#181818] cursor-pointer"
                  >
                    Cerrar Reporte
                  </button>
                </div>
              </div>

            </div>

          </div>

        </div>
      )}

    </div>
  );
};
