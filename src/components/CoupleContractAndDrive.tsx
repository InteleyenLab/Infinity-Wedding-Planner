import React, { useState } from 'react';
import { 
  FolderGit2, 
  ExternalLink, 
  FileText, 
  Printer, 
  Send, 
  MessageSquare, 
  CheckCircle, 
  PenTool, 
  Link as LinkIcon, 
  Folder, 
  ShieldCheck, 
  Building2, 
  Heart,
  Calendar,
  DollarSign,
  Save,
  Mail,
  Lock,
  Share2,
  Users,
  HardDrive
} from 'lucide-react';
import { WeddingDetails } from '../types';
import { formatCurrency } from '../utils/currency';
import { DigitalSignaturePad } from './DigitalSignaturePad';

interface CoupleContractAndDriveProps {
  details: WeddingDetails;
  onUpdateDetails: (details: WeddingDetails) => void;
  vendorCount: number;
  currentUserEmail?: string | null;
}

export const CoupleContractAndDrive: React.FC<CoupleContractAndDriveProps> = ({
  details,
  onUpdateDetails,
  vendorCount,
  currentUserEmail
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'drive' | 'couple_contract'>('drive');
  const [driveUrlInput, setDriveUrlInput] = useState(details.driveFolderUrl || '');
  const [corporateEmailInput, setCorporateEmailInput] = useState(details.corporateDriveEmail || 'gerencia@infinityweddingcartagena.com');
  const [isEditingDriveUrl, setIsEditingDriveUrl] = useState(false);
  const [isSigning, setIsSigning] = useState<'couple' | 'planner' | null>(null);

  const contractNumber = details.coupleContractNumber || 'WP-INF-2026-042';
  const contractDate = details.coupleContractSignedDate || '2026-01-15';
  const totalFee = details.coupleContractTotalFee || 8500000;

  const handleSaveDriveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateDetails({
      ...details,
      driveFolderUrl: driveUrlInput.trim(),
      corporateDriveEmail: corporateEmailInput.trim()
    });
    setIsEditingDriveUrl(false);
  };

  const handleSignContract = (signatureData: string, party: 'couple' | 'planner') => {
    onUpdateDetails({
      ...details,
      coupleContractSignature: party === 'couple' ? signatureData : details.coupleContractSignature,
      coupleContractStatus: 'signed',
      coupleContractSignedDate: new Date().toISOString().split('T')[0]
    });
    setIsSigning(null);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleSendWhatsAppToCouple = () => {
    const message = `¡Hola ${details.coupleName1} & ${details.coupleName2}! Desde ${details.plannerCompanyName || 'Infinity Wedding Planner'} les compartimos el Contrato Marco Oficial de Servicios (${contractNumber}) para su boda en ${details.venueName}, Cartagena.\n\n💍 Honorarios: ${formatCurrency(totalFee, details.currency)}\n📋 Estado: Legalizado y Firmado\n\n¡Estamos felices de coordinar cada detalle de su gran día! 🌴✨`;
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="space-y-6">
      
      {/* Navigation Sub-Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-stone-200 pb-3 print:hidden">
        <button
          type="button"
          onClick={() => setActiveSubTab('drive')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeSubTab === 'drive'
              ? 'bg-[#2E241E] text-[#FAF6F0] shadow-sm'
              : 'bg-white text-stone-600 hover:bg-stone-100 border border-stone-200'
          }`}
        >
          <HardDrive className="w-4 h-4 text-[#D9A86C]" />
          Google Drive Corporativo de Infinity
        </button>

        <button
          type="button"
          onClick={() => setActiveSubTab('couple_contract')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeSubTab === 'couple_contract'
              ? 'bg-[#2E241E] text-[#FAF6F0] shadow-sm'
              : 'bg-white text-stone-600 hover:bg-stone-100 border border-stone-200'
          }`}
        >
          <FileText className="w-4 h-4 text-[#D9A86C]" />
          Contrato Marco Clientes (Novios)
        </button>
      </div>

      {activeSubTab === 'drive' && (
        <div className="space-y-6">
          {/* Main Corporate Drive Box */}
          <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-800">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl bg-amber-500/20 border border-amber-500/30 text-amber-400 flex items-center justify-center shrink-0">
                  <FolderGit2 className="w-7 h-7" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold px-3 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5">
                      <Lock className="w-3 h-3 text-emerald-400" />
                      Google Drive Corporativo Infinity
                    </span>
                    <span className="text-xs text-amber-300 font-mono">
                      Cuenta: {details.corporateDriveEmail || currentUserEmail || 'gerencia@infinityweddingcartagena.com'}
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-white mt-1.5">
                    Repositorio Oficial de Gestión Documental & Custodia Legal
                  </h2>
                  <p className="text-xs text-slate-300 max-w-3xl mt-1.5 leading-relaxed">
                    Toda la documentación legal de los matrimonios (contratos mercantiles con proveedores, recibos de caja, pólizas de locación y contratos marco con los novios) es propiedad y custodia directa de <strong>Infinity Wedding Planner S.A.S.</strong> La gerencia administra este Drive y comparte selectivamente los expedientes a los novios o proveedores cuando sea necesario.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto shrink-0">
                {details.driveFolderUrl ? (
                  <a
                    href={details.driveFolderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold rounded-xl shadow-lg transition-all active:scale-95 flex-1 sm:flex-none cursor-pointer"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Abrir Google Drive de Gerencia
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setIsEditingDriveUrl(true)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold rounded-xl shadow-lg transition-all flex-1 sm:flex-none cursor-pointer"
                  >
                    <LinkIcon className="w-4 h-4" />
                    Vincular Carpeta de Drive
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsEditingDriveUrl(!isEditingDriveUrl)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 transition-all flex-1 sm:flex-none cursor-pointer"
                >
                  <LinkIcon className="w-4 h-4" />
                  {isEditingDriveUrl ? 'Cerrar' : 'Ajustar Configuración'}
                </button>
              </div>
            </div>

            {/* Drive URL Edit Form */}
            {isEditingDriveUrl && (
              <form onSubmit={handleSaveDriveSettings} className="mt-6 pt-6 border-t border-slate-700/80 grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] text-slate-300 font-semibold mb-1 block">URL de la Carpeta de Google Drive Corporativo</label>
                  <input
                    type="url"
                    required
                    placeholder="https://drive.google.com/drive/folders/..."
                    value={driveUrlInput}
                    onChange={(e) => setDriveUrlInput(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white placeholder:text-slate-500 focus:ring-2 focus:ring-amber-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] text-slate-300 font-semibold mb-1 block">Correo de Gerencia Infinity (Propietario del Drive)</label>
                  <div className="flex gap-2">
                    <input
                      type="email"
                      required
                      placeholder="gerencia@infinityweddingcartagena.com"
                      value={corporateEmailInput}
                      onChange={(e) => setCorporateEmailInput(e.target.value)}
                      className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white placeholder:text-slate-500 focus:ring-2 focus:ring-amber-500 focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shrink-0 cursor-pointer"
                    >
                      <Save className="w-3.5 h-3.5" />
                      Guardar
                    </button>
                  </div>
                </div>
              </form>
            )}

            {/* Structured Virtual Directory of Infinity Google Drive */}
            <div className="mt-6 pt-6 border-t border-slate-800">
              <p className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-3">
                Estructura de Expedientes en Google Drive de Infinity:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                
                <div className="bg-slate-950/60 p-3.5 rounded-2xl border border-slate-800 flex items-start gap-3">
                  <Folder className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-100 truncate">01_Contratos_Marco_Clientes</p>
                    <span className="text-[11px] text-slate-400 block mt-0.5">Contratos novios y alcance legal</span>
                    <span className="text-[10px] text-amber-400/80 font-mono mt-1 block">WP-INF-2026-042.pdf</span>
                  </div>
                </div>

                <div className="bg-slate-950/60 p-3.5 rounded-2xl border border-slate-800 flex items-start gap-3">
                  <Folder className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-100 truncate">02_Contratos_Proveedores</p>
                    <span className="text-[11px] text-slate-400 block mt-0.5">Contratos suscritos por Infinity</span>
                    <span className="text-[10px] text-sky-400/80 font-mono mt-1 block">{vendorCount} contratos de aliados</span>
                  </div>
                </div>

                <div className="bg-slate-950/60 p-3.5 rounded-2xl border border-slate-800 flex items-start gap-3">
                  <Folder className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-100 truncate">03_Recibos_de_Caja_y_Pagos</p>
                    <span className="text-[11px] text-slate-400 block mt-0.5">Comprobantes y soportes bancarios</span>
                    <span className="text-[10px] text-emerald-400/80 font-mono mt-1 block">Contabilidad Infinity</span>
                  </div>
                </div>

                <div className="bg-slate-950/60 p-3.5 rounded-2xl border border-slate-800 flex items-start gap-3">
                  <Folder className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-100 truncate">04_Propuestas_y_Planos</p>
                    <span className="text-[11px] text-slate-400 block mt-0.5">Fichas técnicas y distribución 2D</span>
                    <span className="text-[10px] text-purple-400/80 font-mono mt-1 block">{details.venueName}</span>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* Explanation Card of Document Custody Protocol */}
          <div className="bg-white rounded-2xl p-5 border border-stone-200 shadow-sm text-xs text-stone-700 space-y-2">
            <h4 className="font-bold text-stone-900 text-sm flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-amber-600" />
              Protocolo de Custodia Documental de Infinity Wedding Planner
            </h4>
            <p className="leading-relaxed">
              1. <strong>Relación Legal:</strong> Infinity Wedding Planner S.A.S. actúa como la empresa titular que suscribe directamente los contratos comerciales con los proveedores de Cartagena.
            </p>
            <p className="leading-relaxed">
              2. <strong>Acceso y Entrega:</strong> Los novios contratan el servicio integral de Wedding Planner mediante el Contrato Marco. Si los clientes solicitan copia de los anexos técnicos o pólizas de algún proveedor, la Gerencia de Infinity genera el enlace correspondiente desde este Google Drive corporativo.
            </p>
          </div>
        </div>
      )}

      {activeSubTab === 'couple_contract' && (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          
          {/* Document Actions Bar (Hidden on print) */}
          <div className="bg-slate-900 text-white px-6 py-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 print:hidden">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-amber-400 bg-amber-950/60 px-2 py-0.5 rounded border border-amber-700/50">
                    {contractNumber}
                  </span>
                  <span className="text-xs px-2.5 py-0.5 rounded-full font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                    <CheckCircle className="w-3 h-3" />
                    Contrato Marco Legalizado
                  </span>
                </div>
                <h3 className="text-sm font-bold text-slate-100 mt-0.5">
                  Contrato Marco de Servicios de Wedding Planner & Dirección Nupcial (Infinity &harr; Pareja)
                </h3>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleSendWhatsAppToCouple}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white transition-colors cursor-pointer"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                Compartir WhatsApp
              </button>
              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 transition-colors cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                Imprimir / PDF
              </button>
            </div>
          </div>

          {/* Signature Pad Overlay if triggered */}
          {isSigning && (
            <div className="p-6 bg-amber-50 border-b border-amber-200 print:hidden">
              <DigitalSignaturePad
                signeeName={isSigning === 'couple' ? `${details.coupleName1} & ${details.coupleName2}` : (details.plannerRepresentative || 'Carolina Restrepo Montoya')}
                signeeRole={isSigning === 'couple' ? 'Contrayentes / Clientes' : `Gerente General (${details.plannerCompanyName || 'Infinity Wedding Planner S.A.S.'})`}
                onSave={(sigData) => handleSignContract(sigData, isSigning)}
                onCancel={() => setIsSigning(null)}
              />
            </div>
          )}

          {/* Printable Official Contract Body */}
          <div className="p-6 sm:p-12 max-w-3xl mx-auto bg-white text-slate-800 font-sans leading-relaxed text-xs sm:text-sm print:p-6">
            
            {/* Header with Infinity Letterhead */}
            <div className="border-b-2 border-slate-900 pb-6 mb-8 flex justify-between items-start">
              <div>
                <h2 className="text-xl font-serif font-black tracking-wider text-slate-900 uppercase">
                  {details.plannerCompanyName || 'Infinity Wedding Planner & Events S.A.S.'}
                </h2>
                <p className="text-xs text-slate-500 font-semibold tracking-wide">
                  DIRECCIÓN, PRODUCCIÓN Y COORDINACIÓN DE BODAS DESTINO &bull; CARTAGENA DE INDIAS
                </p>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  {details.plannerTaxId || 'NIT 901.458.732-4'} &bull; {details.plannerAddress || 'Bocagrande, Cartagena'} &bull; {details.plannerEmail || 'gerencia@infinityweddingcartagena.com'}
                </p>
              </div>
              <div className="text-right">
                <div className="inline-block bg-slate-900 text-white font-mono text-xs px-3 py-1 rounded">
                  CONTRATO N° {contractNumber}
                </div>
                <p className="text-xs text-slate-500 mt-2">
                  Cartagena de Indias, {contractDate}
                </p>
              </div>
            </div>

            {/* Title */}
            <div className="text-center mb-8">
              <h1 className="text-base sm:text-lg font-bold text-slate-900 uppercase tracking-wide">
                CONTRATO MARCO DE PRESTACIÓN DE SERVICIOS PROFESIONALES DE WEDDING PLANNER
              </h1>
              <p className="text-xs text-slate-600 font-semibold mt-1">
                GESTIÓN INTEGRAL, SUBCONTRATACIÓN DE ALIADOS Y DIRECCIÓN LOGÍSTICA DEL DÍA D
              </p>
            </div>

            {/* Parties Identification */}
            <div className="bg-slate-50 rounded-2xl p-4 sm:p-5 border border-slate-200 mb-6 text-xs space-y-2.5">
              <p>
                <strong className="text-slate-900 font-bold uppercase">EL PRESTADOR (LA EMPRESA):</strong> <strong>{details.plannerCompanyName || 'INFINITY WEDDING PLANNER & EVENTS S.A.S.'}</strong>, persona jurídica legalmente constituida identificada con {details.plannerTaxId || 'NIT 901.458.732-4'}, representada legalmente por su Gerente General <strong>{details.plannerRepresentative || 'Carolina Restrepo Montoya'}</strong>, con domicilio principal en Cartagena de Indias.
              </p>
              <p>
                <strong className="text-slate-900 font-bold uppercase">LOS CLIENTES (LA PAREJA):</strong> <strong>{details.coupleName1}</strong> y <strong>{details.coupleName2}</strong>, mayores de edad, actuando en su propio nombre como contratantes del servicio nupcial.
              </p>
              <p>
                <strong className="text-slate-900 font-bold uppercase">EL EVENTO NUPCIAL:</strong> Matrimonio a realizarse el día <strong>{details.weddingDate}</strong> en las instalaciones de <strong>{details.venueName}</strong> ({details.venueAddress || details.city}), con hora estimada de inicio a las <strong>{details.weddingTime} horas</strong>.
              </p>
            </div>

            {/* Clauses */}
            <div className="space-y-4 text-xs text-slate-700 leading-relaxed text-justify">
              <div>
                <h4 className="font-bold text-slate-900 uppercase text-xs tracking-wider mb-1">
                  CLÁUSULA PRIMERA: OBJETO DEL CONTRATO Y MANDATO DE GESTIÓN
                </h4>
                <p>
                  LOS CLIENTES encomiendan a INFINITY WEDDING PLANNER S.A.S. la asesoría, diseño temático, planeación financiera, coordinación de proveeduría técnica y dirección del matrimonio. INFINITY WEDDING PLANNER S.A.S. queda expresamente facultada para seleccionar, negociar y suscribir de manera directa los contratos comerciales con los proveedores de las diferentes categorías (catering, fotografía, música, sonido, flores, locación, etc.) garantizando los mejores estándares de calidad y precio.
                </p>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 uppercase text-xs tracking-wider mb-1">
                  CLÁUSULA SEGUNDA: HONORARIOS DE DIRECCIÓN Y FORMA DE PAGO
                </h4>
                <p>
                  Por los servicios profesionales de coordinación y dirección nupcial, LOS CLIENTES pagarán a INFINITY WEDDING PLANNER S.A.S. la suma total de <strong>{formatCurrency(totalFee, details.currency)}</strong>. Forma de pago: 50% a la firma del presente contrato y el 50% restante quince (15) días antes de la fecha del matrimonio.
                </p>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 uppercase text-xs tracking-wider mb-1">
                  CLÁUSULA TERCERA: EXPEDIENTE DIGITAL Y CUSTODIA EN GOOGLE DRIVE CORPORATIVO
                </h4>
                <p>
                  Todos los contratos con proveedores, cotizaciones, recibos de caja y fichas técnicas reposarán en el expediente digital de Google Drive Corporativo de INFINITY WEDDING PLANNER S.A.S. ({details.corporateDriveEmail || 'gerencia@infinityweddingcartagena.com'}), quien mantendrá informados a los novios del avance de cada rubro.
                </p>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 uppercase text-xs tracking-wider mb-1">
                  CLÁUSULA CUARTA: PLAN DE CONTINGENCIA Y CONDICIONES CLIMÁTICAS
                </h4>
                <p>
                  Para bodas en Cartagena de Indias, LA EMPRESA implementará un Plan B integral (carpas climatizadas, respaldos eléctricos de emergencia y reubicación de espacios) en caso de contingencias climáticas o lluvia.
                </p>
              </div>
            </div>

            {/* Signatures */}
            <div className="mt-10 pt-6 border-t-2 border-slate-900">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                
                {/* Couple Signature Box */}
                <div className="border border-slate-300 rounded-2xl p-4 bg-slate-50/60 flex flex-col justify-between min-h-[170px]">
                  <div>
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-2">
                      POR LOS CLIENTES (LA PAREJA)
                    </span>
                    {details.coupleContractSignature ? (
                      <div className="h-20 flex items-center justify-center my-1 bg-white rounded-xl border border-slate-200">
                        <img 
                          src={details.coupleContractSignature} 
                          alt="Firma Pareja" 
                          className="max-h-16 max-w-full object-contain"
                        />
                      </div>
                    ) : (
                      <div className="h-20 flex flex-col items-center justify-center border border-dashed border-slate-300 rounded-xl bg-white my-1">
                        <p className="text-[11px] text-slate-400">Sin firma de la pareja</p>
                        <button
                          type="button"
                          onClick={() => setIsSigning('couple')}
                          className="mt-1 inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 hover:text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200 print:hidden cursor-pointer"
                        >
                          <PenTool className="w-3 h-3" /> Firmar como Pareja
                        </button>
                      </div>
                    )}
                  </div>
                  <div className="pt-2 border-t border-slate-300 text-xs">
                    <p className="font-bold text-slate-900">{details.coupleName1} & {details.coupleName2}</p>
                    <p className="text-[10px] text-slate-500">Contrayentes / Clientes</p>
                  </div>
                </div>

                {/* Planner Signature Box */}
                <div className="border border-slate-300 rounded-2xl p-4 bg-slate-50/60 flex flex-col justify-between min-h-[170px]">
                  <div>
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-2">
                      POR INFINITY WEDDING PLANNER S.A.S.
                    </span>
                    <div className="h-20 flex items-center justify-center my-1 bg-white rounded-xl border border-slate-200">
                      <div className="text-center">
                        <span className="font-serif italic text-base text-slate-900 font-bold block">
                          {details.plannerRepresentative || 'Carolina Restrepo Montoya'}
                        </span>
                        <span className="text-[10px] text-emerald-700 font-mono font-bold">
                          Gerencia General &bull; Representante Legal
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-slate-300 text-xs">
                    <p className="font-bold text-slate-900">{details.plannerRepresentative || 'Carolina Restrepo Montoya'}</p>
                    <p className="text-[10px] text-amber-700 font-semibold">{details.plannerCompanyName || 'Infinity Wedding Planner & Events S.A.S.'}</p>
                  </div>
                </div>

              </div>

              <div className="mt-6 text-center text-[10px] text-slate-400">
                Google Drive Corporativo Infinity &bull; Archivo: 01_Contratos_Marco_Clientes/Contrato_WP_{details.coupleName1}_{details.coupleName2}.pdf
              </div>
            </div>

          </div>

        </div>
      )}

    </div>
  );
};
