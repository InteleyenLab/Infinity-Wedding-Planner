import React, { useState } from 'react';
import { 
  Sparkles, 
  Copy, 
  Check, 
  Layers, 
  Palette, 
  Type, 
  ShieldCheck, 
  Download, 
  ArrowRight,
  BookOpen,
  CheckCircle2,
  XCircle
} from 'lucide-react';
import { 
  brandManifesto, 
  remasteredPalette, 
  typographyTokens, 
  brandRules 
} from '../data/brandData';
import { InfinityLogo } from '../components/InfinityLogo';

interface BrandBookPageProps {
  onNavigate: (path: string) => void;
  onOpenPlanModal?: () => void;
}

export const BrandBookPage: React.FC<BrandBookPageProps> = ({
  onNavigate,
  onOpenPlanModal
}) => {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const handleCopyHex = (hex: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      setTimeout(() => setCopiedHex(null), 2000);
    }
  };

  return (
    <div className="bg-[#FCFAF7] text-[#181818] min-h-screen">
      
      {/* 1. HERO HEADER */}
      <section className="relative py-20 bg-[#181818] text-[#FCFAF7] border-b border-[#C9B896]/30 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-[#C9B896]/50 text-[#C9B896] text-[11px] font-bold uppercase tracking-[0.25em]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>DISEÑO DE MARCA &bull; HIGH EDITORIAL SPECIFICATION</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#FCFAF7]">
            Infinity Brand Book
          </h1>

          <p className="font-serif text-xl sm:text-2xl text-[#C9B896] italic font-light max-w-3xl mx-auto">
            «No seguimos tendencias: las dictaminamos en el Caribe Colombiano.»
          </p>

          <p className="text-xs sm:text-sm text-stone-300 max-w-2xl mx-auto font-light leading-relaxed">
            Manual de identidad visual, remasterización de paleta cromática, especificaciones tipográficas de alta costura y directrices editoriales.
          </p>

          <div className="pt-2 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-[#FCFAF7] text-xs font-semibold border border-white/20 transition-all cursor-pointer"
            >
              Volver al Inicio
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/journal')}
              className="px-6 py-2.5 rounded-full bg-[#C9B896] hover:bg-[#A89269] text-[#181818] text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
            >
              Ver en Journal
            </button>
          </div>

        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        
        {/* 2. BRAND MANIFESTO */}
        <section className="p-8 sm:p-12 rounded-3xl bg-[#F4EDE4] border border-[#EFE6DA] space-y-8">
          <div className="max-w-3xl space-y-3">
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#8B7E74] font-bold">
              MANIFIESTO DE AUTORIDAD NUPCIAL
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#181818]">
              {brandManifesto.title}
            </h2>
            <p className="text-base sm:text-lg text-stone-800 leading-relaxed font-light">
              {brandManifesto.statement}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-4 border-t border-[#EFE6DA]">
            {brandManifesto.pillars.map((pillar, idx) => (
              <div key={idx} className="space-y-2">
                <div className="font-mono text-xs text-[#C9B896] font-bold">0{idx + 1}</div>
                <h3 className="font-serif text-lg font-bold text-[#181818]">{pillar.title}</h3>
                <p className="text-xs text-[#8B7E74] leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. REMASTERED PALETTE (TAREA 1 DETALLE RIGUROSO) */}
        <section className="space-y-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#EFE6DA] pb-4">
            <div>
              <div className="inline-flex items-center gap-2 text-[#C9B896] text-xs font-bold uppercase tracking-widest mb-1">
                <Palette className="w-4 h-4" />
                <span>Paleta Cromática Remasterizada</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#181818]">
                Editorial Nupcial Color System
              </h2>
            </div>
            <p className="text-xs text-[#8B7E74] max-w-md">
              Aclaramos el antiguo #E2CAB0 por tonos lino mate aireados, sustituimos cafés pesados por Taupe / Mocha Mousse y refinamos el dorado a Oro Fino Champagne satinado.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {remasteredPalette.map((color, idx) => (
              <div 
                key={idx}
                className="bg-[#FCFAF7] rounded-3xl border border-[#EFE6DA] overflow-hidden shadow-xs hover:shadow-md transition-shadow"
              >
                {/* Color Swatch Block */}
                <div 
                  className="h-36 relative flex items-end justify-between p-4"
                  style={{ backgroundColor: color.hex, borderBottom: color.border ? '1px solid #EFE6DA' : 'none' }}
                >
                  <span 
                    className="font-mono text-xs font-bold px-2.5 py-1 rounded-md shadow-xs"
                    style={{ 
                      backgroundColor: color.hex === '#181818' ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.06)',
                      color: color.textColor 
                    }}
                  >
                    {color.hex}
                  </span>

                  <button
                    type="button"
                    onClick={() => handleCopyHex(color.hex)}
                    className="p-2 rounded-full backdrop-blur-md transition-all cursor-pointer"
                    style={{ 
                      backgroundColor: color.hex === '#181818' ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.85)',
                      color: color.textColor
                    }}
                    title="Copiar código HEX"
                  >
                    {copiedHex === color.hex ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                {/* Details */}
                <div className="p-5 space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-lg font-bold text-[#181818]">{color.name}</h3>
                    <span className="text-[10px] font-mono text-[#8B7E74]">{color.codeName}</span>
                  </div>
                  
                  <div className="text-[11px] font-semibold text-[#C9B896] uppercase tracking-wider">
                    {color.role}
                  </div>

                  <p className="text-xs text-stone-600 leading-relaxed pt-1">
                    {color.usage}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </section>

        {/* 4. TYPOGRAPHY SYSTEM SPECIFICATION */}
        <section className="space-y-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#EFE6DA] pb-4">
            <div>
              <div className="inline-flex items-center gap-2 text-[#C9B896] text-xs font-bold uppercase tracking-widest mb-1">
                <Type className="w-4 h-4" />
                <span>Jerarquía Tipográfica</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#181818]">
                Haute Couture Typography
              </h2>
            </div>
            <p className="text-xs text-[#8B7E74] max-w-md">
              Combinación armónica de serifas clásicas de revista con cursivas caligráficas emotivas y sans-serif modernas de gran legibilidad.
            </p>
          </div>

          <div className="space-y-6">
            {typographyTokens.map((typo, idx) => (
              <div 
                key={idx}
                className="p-6 sm:p-8 rounded-3xl bg-[#F4EDE4] border border-[#EFE6DA] grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
              >
                <div className="lg:col-span-4 space-y-1.5">
                  <div className="text-xs font-bold uppercase tracking-widest text-[#C9B896]">{typo.role}</div>
                  <h3 className="font-serif text-xl font-bold text-[#181818]">{typo.fontFamily}</h3>
                  <div className="text-[11px] text-[#8B7E74] font-mono">{typo.weights}</div>
                  <p className="text-xs text-stone-600 pt-1">{typo.usage}</p>
                </div>

                <div className="lg:col-span-8 p-6 rounded-2xl bg-white/70 border border-[#EFE6DA] overflow-x-auto">
                  {idx === 0 && (
                    <div className="font-serif text-3xl sm:text-4xl font-bold text-[#181818] tracking-tight leading-tight">
                      {typo.sample}
                    </div>
                  )}
                  {idx === 1 && (
                    <div className="font-script text-4xl sm:text-5xl text-[#C9B896] leading-snug">
                      {typo.sample}
                    </div>
                  )}
                  {idx === 2 && (
                    <div className="text-base sm:text-lg text-stone-800 font-light leading-relaxed">
                      {typo.sample}
                    </div>
                  )}
                  {idx === 3 && (
                    <div className="font-mono text-sm sm:text-base text-stone-700">
                      {typo.sample}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

        </section>

        {/* 5. EDITORIAL DOS & DON'TS */}
        <section className="space-y-8">
          
          <div className="border-b border-[#EFE6DA] pb-4">
            <div className="inline-flex items-center gap-2 text-[#C9B896] text-xs font-bold uppercase tracking-widest mb-1">
              <ShieldCheck className="w-4 h-4" />
              <span>Directrices Editoriales</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#181818]">
              Reglas de Composición & Arte
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {brandRules.map((rule, idx) => (
              <div key={idx} className="p-6 rounded-3xl bg-[#FCFAF7] border border-[#EFE6DA] space-y-4">
                <h3 className="font-serif text-lg font-bold text-[#181818] border-b border-[#EFE6DA] pb-2">
                  {rule.category}
                </h3>

                <div className="space-y-3">
                  <div className="flex items-start gap-3 text-xs text-stone-800 bg-emerald-50/70 p-3.5 rounded-2xl border border-emerald-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-emerald-900 block mb-0.5">Qué hacer:</strong>
                      <span>{rule.doRule}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 text-xs text-stone-800 bg-rose-50/70 p-3.5 rounded-2xl border border-rose-200">
                    <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-rose-900 block mb-0.5">Prohibido:</strong>
                      <span>{rule.dontRule}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </section>

      </div>
    </div>
  );
};
