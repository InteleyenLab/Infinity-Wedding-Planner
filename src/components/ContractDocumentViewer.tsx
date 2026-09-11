import React, { useState } from 'react';
import { 
  FileText, 
  Printer, 
  Send, 
  MessageSquare, 
  CheckCircle, 
  Clock, 
  AlertCircle, 
  Download, 
  ExternalLink,
  ShieldCheck,
  Building2,
  Calendar,
  DollarSign,
  PenTool,
  X,
  Lock,
  Briefcase
} from 'lucide-react';
import { Vendor, WeddingDetails } from '../types';
import { formatCurrency } from '../utils/currency';
import { DigitalSignaturePad } from './DigitalSignaturePad';

interface ContractDocumentViewerProps {
  vendor: Vendor;
  details: WeddingDetails;
  onUpdateVendor: (updated: Vendor) => void;
  onClose: () => void;
}

export const ContractDocumentViewer: React.FC<ContractDocumentViewerProps> = ({
  vendor,
  details,
  onUpdateVendor,
  onClose
}) => {
  const [activeSigningParty, setActiveSigningParty] = useState<'vendor' | 'planner' | null>(null);

  const contractNumber = vendor.contractNumber || `CT-INF-${vendor.category.substring(0, 3).toUpperCase()}-2026-${vendor.id.slice(-3)}`;
  const contractDate = vendor.contractSignedDate || new Date().toISOString().split('T')[0];

  const handleSign = (signatureData: string, party: 'vendor' | 'planner') => {
    const updated: Vendor = {
      ...vendor,
      contractSignatureData: party === 'vendor' ? signatureData : vendor.contractSignatureData,
      plannerSignatureData: party === 'planner' ? signatureData : vendor.plannerSignatureData,
      contractSignedDate: contractDate,
      contractStatus: (party === 'vendor' || vendor.contractSignatureData) && (party === 'planner' || vendor.plannerSignatureData) 
        ? 'signed' 
        : vendor.contractStatus === 'draft' ? 'sent' : vendor.contractStatus
    };
    onUpdateVendor(updated);
    setActiveSigningParty(null);
  };

  const handleStatusChange = (status: 'draft' | 'sent' | 'signed') => {
    onUpdateVendor({
      ...vendor,
      contractStatus: status,
      contractSignedDate: status === 'signed' ? (vendor.contractSignedDate || contractDate) : vendor.contractSignedDate
    });
  };

  const handlePrint = () => {
    window.print();
  };

  const handleSendWhatsApp = () => {
    const message = `Hola ${vendor.contactName || vendor.name}, desde la Gerencia de ${details.plannerCompanyName || 'Infinity Wedding Planner S.A.S.'} te compartimos el Contrato Comercial de Proveedor [${contractNumber}] para los servicios contratados con destino a la Boda de ${details.coupleName1} & ${details.coupleName2} en Cartagena (${details.weddingDate}).\n\n🏢 Contratante: ${details.plannerCompanyName || 'Infinity Wedding Planner S.A.S.'}\n📌 Concepto Técnico: ${vendor.technicalConcept || 'Servicio nupcial'}\n💰 Valor Total Contratado: ${formatCurrency(vendor.priceQuote, details.currency)}\n📝 Anticipo Pactado: ${formatCurrency(vendor.depositPaid, details.currency)}\n\nPor favor ingresar para revisión y firma electrónica. ¡Gracias!`;
    const cleanPhone = (vendor.phone || '').replace(/[^0-9]/g, '');
    const url = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const handleSendEmail = () => {
    const subject = `Contrato Comercial [${contractNumber}] ${details.plannerCompanyName || 'Infinity Wedding Planner'} / ${vendor.name} - Boda ${details.coupleName1} & ${details.coupleName2}`;
    const body = `Estimado(a) ${vendor.contactName || vendor.name} / ${vendor.legalRepresentative || ''},\n\nDesde la Gerencia de ${details.plannerCompanyName || 'Infinity Wedding Planner & Events S.A.S.'} formalizamos el presente Contrato de Prestación de Servicios Comerciales [${contractNumber}] para la ejecución técnica y logística del matrimonio de los novios ${details.coupleName1} & ${details.coupleName2} a llevarse a cabo el día ${details.weddingDate} en ${details.venueName}, ${details.city}.\n\nResumen Contractual:\n- Contratante: ${details.plannerCompanyName || 'Infinity Wedding Planner S.A.S.'} (${details.plannerTaxId || 'NIT 901.458.732-4'})\n- Contratista / Proveedor: ${vendor.name} (${vendor.taxId || 'NIT/C.C.'})\n- No. Contrato: ${contractNumber}\n- Valor Total Acordado: ${formatCurrency(vendor.priceQuote, details.currency)}\n- Anticipo Registrado: ${formatCurrency(vendor.depositPaid, details.currency)}\n- Alcance Técnico: ${vendor.technicalConcept}\n\nQuedamos a la espera de la legalización y firma digital.\n\nAtentamente,\n${details.plannerRepresentative || 'Carolina Restrepo Montoya - Gerencia General'}\n${details.plannerCompanyName || 'Infinity Wedding Planner & Events S.A.S.'}\n${details.plannerPhone || '+57 300 889 9122'}\n${details.plannerEmail || 'gerencia@infinityweddingcartagena.com'}`;
    window.location.href = `mailto:${vendor.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleOpenDrive = () => {
    if (details.driveFolderUrl) {
      window.open(details.driveFolderUrl, '_blank');
    } else {
      alert('Configura el enlace de Google Drive en el panel corporativo.');
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 print:p-0 print:bg-white print:static"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div 
        onClick={(e) => e.stopPropagation()}
        className="relative bg-slate-100 rounded-3xl w-full max-w-4xl shadow-2xl overflow-hidden my-auto print:shadow-none print:border-none print:w-full print:max-w-none print:bg-white print:rounded-none animate-in zoom-in-95 duration-150"
      >
        
        {/* Top Floating Control Bar (Hidden on Print) */}
        <div className="sticky top-0 z-20 bg-slate-900 text-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 print:hidden border-b border-slate-800 shadow-md">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-amber-400 bg-amber-950/60 px-2 py-0.5 rounded border border-amber-700/50">
                  {contractNumber}
                </span>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium flex items-center gap-1 ${
                  vendor.contractStatus === 'signed' 
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' 
                    : vendor.contractStatus === 'sent' 
                    ? 'bg-sky-500/20 text-sky-300 border border-sky-500/30'
                    : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                }`}>
                  {vendor.contractStatus === 'signed' && <CheckCircle className="w-3 h-3" />}
                  {vendor.contractStatus === 'sent' && <Send className="w-3 h-3" />}
                  {vendor.contractStatus === 'draft' && <Clock className="w-3 h-3" />}
                  {vendor.contractStatus === 'signed' ? 'Firmado & Legalizado' : vendor.contractStatus === 'sent' ? 'Enviado al Proveedor' : 'Borrador'}
                </span>
              </div>
              <h2 className="text-sm font-semibold text-slate-100 truncate max-w-xs sm:max-w-md">
                Contrato Comercial: {details.plannerCompanyName || 'Infinity'} &harr; {vendor.name}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {/* Quick Status Toggle */}
            <select
              value={vendor.contractStatus}
              onChange={(e) => handleStatusChange(e.target.value as any)}
              className="bg-slate-800 text-slate-200 text-xs border border-slate-700 rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              <option value="draft">🟡 Estado: Borrador</option>
              <option value="sent">🔵 Estado: Enviado</option>
              <option value="signed">🟢 Estado: Firmado</option>
            </select>

            <button
              type="button"
              onClick={handleSendWhatsApp}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white transition-colors"
              title="Compartir por WhatsApp al Proveedor"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">WhatsApp</span>
            </button>

            <button
              type="button"
              onClick={handleSendEmail}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-sky-600 hover:bg-sky-700 text-white transition-colors"
              title="Enviar por Correo al Proveedor"
            >
              <Send className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Email</span>
            </button>

            <button
              type="button"
              onClick={handleOpenDrive}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors"
              title="Drive Corporativo de Infinity"
            >
              <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden md:inline">Drive Infinity</span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Imprimir / PDF</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors ml-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Signing Pad Overlay if triggered */}
        {activeSigningParty && (
          <div className="p-4 bg-amber-50 border-b border-amber-200 print:hidden">
            <DigitalSignaturePad
              signeeName={
                activeSigningParty === 'vendor' 
                  ? (vendor.legalRepresentative || vendor.contactName || vendor.name) 
                  : (details.plannerRepresentative || 'Carolina Restrepo Montoya')
              }
              signeeRole={
                activeSigningParty === 'vendor' 
                  ? `Representante Legal (${vendor.name})` 
                  : `Representante Legal (${details.plannerCompanyName || 'Infinity Wedding Planner S.A.S.'})`
              }
              initialSignature={activeSigningParty === 'vendor' ? vendor.contractSignatureData : vendor.plannerSignatureData}
              onSave={(sigData) => handleSign(sigData, activeSigningParty)}
              onCancel={() => setActiveSigningParty(null)}
            />
          </div>
        )}

        {/* Printable Official Contract Sheet (A4 Styling) */}
        <div className="p-6 sm:p-12 max-w-3xl mx-auto bg-white shadow-sm my-4 print:my-0 print:p-8 text-slate-800 font-sans leading-relaxed text-sm">
          
          {/* Header Banner with Infinity Corporate Letterhead */}
          <div className="border-b-2 border-slate-900 pb-6 mb-8 flex justify-between items-start">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xl font-serif font-black tracking-wider text-slate-900 uppercase">
                  {details.plannerCompanyName || 'Infinity Wedding Planner & Events S.A.S.'}
                </span>
              </div>
              <p className="text-xs text-slate-500 tracking-wide font-semibold">
                EMPRESA ORGANIZADORA &bull; CARTAGENA DE INDIAS, COLOMBIA
              </p>
              <p className="text-[11px] text-slate-400 mt-0.5">
                {details.plannerTaxId || 'NIT 901.458.732-4'} &bull; {details.plannerAddress || 'Cra. 3 # 6-45, Bocagrande, Cartagena'} &bull; {details.plannerEmail || 'gerencia@infinityweddingcartagena.com'}
              </p>
            </div>

            <div className="text-right">
              <div className="inline-block bg-slate-900 text-white font-mono text-xs px-3 py-1 rounded">
                CONTRATO N° {contractNumber}
              </div>
              <p className="text-xs text-slate-500 mt-2">
                Cartagena de Indias, {contractDate}
              </p>
              <p className="text-[11px] text-emerald-700 font-bold mt-0.5">
                {vendor.contractStatus === 'signed' ? 'CONTRATO FORMALIZADO & FIRMADO' : 'DOCUMENTO PRECONTRACTUAL'}
              </p>
            </div>
          </div>

          {/* Title */}
          <div className="text-center mb-8">
            <h1 className="text-base sm:text-lg font-bold text-slate-900 uppercase tracking-wide">
              CONTRATO DE PRESTACIÓN DE SERVICIOS COMERCIALES DE PROVEEDOR
            </h1>
            <p className="text-xs text-slate-600 font-semibold mt-1">
              CONTRATO MERCANTIL ENTRE INFINITY WEDDING PLANNER S.A.S. Y EL PROVEEDOR
            </p>
          </div>

          {/* Parties Definition (CLARITY: CONTRATANTE IS INFINITY, BENEFICIARIOS ARE THE COUPLE) */}
          <div className="bg-slate-50 rounded-2xl p-4 sm:p-5 border border-slate-200 mb-6 text-xs space-y-3">
            <div className="flex items-start gap-2">
              <Building2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <strong className="text-slate-900 font-bold uppercase">EL CONTRATANTE:</strong> <strong>{details.plannerCompanyName || 'INFINITY WEDDING PLANNER & EVENTS S.A.S.'}</strong>, identificada tributariamente con {details.plannerTaxId || 'NIT 901.458.732-4'}, legalmente constituida con domicilio en la ciudad de Cartagena de Indias, representada en este acto por su Gerente General y Representante Legal <strong>{details.plannerRepresentative || 'Carolina Restrepo Montoya'}</strong>.
              </div>
            </div>

            <div className="flex items-start gap-2">
              <Briefcase className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
              <div>
                <strong className="text-slate-900 font-bold uppercase">EL CONTRATISTA (EL PROVEEDOR):</strong> <strong>{vendor.name}</strong>, entidad/persona natural identificada con {vendor.taxId || 'NIT / C.C. Pendiente'}, representada legalmente por <strong>{vendor.legalRepresentative || vendor.contactName || 'Representante Autorizado'}</strong>, con domicilio en {vendor.city || details.city}, teléfono {vendor.phone} y correo {vendor.email}.
              </div>
            </div>

            <div className="flex items-start gap-2 bg-amber-50/70 p-2.5 rounded-xl border border-amber-200">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <strong className="text-slate-900 font-bold uppercase">EL EVENTO NUPCIAL / BENEFICIARIOS:</strong> Los servicios aquí contratados se destinan exclusivamente a la ejecución técnica y logística de la celebración matrimonial de los señores <strong>{details.coupleName1}</strong> y <strong>{details.coupleName2}</strong>, a llevarse a cabo en <strong>{details.venueName}</strong> ({details.venueAddress || details.city}), el día <strong>{details.weddingDate}</strong> a partir de las <strong>{details.weddingTime} horas</strong>.
              </div>
            </div>
          </div>

          {/* Legal Clauses Content */}
          <div className="space-y-5 text-xs text-slate-700 leading-relaxed text-justify">
            
            {/* Cláusula 1 */}
            <div>
              <h3 className="font-bold text-slate-900 uppercase text-xs tracking-wider mb-1">
                CLÁUSULA PRIMERA: OBJETO Y CONCEPTO TÉCNICO DEL SERVICIO
              </h3>
              <p>
                EL CONTRATISTA se obliga para con EL CONTRATANTE (INFINITY WEDDING PLANNER S.A.S.) a prestar y suministrar bajo su exclusiva responsabilidad profesional los servicios especializados correspondientes al rubro de <strong>{vendor.category}</strong>. El alcance técnico contratado comprende:
              </p>
              <div className="mt-2 p-3 bg-amber-50/60 rounded-xl border border-amber-200/70 text-slate-900 font-medium">
                {vendor.technicalConcept || 'Prestación de servicios profesionales de acuerdo con la ficha técnica y estándares de calidad coordinados con la dirección de Infinity Wedding Planner.'}
              </div>
            </div>

            {/* Cláusula 2 */}
            <div>
              <h3 className="font-bold text-slate-900 uppercase text-xs tracking-wider mb-1">
                CLÁUSULA SEGUNDA: CRONOGRAMA, ENTREGABLES Y HORARIOS DEL DÍA D
              </h3>
              <p>
                EL CONTRATISTA acatará de manera estricta las instrucciones y el Minutero Oficial del Día D diseñado y supervisado por la Dirección de Infinity Wedding Planner.
                {vendor.deliverables ? (
                  <span className="block mt-1 font-medium text-slate-900 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                    {vendor.deliverables}
                  </span>
                ) : (
                  <span> Los horarios de montaje técnico deberán culminar con un mínimo de dos (2) horas de antelación al inicio del evento. El desmontaje se efectuará inmediatamente concluida la fiesta sin ocasionar traumatismos ni daños a las instalaciones.</span>
                )}
              </p>
            </div>

            {/* Cláusula 3 */}
            <div>
              <h3 className="font-bold text-slate-900 uppercase text-xs tracking-wider mb-1">
                CLÁUSULA TERCERA: VALOR TOTAL, PLAN DE PAGOS Y RECIBOS DE CAJA
              </h3>
              <p>
                El valor total pactado entre INFINITY WEDDING PLANNER S.A.S. y EL CONTRATISTA por la totalidad de los servicios contratados es de:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-2 text-center">
                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                  <span className="text-[10px] text-slate-500 block uppercase font-bold">Valor Total Pactado</span>
                  <span className="text-sm font-bold text-slate-900">{formatCurrency(vendor.priceQuote, details.currency)}</span>
                </div>
                <div className="bg-emerald-50 p-2.5 rounded-xl border border-emerald-200">
                  <span className="text-[10px] text-emerald-700 block uppercase font-bold">Anticipo Recibido / Facturado</span>
                  <span className="text-sm font-bold text-emerald-700">{formatCurrency(vendor.depositPaid, details.currency)}</span>
                </div>
                <div className="bg-amber-50 p-2.5 rounded-xl border border-amber-200">
                  <span className="text-[10px] text-amber-700 block uppercase font-bold">Saldo Pendiente de Pago</span>
                  <span className="text-sm font-bold text-amber-700">{formatCurrency(Math.max(0, vendor.priceQuote - vendor.depositPaid), details.currency)}</span>
                </div>
              </div>
              <p className="mt-1">
                <strong>Condición de desembolso:</strong> {vendor.paymentTerms || '50% como anticipo para reserva irrevocable de fecha y el saldo liquidable antes de la ejecución del evento.'} 
                {vendor.paymentDueDate && ` (Fecha límite de liquidación: ${vendor.paymentDueDate}).`}
                Cada abono o anticipo será respaldado por el correspondiente Recibo de Caja Oficial emitido por la administración de Infinity.
              </p>
            </div>

            {/* Cláusula 4 */}
            <div>
              <h3 className="font-bold text-slate-900 uppercase text-xs tracking-wider mb-1">
                CLÁUSULA CUARTA: CUSTODIA DOCUMENTAL Y EXPEDIENTE EN GOOGLE DRIVE CORPORATIVO
              </h3>
              <p>
                El presente contrato, sus pólizas, recibos de caja y anexos técnicos hacen parte del expediente digital corporativo de <strong>INFINITY WEDDING PLANNER S.A.S.</strong>, custodiado en su repositorio oficial de Google Drive institucional ({details.corporateDriveEmail || 'gerencia@infinityweddingcartagena.com'}). Infinity Wedding Planner es la entidad autorizada para expedir copias o certificaciones a las partes o a los contrayentes según corresponda.
              </p>
            </div>

            {/* Cláusula 5 */}
            <div>
              <h3 className="font-bold text-slate-900 uppercase text-xs tracking-wider mb-1">
                CLÁUSULA QUINTA: ESTÁNDARES DE CALIDAD, PROTOCOLO Y SEGURIDAD SOCIAL
              </h3>
              <p>
                EL CONTRATISTA garantiza que todo el personal a su cargo estará debidamente afiliado al Sistema General de Seguridad Social Integral (ARL, EPS, Pensión), portará uniforme impecable y formal acorde al código de vestimenta de la boda ({details.dressCode}), y mantendrá una conducta intachable y respetuosa durante toda la jornada.
              </p>
            </div>

            {/* Cláusula 6 */}
            <div>
              <h3 className="font-bold text-slate-900 uppercase text-xs tracking-wider mb-1">
                CLÁUSULA SEXTA: CANCELACIÓN Y CONFIDENCIALIDAD
              </h3>
              <p>
                {vendor.cancellationPolicy || 'Cualquier modificación de fecha o contingencia de fuerza mayor será coordinada conjuntamente entre las gerencias de ambas partes sin sobrecostos injustificados. Ambas partes guardarán reserva y estricta confidencialidad comercial sobre los montos y términos aquí pactados.'}
              </p>
            </div>
          </div>

          {/* Legal Signatures Section (ONLY BETWEEN PROVEEDOR AND INFINITY WEDDING PLANNER S.A.S.) */}
          <div className="mt-10 pt-6 border-t-2 border-slate-900">
            <div className="text-center mb-6">
              <p className="text-[11px] text-slate-500 italic">
                En constancia de lo acordado, se suscribe el presente contrato comercial de prestación de servicios entre el Proveedor y la Empresa Organizadora.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              
              {/* Signature Box 1: EL PROVEEDOR */}
              <div className="border border-slate-300 rounded-2xl p-4 bg-slate-50/60 flex flex-col justify-between min-h-[170px]">
                <div>
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-2">
                    POR EL PROVEEDOR / CONTRATISTA
                  </span>
                  
                  {vendor.contractSignatureData ? (
                    <div className="h-20 flex items-center justify-center my-1 bg-white rounded-xl border border-slate-200">
                      <img 
                        src={vendor.contractSignatureData} 
                        alt="Firma Proveedor" 
                        className="max-h-16 max-w-full object-contain"
                      />
                    </div>
                  ) : (
                    <div className="h-20 flex flex-col items-center justify-center border border-dashed border-slate-300 rounded-xl bg-white my-1">
                      <p className="text-[11px] text-slate-400">Sin firma del proveedor</p>
                      <button
                        type="button"
                        onClick={() => setActiveSigningParty('vendor')}
                        className="mt-1 inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 hover:text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200 print:hidden cursor-pointer"
                      >
                        <PenTool className="w-3 h-3" /> Firmar como Proveedor
                      </button>
                    </div>
                  )}
                </div>

                <div className="pt-2 border-t border-slate-300 text-xs">
                  <p className="font-bold text-slate-900">{vendor.legalRepresentative || vendor.contactName || vendor.name}</p>
                  <p className="text-[11px] text-slate-600">{vendor.taxId || 'NIT / C.C. Identificación'}</p>
                  <p className="text-[10px] text-slate-400 font-semibold">{vendor.name}</p>
                </div>
              </div>

              {/* Signature Box 2: INFINITY WEDDING PLANNER S.A.S. */}
              <div className="border border-slate-300 rounded-2xl p-4 bg-slate-50/60 flex flex-col justify-between min-h-[170px]">
                <div>
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-2">
                    POR EL CONTRATANTE (INFINITY WEDDING PLANNER S.A.S.)
                  </span>
                  
                  {vendor.plannerSignatureData ? (
                    <div className="h-20 flex items-center justify-center my-1 bg-white rounded-xl border border-slate-200">
                      <img 
                        src={vendor.plannerSignatureData} 
                        alt="Firma Infinity Gerencia" 
                        className="max-h-16 max-w-full object-contain"
                      />
                    </div>
                  ) : (
                    <div className="h-20 flex flex-col items-center justify-center border border-dashed border-slate-300 rounded-xl bg-white my-1">
                      <p className="text-[11px] text-slate-400">Sin firma de Gerencia Infinity</p>
                      <button
                        type="button"
                        onClick={() => setActiveSigningParty('planner')}
                        className="mt-1 inline-flex items-center gap-1 text-[10px] font-bold text-amber-800 hover:text-amber-900 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200 print:hidden cursor-pointer"
                      >
                        <PenTool className="w-3 h-3" /> Firmar como Gerencia Infinity
                      </button>
                    </div>
                  )}
                </div>

                <div className="pt-2 border-t border-slate-300 text-xs">
                  <p className="font-bold text-slate-900">{details.plannerRepresentative || 'Carolina Restrepo Montoya'}</p>
                  <p className="text-[11px] text-slate-600">Representante Legal / Gerencia</p>
                  <p className="text-[10px] text-amber-700 font-semibold">{details.plannerCompanyName || 'Infinity Wedding Planner & Events S.A.S.'}</p>
                </div>
              </div>

            </div>

            {/* Document Footer */}
            <div className="mt-8 text-center text-[10px] text-slate-400 print:block">
              Expediente Corporativo Custodiado &bull; Google Drive Infinity: 02_Contratos_Proveedores/{contractNumber}_{vendor.name.replace(/\s+/g, '_')}.pdf
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
