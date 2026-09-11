import React, { useState } from 'react';
import { 
  MapPin, 
  Users, 
  Sparkles, 
  Search, 
  ArrowRight, 
  Building, 
  Palmtree, 
  ShieldCheck, 
  CheckCircle2, 
  ExternalLink 
} from 'lucide-react';
import { locationsData } from '../data/websiteData';
import { SocialShareBlock } from '../components/SocialShareBlock';

interface LocacionesPageProps {
  onNavigate: (path: string) => void;
  onOpenPlanModal: (budget?: string, source?: string) => void;
}

export const LocacionesPage: React.FC<LocacionesPageProps> = ({
  onNavigate,
  onOpenPlanModal
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState<string>('all');

  const tags = [
    { id: 'all', label: 'Todas las Locaciones' },
    { id: 'Claustro', label: 'Claustros & Conventos' },
    { id: 'Playa', label: 'Playa & Resorts' },
    { id: 'Patrimonio', label: 'Casonas Patrimoniales' },
    { id: 'Teatro', label: 'Teatros Históricos' },
    { id: 'Islas', label: 'Islas Privadas' },
    { id: 'Baluartes', label: 'Baluartes & Murallas' }
  ];

  const filteredLocations = locationsData.filter(loc => {
    const matchesSearch = loc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          loc.area.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          loc.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (selectedTag === 'all') return matchesSearch;
    return matchesSearch && (loc.tag.includes(selectedTag) || loc.name.includes(selectedTag));
  });

  return (
    <div className="bg-[#FCFAF7] text-[#181818]">
      
      {/* HERO BANNER */}
      <section className="bg-[#181818] text-[#FCFAF7] py-20 relative overflow-hidden border-b border-[#C9B896]/30">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1544077960-604201fe74bc?auto=format&fit=crop&w=1600&q=80" 
            alt="Locaciones exclusivas en Cartagena" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-[#181818]/80 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C9B896]/20 border border-[#C9B896]/40 text-[#C9B896] text-xs font-bold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Curaduría de Claustros & Patrimonio &bull; Exclusive Locations</span>
          </div>

          <div className="font-script text-4xl sm:text-6xl text-[#C9B896]">
            Espacios con Alma Colonial
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-[#FCFAF7] mt-1">
            Locaciones Emblemáticas en Cartagena
          </h1>

          <p className="mt-4 text-xs sm:text-base text-stone-300 max-w-2xl mx-auto font-light leading-relaxed">
            Desde conventos del siglo XVII hasta islas privadas y baluartes frente al mar. Gestionamos los permisos, la logística y la ambientación completa de cada recinto.
          </p>
        </div>
      </section>

      {/* FILTER & SEARCH BAR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20">
        <div className="bg-[#F4EDE4] p-4 rounded-3xl border border-[#EFE6DA] shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Tags */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            {tags.map(t => (
              <button
                key={t.id}
                type="button"
                onClick={() => setSelectedTag(t.id)}
                className={`px-3.5 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  selectedTag === t.id 
                    ? 'bg-[#181818] text-[#C9B896] shadow-sm' 
                    : 'bg-white/70 text-[#8B7E74] hover:text-[#181818] hover:bg-white'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar por nombre o zona..."
              className="w-full pl-9 pr-4 py-2 rounded-full bg-white border border-[#EFE6DA] text-xs text-[#181818] placeholder-stone-400 focus:outline-hidden focus:ring-2 focus:ring-[#C9B896]"
            />
          </div>

        </div>
      </section>

      {/* LOCATIONS GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredLocations.map((loc) => (
            <div 
              key={loc.id}
              className="bg-[#FCFAF7] rounded-3xl border border-[#EFE6DA] overflow-hidden flex flex-col justify-between hover:shadow-xl transition-all duration-300 group"
            >
              <div>
                {/* Image */}
                <div className="relative h-60 overflow-hidden">
                  <img 
                    src={loc.mainImage} 
                    alt={loc.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#181818]/85 text-[#C9B896] text-[10px] font-bold uppercase tracking-wider">
                    {loc.tag}
                  </div>
                  <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-white/90 text-[#181818] text-[11px] font-semibold flex items-center gap-1">
                    <Users className="w-3 h-3 text-[#C9B896]" />
                    <span>{loc.capacity}</span>
                  </div>
                </div>

                {/* Info */}
                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-1.5 text-xs text-[#8B7E74]">
                    <MapPin className="w-3.5 h-3.5 text-[#C9B896]" />
                    <span>{loc.area}</span>
                  </div>

                  <h3 className="font-serif text-xl font-bold text-[#181818] group-hover:text-[#8B7E74] transition-colors">
                    {loc.name}
                  </h3>

                  <p className="text-xs text-stone-600 font-light line-clamp-3 leading-relaxed">
                    {loc.description}
                  </p>

                  <div className="pt-3 border-t border-[#EFE6DA] space-y-1.5">
                    <div className="text-[10.5px] uppercase tracking-wider font-bold text-[#8B7E74]">
                      Espacios Destacados:
                    </div>
                    {loc.spaces.slice(0, 2).map((sp, sIdx) => (
                      <div key={sIdx} className="flex items-start gap-1.5 text-[11.5px] text-stone-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#C9B896] shrink-0 mt-0.5" />
                        <span className="truncate">{sp}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-6 pt-0 space-y-2">
                <button
                  type="button"
                  onClick={() => {
                    onNavigate(`/locaciones/${loc.slug}`);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="w-full py-3 rounded-full bg-[#181818] hover:bg-[#2C241D] text-[#FCFAF7] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-sm"
                >
                  <span>Ver Ficha & Mapa Google Maps</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#C9B896]" />
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Social Share Block */}
        <SocialShareBlock 
          title="Curaduría de Locaciones & Claustros Coloniales en Cartagena &bull; Infinity"
          category="Locaciones & Destinos"
          pinterestQuery="claustro santa teresa santa clara teatro heredia cartagena boda"
        />

      </section>

      {/* BOTTOM BANNER */}
      <section className="py-16 bg-[#F4EDE4] border-t border-[#EFE6DA] text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <div className="font-script text-3xl sm:text-5xl text-[#C9B896]">
            ¿Tienes otra locación en mente?
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#181818]">
            Gestionamos permisos en cualquier recinto de Cartagena
          </h2>
          <p className="text-xs text-stone-700 font-light">
            Casas privadas en Getsemaní, yates de gran calado, islas desiertas o playas vírgenes.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => onOpenPlanModal('Desde 60 Millones COP en adelante', 'Locaciones Especiales')}
              className="px-8 py-3.5 rounded-full bg-[#181818] hover:bg-[#2C241D] text-[#FCFAF7] text-xs font-bold uppercase tracking-wider shadow-lg cursor-pointer"
            >
              Consultar Disponibilidad de Locación
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
