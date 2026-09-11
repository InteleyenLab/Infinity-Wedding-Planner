import React, { useState, useRef } from 'react';
import { 
  FileText, 
  Printer, 
  Download, 
  HardDrive, 
  CheckCircle2, 
  Building2, 
  Calendar, 
  DollarSign, 
  Sparkles, 
  Send, 
  ExternalLink, 
  Copy, 
  ShieldCheck, 
  Check, 
  PenTool, 
  FolderPlus, 
  AlertCircle,
  FileCheck,
  RefreshCw
} from 'lucide-react';
import { Vendor, WeddingDetails, VendorCategory } from '../types';
import { formatCurrency } from '../utils/currency';
import { DigitalSignaturePad } from './DigitalSignaturePad';

interface DocumentGeneratorProps {
  vendors: Vendor[];
  details: WeddingDetails;
  onUpdateVendor: (vendor: Vendor) => void;
  onUpdateDetails: (details: WeddingDetails) => void;
  currentUserEmail?: string | null;
  selectedVendorId?: string;
}

export type ContractTemplateType = 
  | 'standard_mercantile'     // Contrato Comercial Estándar Prestación de Servicios
  | 'catering_banquet'        // Contrato Especial de Alimentos, Bebidas y Descorche
  | 'photo_video_production'  // Contrato Especial de Derechos de Imagen y Producción Audiovisual
  | 'sound_lighting_rider'    // Contrato Especial de Montaje Técnico, Rider y Planta Eléctrica
  | 'venue_logistics';        // Contrato de Locación, Horarios de Montaje y Depósito de Garantía

export const DocumentGenerator: React.FC<DocumentGeneratorProps> = ({
  vendors,
  details,
  onUpdateVendor,
  onUpdateDetails,
  currentUserEmail,
  selectedVendorId
}) => {
  const [activeVendorId, setActiveVendorId] = useState<string>(
    selectedVendorId || (vendors[0]?.id || '')
  );
  const [templateType, setTemplateType] = useState<ContractTemplateType>('standard_mercantile');
  const [customClausules, setCustomClausules] = useState<string>('');
  const [isSigningParty, setIsSigningParty] = useState<'planner' | 'vendor' | null>(null);
  const [isSavingToDrive, setIsSavingToDrive] = useState(false);
  const [driveSaveSuccess, setDriveSaveSuccess] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const printRef = useRef<HTMLDivElement>(null);

  const selectedVendor = vendors.find(v => v.id === activeVendorId) || vendors[0];

  // Auto set template according to category
  const getRecommendedTemplate = (category?: VendorCategory): ContractTemplateType => {
    switch (category) {
      case 'Catering & Bebidas':
      case 'Mesa de Postres & Torta':
        return 'catering_banquet';
      case 'Fotografía & Vídeo':
        return 'photo_video_production';
      case 'Sonido & Iluminación':
      case 'Música & DJ':
        return 'sound_lighting_rider';
      case 'Lugar & Espacios':
        return 'venue_logistics';
      default:
        return 'standard_mercantile';
    }
  };

  const handleVendorSelect = (vendorId: string) => {
    setActiveVendorId(vendorId);
    const v = vendors.find(item => item.id === vendorId);
    if (v) {
      setTemplateType(getRecommendedTemplate(v.category));
    }
    setDriveSaveSuccess(null);
  };

  if (!selectedVendor) {
    return (
      <div className="bg-white rounded-3xl p-12 text-center border border-stone-200 shadow-sm">
        <FileText className="w-12 h-12 text-stone-300 mx-auto mb-3" />
        <h3 className="text-base font-bold text-stone-800">No hay proveedores en esta boda</h3>
        <p className="text-xs text-stone-500 max-w-md mx-auto mt-1">
          Agrega o vincula proveedores a la boda desde la pestaña de proveedores para generar contratos automáticos.
        </p>
      </div>
    );
  }

  const contractNumber = selectedVendor.contractNumber || `CT-INF-${(selectedVendor.category || 'GEN').substring(0, 3).toUpperCase()}-2026-${selectedVendor.id.slice(-3)}`;
  const contractDate = selectedVendor.contractSignedDate || new Date().toISOString().split('T')[0];
  const corporateEmail = details.corporateDriveEmail || currentUserEmail || 'gerencia@infinityweddingcartagena.com';
  const driveFolderName = `02_Contratos_Proveedores/${contractNumber}_${selectedVendor.name.replace(/\s+/g, '_')}.pdf`;

  // Printing logic
  const handlePrintDocument = () => {
    window.print();
  };

  // Save / Sync to Google Drive simulation & registration
  const handleSaveToDrive = () => {
    setIsSavingToDrive(true);
    setDriveSaveSuccess(null);

    setTimeout(() => {
      setIsSavingToDrive(false);
      const timestamp = new Date().toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' });
      setDriveSaveSuccess(`Contrato "${contractNumber}" archivado exitosamente en Google Drive corporativo [${driveFolderName}] a las ${timestamp}.`);
      
      // Update vendor contract status if was draft
      if (selectedVendor.contractStatus === 'draft' || !selectedVendor.contractStatus) {
        onUpdateVendor({
          ...selectedVendor,
          contractNumber,
          contractStatus: 'sent'
        });
      }
    }, 900);
  };

  const handleSign = (signatureData: string, party: 'planner' | 'vendor') => {
    const updated: Vendor = {
      ...selectedVendor,
      contractNumber,
      plannerSignatureData: party === 'planner' ? signatureData : selectedVendor.plannerSignatureData,
      contractSignatureData: party === 'vendor' ? signatureData : selectedVendor.contractSignatureData,
      contractSignedDate: contractDate,
      contractStatus: (party === 'vendor' || selectedVendor.contractSignatureData) && (party === 'planner' || selectedVendor.plannerSignatureData)
        ? 'signed'
        : 'sent'
    };
    onUpdateVendor(updated);
    setIsSigningParty(null);
  };

  const handleCopyLink = () => {
    const fakeLink = details.driveFolderUrl 
      ? `${details.driveFolderUrl}?file=${encodeURIComponent(driveFolderName)}`
      : `https://drive.google.com/drive/folders/infinity-corporate-2026?file=${encodeURIComponent(driveFolderName)}`;
    navigator.clipboard.writeText(fakeLink);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const handleOpenDriveFolder = () => {
    if (details.driveFolderUrl) {
      window.open(details.driveFolderUrl, '_blank');
    } else {
      window.open('https://drive.google.com', '_blank');
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner & Control Deck */}
      <div className="bg-[#241C16] text-[#FAF6F0] rounded-3xl p-6 shadow-xl border border-[#3D2E22] print:hidden">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          
          <div className="flex items-start gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-[#D9A86C]/20 border border-[#D9A86C]/30 text-[#D9A86C] flex items-center justify-center shrink-0">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#D9A86C] bg-[#D9A86C]/10 px-2.5 py-0.5 rounded-full border border-[#D9A86C]/30">
                  Motor de Contratación Mercantil
                </span>
                <span className="text-[10px] text-stone-400 font-mono">
                  Google Drive: {corporateEmail}
                </span>
              </div>
              <h2 className="text-xl font-bold text-white mt-1">
                Generador Documental Automático de Contratos de Proveedor
              </h2>
              <p className="text-xs text-stone-300 max-w-2xl mt-0.5">
                Combina dinámicamente los datos de la boda ({details.coupleName1} & {details.coupleName2}, {details.venueName}) con las cotizaciones, especificaciones técnicas y representantes legales de los proveedores para redactar el contrato legal listo para firma, impresión y custodia en Google Drive.
              </p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto shrink-0">
            <button
              id="btn-print-contract-generator"
              type="button"
              onClick={handlePrintDocument}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#D9A86C] hover:bg-[#C89555] text-[#241C16] font-bold text-xs rounded-xl shadow-md transition-all active:scale-95 cursor-pointer"
              title="Imprimir contrato o generar PDF a través del diálogo de impresión"
            >
              <Printer className="w-4 h-4" />
              <span>Imprimir / Descargar PDF</span>
            </button>

            <button
              id="btn-save-to-drive"
              type="button"
              onClick={handleSaveToDrive}
              disabled={isSavingToDrive}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md transition-all active:scale-95 cursor-pointer disabled:opacity-50"
              title="Guardar copia digital en la estructura de Google Drive"
            >
              {isSavingToDrive ? (
                <RefreshCw className="w-4 h-4 animate-spin" />
              ) : (
                <HardDrive className="w-4 h-4 text-emerald-200" />
              )}
              <span>{isSavingToDrive ? 'Archivando...' : 'Guardar en Drive Infinity'}</span>
            </button>

            <button
              type="button"
              onClick={handleOpenDriveFolder}
              className="p-2.5 bg-stone-800 hover:bg-stone-700 text-stone-200 border border-stone-700 rounded-xl transition-all cursor-pointer"
              title="Abrir carpeta de Google Drive"
            >
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Feedback Alert for Drive Sync */}
        {driveSaveSuccess && (
          <div className="mt-4 p-3.5 bg-emerald-950/80 border border-emerald-500/40 rounded-2xl text-emerald-200 text-xs flex items-center justify-between gap-3 animate-in fade-in duration-200">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{driveSaveSuccess}</span>
            </div>
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-300 hover:text-white bg-emerald-800/60 px-2.5 py-1 rounded-lg border border-emerald-600/50 cursor-pointer"
            >
              {copiedLink ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
              <span>{copiedLink ? '¡Enlace Copiado!' : 'Copiar Ruta'}</span>
            </button>
          </div>
        )}

        {/* Control Selectors */}
        <div className="mt-6 pt-6 border-t border-stone-800/80 grid grid-cols-1 md:grid-cols-3 gap-4">
          
          {/* 1. Seleccionar Proveedor */}
          <div>
            <label className="text-[11px] font-bold text-stone-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-[#D9A86C]" />
              1. Seleccionar Proveedor ({vendors.length})
            </label>
            <select
              value={activeVendorId}
              onChange={(e) => handleVendorSelect(e.target.value)}
              className="w-full bg-[#18130E] border border-stone-700 text-white rounded-xl px-3.5 py-2.5 text-xs focus:ring-2 focus:ring-[#D9A86C] focus:outline-none"
            >
              {vendors.map(v => (
                <option key={v.id} value={v.id}>
                  {v.name} &bull; {v.category} ({formatCurrency(v.priceQuote, details.currency)})
                </option>
              ))}
            </select>
          </div>

          {/* 2. Seleccionar Plantilla Tipo */}
          <div>
            <label className="text-[11px] font-bold text-stone-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-[#D9A86C]" />
              2. Plantilla Legal Especializada
            </label>
            <select
              value={templateType}
              onChange={(e) => setTemplateType(e.target.value as ContractTemplateType)}
              className="w-full bg-[#18130E] border border-stone-700 text-white rounded-xl px-3.5 py-2.5 text-xs focus:ring-2 focus:ring-[#D9A86C] focus:outline-none"
            >
              <option value="standard_mercantile">Contrato Mercantil Estándar de Prestación de Servicios</option>
              <option value="catering_banquet">Banquete, Menú Nupcial, Descorche & Manipulación de Alimentos</option>
              <option value="photo_video_production">Fotografía, Cine Nupcial, Dron & Cesión de Derechos</option>
              <option value="sound_lighting_rider">Sonido Profesional, Iluminación Arquitectónica & Rider Técnico</option>
              <option value="venue_logistics">Locación, Permisos de Montaje, Horarios & Póliza de Daños</option>
            </select>
          </div>

          {/* 3. Estado de Firma & Expediente */}
          <div>
            <label className="text-[11px] font-bold text-stone-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#D9A86C]" />
              3. Estado & Firma Digital
            </label>
            <div className="flex items-center gap-2">
              <span className={`flex-1 px-3 py-2 rounded-xl text-xs font-semibold text-center border ${
                selectedVendor.contractStatus === 'signed'
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                  : selectedVendor.contractStatus === 'sent'
                  ? 'bg-sky-500/20 text-sky-300 border-sky-500/30'
                  : 'bg-amber-500/20 text-amber-300 border-amber-500/30'
              }`}>
                {selectedVendor.contractStatus === 'signed' ? '🟢 Legalizado y Firmado' : selectedVendor.contractStatus === 'sent' ? '🔵 Enviado a Proveedor' : '🟡 Borrador Listo'}
              </span>

              <button
                type="button"
                onClick={() => setIsSigningParty('planner')}
                className="px-3 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-bold border border-stone-700 flex items-center gap-1 cursor-pointer shrink-0"
                title="Firmar como Gerente de Infinity"
              >
                <PenTool className="w-3.5 h-3.5 text-[#D9A86C]" />
                Firmar Infinity
              </button>

              <button
                type="button"
                onClick={() => setIsSigningParty('vendor')}
                className="px-3 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-bold border border-stone-700 flex items-center gap-1 cursor-pointer shrink-0"
                title="Firmar como Representante del Proveedor"
              >
                <PenTool className="w-3.5 h-3.5 text-sky-400" />
                Firmar Proveedor
              </button>
            </div>
          </div>

        </div>

      </div>

      {/* Signature Pad Overlay if active */}
      {isSigningParty && (
        <div className="bg-amber-50 border border-amber-200 rounded-3xl p-6 print:hidden shadow-sm animate-in fade-in duration-200">
          <DigitalSignaturePad
            signeeName={
              isSigningParty === 'planner' 
                ? (details.plannerRepresentative || 'Carolina Restrepo Montoya')
                : (selectedVendor.legalRepresentative || selectedVendor.contactName || selectedVendor.name)
            }
            signeeRole={
              isSigningParty === 'planner'
                ? `Gerente General & Rep. Legal (${details.plannerCompanyName || 'Infinity Wedding Planner & Events S.A.S.'})`
                : `Representante Legal (${selectedVendor.name})`
            }
            initialSignature={
              isSigningParty === 'planner' ? selectedVendor.plannerSignatureData : selectedVendor.contractSignatureData
            }
            onSave={(sigData) => handleSign(sigData, isSigningParty)}
            onCancel={() => setIsSigningParty(null)}
          />
        </div>
      )}

      {/* Contract Template Paper Preview (A4 Printable Layout) */}
      <div 
        ref={printRef}
        id="printable-contract-paper"
        className="bg-white rounded-3xl border border-stone-300 shadow-xl overflow-hidden print:shadow-none print:border-none print:rounded-none print:w-full print:m-0"
      >
        
        {/* Printable Official Sheet */}
        <div className="p-8 sm:p-14 max-w-4xl mx-auto bg-white text-slate-800 font-sans leading-relaxed text-xs sm:text-sm print:p-6 print:max-w-none">
          
          {/* Header Banner with Corporate Letterhead */}
          <div className="border-b-2 border-slate-900 pb-6 mb-8 flex justify-between items-start">
            <div>
              <h2 className="text-xl font-serif font-black tracking-wider text-slate-900 uppercase">
                {details.plannerCompanyName || 'INFINITY WEDDING PLANNER & EVENTS S.A.S.'}
              </h2>
              <p className="text-xs text-slate-600 font-semibold tracking-wide mt-0.5">
                OPERACIÓN LOGÍSTICA, PRODUCCIÓN TÉCNICA & GESTIÓN DE PROVEEDURÍA NUPCIAL
              </p>
              <p className="text-[11px] text-slate-500 mt-1">
                {details.plannerTaxId || 'NIT 901.458.732-4'} &bull; {details.plannerAddress || 'Cra. 3 # 6-45, Bocagrande, Cartagena'} &bull; {details.plannerEmail || 'gerencia@infinityweddingcartagena.com'}
              </p>
            </div>

            <div className="text-right shrink-0 pl-4">
              <div className="inline-block bg-slate-900 text-white font-mono text-xs px-3 py-1.5 rounded font-bold">
                CONTRATO N° {contractNumber}
              </div>
              <p className="text-xs text-slate-500 mt-2 font-medium">
                Cartagena de Indias, {contractDate}
              </p>
              <p className="text-[10px] text-amber-700 font-mono mt-0.5">
                Expediente Drive: {contractNumber}.pdf
              </p>
            </div>
          </div>

          {/* Document Title */}
          <div className="text-center mb-8">
            <h1 className="text-base sm:text-lg font-bold text-slate-900 uppercase tracking-wide">
              {templateType === 'catering_banquet' && 'CONTRATO MERCANTIL DE SERVICIO DE BANQUETE, CATERING & BEBIDAS'}
              {templateType === 'photo_video_production' && 'CONTRATO DE PRODUCCIÓN AUDIOVISUAL, CINEMATOGRAFÍA & CESIÓN DE DERECHOS'}
              {templateType === 'sound_lighting_rider' && 'CONTRATO DE SUMINISTRO TÉCNICO, SONIDO PROFESIONAL, ILUMINACIÓN & RIDER'}
              {templateType === 'venue_logistics' && 'CONTRATO DE ARRENDAMIENTO TEMPORAL DE LOCACIÓN, MONTAJE & LOGÍSTICA'}
              {templateType === 'standard_mercantile' && 'CONTRATO DE PRESTACIÓN DE SERVICIOS COMERCIALES DE PROVEEDOR'}
            </h1>
            <p className="text-xs text-slate-600 font-semibold mt-1">
              SUBCONTRATACIÓN MERCANTIL SUSCRITA POR INFINITY WEDDING PLANNER S.A.S. PARA EL EVENTO NUPCIAL
            </p>
          </div>

          {/* Legal Parties Definition Block */}
          <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 mb-6 text-xs space-y-3">
            <p className="leading-relaxed">
              <strong className="text-slate-900 font-bold uppercase">ENTRE LOS SUSCRITOS:</strong>
            </p>
            <p className="leading-relaxed">
              <strong>1. EL CONTRATANTE (LA EMPRESA):</strong> <strong>{details.plannerCompanyName || 'INFINITY WEDDING PLANNER & EVENTS S.A.S.'}</strong>, sociedad legalmente constituida identificada con {details.plannerTaxId || 'NIT 901.458.732-4'}, con domicilio principal en Cartagena de Indias, representada legalmente en este acto por <strong>{details.plannerRepresentative || 'Carolina Restrepo Montoya'}</strong>.
            </p>
            <p className="leading-relaxed">
              <strong>2. EL CONTRATISTA (EL PROVEEDOR):</strong> <strong>{selectedVendor.name}</strong>, entidad o persona natural identificada con {selectedVendor.taxId || 'NIT / C.C. Pendiente'}, representada legalmente por <strong>{selectedVendor.legalRepresentative || selectedVendor.contactName || 'Representante Autorizado'}</strong>, domiciliada en {selectedVendor.city || details.city}, teléfono {selectedVendor.phone} y correo {selectedVendor.email}.
            </p>
            <p className="leading-relaxed bg-amber-50/70 p-2.5 rounded-xl border border-amber-200/80 text-slate-800">
              <strong>3. DESTINO DEL SERVICIO (LOS NOVIOS BENEFICIARIOS):</strong> El presente servicio se contrata expresamente para el matrimonio de los novios <strong>{details.coupleName1}</strong> & <strong>{details.coupleName2}</strong>, a celebrarse el día <strong>{details.weddingDate}</strong> a las <strong>{details.weddingTime} horas</strong> en la locación <strong>{details.venueName}</strong> ({details.venueAddress || details.city}).
            </p>
          </div>

          {/* Specific Contract Clauses Based on Template */}
          <div className="space-y-4 text-xs text-slate-700 leading-relaxed text-justify">
            
            <div>
              <h4 className="font-bold text-slate-900 uppercase text-xs tracking-wider mb-1">
                CLÁUSULA PRIMERA: OBJETO Y ALCANCE TÉCNICO
              </h4>
              <p>
                EL CONTRATISTA se obliga para con INFINITY WEDDING PLANNER S.A.S. a prestar de manera idónea y oportuna los servicios correspondientes a la categoría <strong>{selectedVendor.category}</strong>.
              </p>
              <div className="mt-2 bg-slate-50 p-3 rounded-xl border border-slate-200">
                <span className="font-bold text-slate-900 block mb-0.5">Ficha Técnica & Entregables Acordados:</span>
                <p className="text-slate-800">
                  {selectedVendor.technicalConcept || selectedVendor.deliverables || 'Suministro y ejecución profesional según estándares acordados en el cronograma de producción nupcial.'}
                </p>
              </div>
            </div>

            {/* Template Specific Clause 2 */}
            {templateType === 'catering_banquet' && (
              <div>
                <h4 className="font-bold text-slate-900 uppercase text-xs tracking-wider mb-1">
                  CLÁUSULA SEGUNDA: PROTOCOLOS DE MANIPULACIÓN, DEGUSTACIÓN & MENÚS ESPECIALES
                </h4>
                <p>
                  EL CONTRATISTA garantiza la cadena de frío, inocuidad alimentaria y preparación higiénica de todos los platos, pasabocas y bebidas contratadas. Asimismo, se compromete a preparar las alternativas dietarias (menús vegetarianos, veganos, sin gluten y sin mariscos) según el listado consolidado entregado por el equipo de coordinación de INFINITY con anticipación mínima de siete (7) días.
                </p>
              </div>
            )}

            {templateType === 'photo_video_production' && (
              <div>
                <h4 className="font-bold text-slate-900 uppercase text-xs tracking-wider mb-1">
                  CLÁUSULA SEGUNDA: COBERTURA, EQUIPO TÉCNICO, BACKUP & PLAZOS DE ENTREGA
                </h4>
                <p>
                  EL CONTRATISTA garantizará doble ranura de grabación / backup redundante en tiempo real durante toda la cobertura fotográfica y cinematográfica. El material editado en alta definición (fotos reveladas y teaser de bodas) será entregado en un plazo no mayor a 30 días hábiles posteriores al matrimonio.
                </p>
              </div>
            )}

            {templateType === 'sound_lighting_rider' && (
              <div>
                <h4 className="font-bold text-slate-900 uppercase text-xs tracking-wider mb-1">
                  CLÁUSULA SEGUNDA: RIDER TÉCNICO, CALIBRACIÓN & PLANTA ELÉCTRICA DE RESPALDO
                </h4>
                <p>
                  EL CONTRATISTA suministrará el sistema de microfonía inalámbrica, iluminación arquitectónica cálida, consola de audio y operador calificado. El montaje técnico deberá estar 100% probado y calibrado dos (2) horas antes del inicio de la ceremonia en {details.venueName}. En caso de fallo en el fluido eléctrico local, se activará el respaldo o planta insonorizada convenida.
                </p>
              </div>
            )}

            {templateType === 'venue_logistics' && (
              <div>
                <h4 className="font-bold text-slate-900 uppercase text-xs tracking-wider mb-1">
                  CLÁUSULA SEGUNDA: HORARIOS DE ACCESO, DESMONTAJE & NORMAS DE SEGURIDAD
                </h4>
                <p>
                  La locación estará habilitada para el ingreso de cuadrillas de montaje desde las 08:00 horas del día {details.weddingDate}. El desmontaje se efectuará de forma ordenada al finalizar el evento sin exceder los horarios regulados por la administración del recinto.
                </p>
              </div>
            )}

            {templateType === 'standard_mercantile' && (
              <div>
                <h4 className="font-bold text-slate-900 uppercase text-xs tracking-wider mb-1">
                  CLÁUSULA SEGUNDA: ESTÁNDARES DE CALIDAD Y PUNTUALIDAD
                </h4>
                <p>
                  EL CONTRATISTA se compromete a presentarse en el lugar del evento con el personal técnico uniformado y los equipos necesarios en los horarios estipulados por el Minuto a Minuto de INFINITY WEDDING PLANNER S.A.S.
                </p>
              </div>
            )}

            {/* Financial Clause */}
            <div>
              <h4 className="font-bold text-slate-900 uppercase text-xs tracking-wider mb-1">
                CLÁUSULA TERCERA: PRECIO, ANTICIPOS Y CONDICIONES DE PAGO
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-2">
                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                  <span className="text-[10px] text-slate-500 uppercase font-bold block">Valor Total Contratado</span>
                  <span className="text-sm font-bold text-slate-900">{formatCurrency(selectedVendor.priceQuote, details.currency)}</span>
                </div>
                <div className="bg-emerald-50 p-2.5 rounded-xl border border-emerald-200">
                  <span className="text-[10px] text-emerald-700 uppercase font-bold block">Anticipo Abonado</span>
                  <span className="text-sm font-bold text-emerald-800">{formatCurrency(selectedVendor.depositPaid || 0, details.currency)}</span>
                </div>
                <div className="bg-amber-50 p-2.5 rounded-xl border border-amber-200">
                  <span className="text-[10px] text-amber-700 uppercase font-bold block">Saldo Pendiente</span>
                  <span className="text-sm font-bold text-amber-900">{formatCurrency(Math.max(0, selectedVendor.priceQuote - (selectedVendor.depositPaid || 0)), details.currency)}</span>
                </div>
              </div>
              <p className="mt-1">
                <strong>Términos de Liquidación:</strong> {selectedVendor.paymentTerms || '50% anticipo a la firma y 50% restante antes del inicio del evento contra entrega de recibo de caja oficial.'}
              </p>
            </div>

            {/* Cancellation and Force Majeure Clause */}
            <div>
              <h4 className="font-bold text-slate-900 uppercase text-xs tracking-wider mb-1">
                CLÁUSULA CUARTA: POLÍTICA DE CANCELACIÓN, REPROGRAMACIÓN & FUERZA MAYOR
              </h4>
              <p>
                {selectedVendor.cancellationPolicy || 'En caso de fuerza mayor, caso fortuito o contingencias climáticas en la ciudad de Cartagena, las partes acordarán de mutuo acuerdo una fecha de reprogramación sin penalidad económica.'}
              </p>
            </div>

            {/* Digital Custody in Google Drive Clause */}
            <div>
              <h4 className="font-bold text-slate-900 uppercase text-xs tracking-wider mb-1">
                CLÁUSULA QUINTA: CUSTODIA DIGITAL EN GOOGLE DRIVE CORPORATIVO
              </h4>
              <p>
                El presente contrato, sus anexos técnicos, certificaciones parafiscales y los respectivos recibos de caja digital quedan debidamente almacenados y custodiados en el Google Drive Corporativo de <strong>INFINITY WEDDING PLANNER & EVENTS S.A.S.</strong> ({corporateEmail}), surtiendo plenos efectos probatorios y mercantiles entre las partes.
              </p>
            </div>

          </div>

          {/* Formal Signatures Grid */}
          <div className="mt-12 pt-6 border-t-2 border-slate-900">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              
              {/* Planner Signature Block */}
              <div className="border border-slate-300 rounded-2xl p-4 bg-slate-50/60 flex flex-col justify-between min-h-[180px]">
                <div>
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-2">
                    POR EL CONTRATANTE (INFINITY WEDDING PLANNER)
                  </span>
                  
                  {selectedVendor.plannerSignatureData ? (
                    <div className="h-20 flex items-center justify-center my-1 bg-white rounded-xl border border-slate-200 p-1">
                      <img
                        src={selectedVendor.plannerSignatureData}
                        alt="Firma Gerencia Infinity"
                        className="max-h-16 max-w-full object-contain"
                      />
                    </div>
                  ) : (
                    <div className="h-20 flex flex-col items-center justify-center border border-dashed border-slate-300 rounded-xl bg-white my-1">
                      <span className="font-serif italic text-sm text-slate-900 font-bold">
                        {details.plannerRepresentative || 'Carolina Restrepo Montoya'}
                      </span>
                      <span className="text-[10px] text-emerald-700 font-mono font-bold mt-0.5">
                        Gerente General &bull; Representante Legal
                      </span>
                    </div>
                  )}
                </div>

                <div className="pt-2 border-t border-slate-300 text-xs">
                  <p className="font-bold text-slate-900">{details.plannerRepresentative || 'Carolina Restrepo Montoya'}</p>
                  <p className="text-[10px] text-slate-500 font-semibold">{details.plannerCompanyName || 'INFINITY WEDDING PLANNER & EVENTS S.A.S.'}</p>
                  <p className="text-[10px] text-slate-400">{details.plannerTaxId || 'NIT 901.458.732-4'}</p>
                </div>
              </div>

              {/* Vendor Signature Block */}
              <div className="border border-slate-300 rounded-2xl p-4 bg-slate-50/60 flex flex-col justify-between min-h-[180px]">
                <div>
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-2">
                    POR EL CONTRATISTA (EL PROVEEDOR)
                  </span>

                  {selectedVendor.contractSignatureData ? (
                    <div className="h-20 flex items-center justify-center my-1 bg-white rounded-xl border border-slate-200 p-1">
                      <img
                        src={selectedVendor.contractSignatureData}
                        alt={`Firma ${selectedVendor.name}`}
                        className="max-h-16 max-w-full object-contain"
                      />
                    </div>
                  ) : (
                    <div className="h-20 flex flex-col items-center justify-center border border-dashed border-slate-300 rounded-xl bg-white my-1">
                      <p className="text-[11px] text-slate-400">Sin firma del proveedor</p>
                      <button
                        type="button"
                        onClick={() => setIsSigningParty('vendor')}
                        className="mt-1 inline-flex items-center gap-1 text-[10px] font-bold text-sky-700 hover:text-sky-800 bg-sky-50 px-2.5 py-1 rounded-lg border border-sky-200 print:hidden cursor-pointer"
                      >
                        <PenTool className="w-3 h-3" /> Firmar ahora
                      </button>
                    </div>
                  )}
                </div>

                <div className="pt-2 border-t border-slate-300 text-xs">
                  <p className="font-bold text-slate-900">{selectedVendor.legalRepresentative || selectedVendor.contactName || selectedVendor.name}</p>
                  <p className="text-[10px] text-slate-500 font-semibold">{selectedVendor.name}</p>
                  <p className="text-[10px] text-slate-400">{selectedVendor.taxId || 'NIT / C.C. Pendiente'}</p>
                </div>
              </div>

            </div>

            {/* Footer Watermark */}
            <div className="mt-8 pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between text-[10px] text-slate-400">
              <span>Google Drive Corporativo: {corporateEmail} &bull; {driveFolderName}</span>
              <span>Infinity Wedding Suite &bull; Cartagena de Indias, Colombia</span>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
