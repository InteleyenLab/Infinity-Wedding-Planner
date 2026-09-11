import React, { useState } from 'react';
import { 
  Receipt, 
  Printer, 
  Plus, 
  Trash2, 
  CheckCircle, 
  ExternalLink, 
  CreditCard, 
  DollarSign, 
  Calendar,
  X,
  FileCheck
} from 'lucide-react';
import { Vendor, WeddingDetails, VendorPaymentReceipt, PaymentMethod } from '../types';
import { formatCurrency } from '../utils/currency';

interface PaymentReceiptModalProps {
  vendor: Vendor;
  details: WeddingDetails;
  onUpdateVendor: (updated: Vendor) => void;
  onClose: () => void;
}

export const PaymentReceiptModal: React.FC<PaymentReceiptModalProps> = ({
  vendor,
  details,
  onUpdateVendor,
  onClose
}) => {
  const [selectedReceipt, setSelectedReceipt] = useState<VendorPaymentReceipt | null>(
    vendor.payments && vendor.payments.length > 0 ? vendor.payments[0] : null
  );

  const [isAddingPayment, setIsAddingPayment] = useState(false);

  const nextReceiptNumber = `REC-${String((vendor.payments?.length || 0) + 1).padStart(3, '0')}`;

  const [newReceiptForm, setNewReceiptForm] = useState<{
    amount: number;
    concept: string;
    date: string;
    paymentMethod: PaymentMethod;
    referenceNumber: string;
    notes: string;
  }>({
    amount: Math.max(0, vendor.priceQuote - vendor.depositPaid),
    concept: `Abono a contrato de ${vendor.category}`,
    date: new Date().toISOString().split('T')[0],
    paymentMethod: 'Transferencia Bancaria',
    referenceNumber: '',
    notes: ''
  });

  const handleCreatePayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (newReceiptForm.amount <= 0) return;

    const receipt: VendorPaymentReceipt = {
      id: `rec-${Date.now()}`,
      receiptNumber: nextReceiptNumber,
      date: newReceiptForm.date,
      amount: newReceiptForm.amount,
      concept: newReceiptForm.concept,
      paymentMethod: newReceiptForm.paymentMethod,
      referenceNumber: newReceiptForm.referenceNumber,
      notes: newReceiptForm.notes,
      receivedBy: vendor.contactName || vendor.name
    };

    const updatedPayments = [...(vendor.payments || []), receipt];
    const newTotalDeposit = updatedPayments.reduce((acc, p) => acc + p.amount, 0);

    const updatedVendor: Vendor = {
      ...vendor,
      payments: updatedPayments,
      depositPaid: newTotalDeposit,
      isBooked: true
    };

    onUpdateVendor(updatedVendor);
    setSelectedReceipt(receipt);
    setIsAddingPayment(false);
  };

  const handleDeleteReceipt = (receiptId: string) => {
    if (!window.confirm('¿Seguro que deseas eliminar este recibo de pago?')) return;
    const updatedPayments = (vendor.payments || []).filter(p => p.id !== receiptId);
    const newTotalDeposit = updatedPayments.reduce((acc, p) => acc + p.amount, 0);

    const updatedVendor: Vendor = {
      ...vendor,
      payments: updatedPayments,
      depositPaid: newTotalDeposit
    };

    onUpdateVendor(updatedVendor);
    if (selectedReceipt?.id === receiptId) {
      setSelectedReceipt(updatedPayments[0] || null);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const totalPaid = (vendor.payments || []).reduce((sum, p) => sum + p.amount, 0);
  const remainingBalance = Math.max(0, vendor.priceQuote - totalPaid);

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 print:p-0 print:bg-white print:static"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div 
        onClick={(e) => e.stopPropagation()}
        className="relative bg-slate-100 rounded-2xl w-full max-w-4xl shadow-2xl overflow-hidden my-auto print:shadow-none print:border-none print:w-full print:max-w-none print:bg-white print:rounded-none animate-in zoom-in-95 duration-150"
      >
        
        {/* Top Control Bar (Hidden on print) */}
        <div className="sticky top-0 z-20 bg-slate-900 text-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 print:hidden border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
              <Receipt className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white">
                Gestión de Recibos & Comprobantes de Pago
              </h3>
              <p className="text-xs text-slate-400">
                Proveedor: <strong className="text-emerald-400">{vendor.name}</strong> &bull; Total Contratado: {formatCurrency(vendor.priceQuote, details.currency)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {!isAddingPayment && (
              <button
                type="button"
                onClick={() => setIsAddingPayment(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                Registrar Nuevo Abono
              </button>
            )}

            {selectedReceipt && !isAddingPayment && (
              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Imprimir Recibo</span>
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors ml-2"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
          
          {/* Left Column: Receipts List & Summary (Hidden on Print) */}
          <div className="lg:col-span-4 p-5 bg-white border-r border-slate-200 print:hidden space-y-4">
            
            {/* Financial Summary Widget */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
              <div className="flex justify-between text-xs text-slate-600">
                <span>Costo Total:</span>
                <span className="font-semibold text-slate-900">{formatCurrency(vendor.priceQuote, details.currency)}</span>
              </div>
              <div className="flex justify-between text-xs text-emerald-700">
                <span>Total Abonado:</span>
                <span className="font-bold">{formatCurrency(totalPaid, details.currency)}</span>
              </div>
              <div className="flex justify-between text-xs text-amber-700 pt-2 border-t border-slate-200">
                <span>Saldo Pendiente:</span>
                <span className="font-bold">{formatCurrency(remainingBalance, details.currency)}</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden mt-1">
                <div 
                  className="bg-emerald-500 h-full rounded-full transition-all"
                  style={{ width: `${Math.min(100, vendor.priceQuote > 0 ? (totalPaid / vendor.priceQuote) * 100 : 0)}%` }}
                />
              </div>
            </div>

            {/* List of generated receipts */}
            <div>
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center justify-between">
                <span>Historial de Comprobantes</span>
                <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-mono">
                  {vendor.payments?.length || 0}
                </span>
              </h4>

              {(!vendor.payments || vendor.payments.length === 0) ? (
                <div className="text-center py-8 px-4 bg-slate-50 rounded-xl border border-dashed border-slate-300">
                  <Receipt className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                  <p className="text-xs text-slate-500 font-medium">No hay recibos generados aún</p>
                  <button
                    type="button"
                    onClick={() => setIsAddingPayment(true)}
                    className="mt-3 inline-flex items-center gap-1 text-xs text-emerald-600 font-semibold hover:underline"
                  >
                    <Plus className="w-3 h-3" /> Registrar primer anticipo
                  </button>
                </div>
              ) : (
                <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                  {vendor.payments.map((p) => {
                    const isSelected = selectedReceipt?.id === p.id && !isAddingPayment;
                    return (
                      <div
                        key={p.id}
                        onClick={() => {
                          setSelectedReceipt(p);
                          setIsAddingPayment(false);
                        }}
                        className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                          isSelected 
                            ? 'bg-emerald-50/80 border-emerald-300 shadow-sm' 
                            : 'bg-white hover:bg-slate-50 border-slate-200'
                        }`}
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs font-bold text-slate-800">
                              {p.receiptNumber}
                            </span>
                            <span className="text-[10px] text-slate-400">
                              {p.date}
                            </span>
                          </div>
                          <p className="text-xs font-semibold text-emerald-700 truncate mt-0.5">
                            {formatCurrency(p.amount, details.currency)}
                          </p>
                          <p className="text-[11px] text-slate-500 truncate">{p.concept}</p>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteReceipt(p.id);
                          }}
                          className="p-1 text-slate-400 hover:text-rose-600 rounded"
                          title="Eliminar comprobante"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

          </div>

          {/* Right Column: Add Payment Form OR Printable Official Receipt */}
          <div className="lg:col-span-8 p-6 print:p-0 print:col-span-12">
            
            {isAddingPayment ? (
              /* Add Payment Form */
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                      <CreditCard className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">Registrar Nuevo Anticipo / Abono</h4>
                      <p className="text-xs text-slate-500">Generará automáticamente el recibo oficial {nextReceiptNumber}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsAddingPayment(false)}
                    className="text-xs text-slate-400 hover:text-slate-600"
                  >
                    Cancelar
                  </button>
                </div>

                <form onSubmit={handleCreatePayment} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Monto del Abono ({details.currency}) *
                      </label>
                      <div className="relative">
                        <input
                          type="number"
                          required
                          min={1}
                          value={newReceiptForm.amount}
                          onChange={(e) => setNewReceiptForm(prev => ({ ...prev, amount: Number(e.target.value) }))}
                          className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-sm font-bold text-slate-900 focus:bg-white focus:ring-2 focus:ring-emerald-500"
                        />
                      </div>
                      <p className="text-[11px] text-slate-400 mt-1">
                        Saldo actual pendiente: {formatCurrency(remainingBalance, details.currency)}
                      </p>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Fecha del Pago *
                      </label>
                      <input
                        type="date"
                        required
                        value={newReceiptForm.date}
                        onChange={(e) => setNewReceiptForm(prev => ({ ...prev, date: e.target.value }))}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-800 focus:bg-white focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Concepto del Comprobante *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ej. Anticipo 50% de reserva de locación"
                      value={newReceiptForm.concept}
                      onChange={(e) => setNewReceiptForm(prev => ({ ...prev, concept: e.target.value }))}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-800 focus:bg-white focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Método de Pago *
                      </label>
                      <select
                        value={newReceiptForm.paymentMethod}
                        onChange={(e) => setNewReceiptForm(prev => ({ ...prev, paymentMethod: e.target.value as PaymentMethod }))}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-800 focus:bg-white focus:ring-2 focus:ring-emerald-500"
                      >
                        <option value="Transferencia Bancaria">Transferencia Bancaria</option>
                        <option value="PSE / Nequi / Daviplata">PSE / Nequi / Daviplata</option>
                        <option value="Consignación">Consignación Bancaria</option>
                        <option value="Tarjeta de Crédito / Débito">Tarjeta de Crédito / Débito</option>
                        <option value="Efectivo">Efectivo</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        No. de Referencia / Comprobante
                      </label>
                      <input
                        type="text"
                        placeholder="Ej. TX-990142 / Bancolombia"
                        value={newReceiptForm.referenceNumber}
                        onChange={(e) => setNewReceiptForm(prev => ({ ...prev, referenceNumber: e.target.value }))}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-800 focus:bg-white focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Notas Internas / Observaciones
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Observaciones de auditoría o soporte adjunto en Drive..."
                      value={newReceiptForm.notes}
                      onChange={(e) => setNewReceiptForm(prev => ({ ...prev, notes: e.target.value }))}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-800 focus:bg-white focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div className="flex justify-end gap-3 pt-3">
                    <button
                      type="button"
                      onClick={() => setIsAddingPayment(false)}
                      className="px-4 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 border border-slate-200 rounded-xl"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-sm transition-all"
                    >
                      Guardar y Generar Recibo
                    </button>
                  </div>
                </form>
              </div>
            ) : selectedReceipt ? (
              /* Printable Official Receipt View */
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm print:shadow-none print:border-none print:p-6 text-slate-900 text-xs font-sans">
                
                {/* Receipt Header */}
                <div className="border-b-2 border-slate-900 pb-4 mb-6 flex justify-between items-start">
                  <div>
                    <h2 className="text-base font-serif font-black tracking-wider text-slate-900 uppercase">
                      {details.plannerCompanyName || 'Infinity Wedding Planner & Events S.A.S.'}
                    </h2>
                    <p className="text-[11px] text-slate-500">
                      {details.plannerTaxId || 'NIT 901.458.732-4'} &bull; Cartagena de Indias, Colombia &bull; {details.corporateDriveEmail || 'gerencia@infinityweddingcartagena.com'}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="inline-block bg-slate-900 text-white font-mono font-bold text-xs px-3 py-1 rounded">
                      RECIBO DE CAJA {selectedReceipt.receiptNumber}
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1.5">
                      Fecha: <strong>{selectedReceipt.date}</strong>
                    </p>
                  </div>
                </div>

                {/* Amount Big Banner */}
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 mb-6 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-emerald-800 font-bold uppercase tracking-wider block">
                      VALOR DEL ABONO / PAGO
                    </span>
                    <span className="text-xl sm:text-2xl font-bold text-emerald-800">
                      {formatCurrency(selectedReceipt.amount, details.currency)}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-emerald-700 bg-emerald-100/80 px-2 py-1 rounded-full font-semibold border border-emerald-300">
                      PAGADO &bull; {selectedReceipt.paymentMethod}
                    </span>
                  </div>
                </div>

                {/* Transaction Data Table */}
                <div className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-200 mb-6">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <span className="text-slate-500">Por cuenta de:</span>
                    <span className="sm:col-span-2 font-bold text-slate-900">
                      Boda {details.coupleName1} & {details.coupleName2} ({details.weddingDate})
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <span className="text-slate-500">Beneficiario / Proveedor:</span>
                    <span className="sm:col-span-2 font-bold text-slate-900">
                      {vendor.name} {vendor.taxId ? `(${vendor.taxId})` : ''}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <span className="text-slate-500">Concepto del Pago:</span>
                    <span className="sm:col-span-2 text-slate-900">
                      {selectedReceipt.concept}
                    </span>
                  </div>
                  {selectedReceipt.referenceNumber && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <span className="text-slate-500">Referencia de Transacción:</span>
                      <span className="sm:col-span-2 font-mono text-slate-800">
                        {selectedReceipt.referenceNumber}
                      </span>
                    </div>
                  )}
                </div>

                {/* Contract Balance Tracking */}
                <div className="border border-slate-200 rounded-xl p-3 mb-6 bg-white">
                  <h5 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">
                    Estado de Cuenta con el Proveedor
                  </h5>
                  <div className="grid grid-cols-3 gap-2 text-center text-xs">
                    <div className="p-2 bg-slate-50 rounded-lg">
                      <span className="text-[10px] text-slate-400 block">Total Contratado</span>
                      <strong className="text-slate-800">{formatCurrency(vendor.priceQuote, details.currency)}</strong>
                    </div>
                    <div className="p-2 bg-emerald-50 rounded-lg">
                      <span className="text-[10px] text-emerald-600 block">Total Acumulado Pagado</span>
                      <strong className="text-emerald-700">{formatCurrency(totalPaid, details.currency)}</strong>
                    </div>
                    <div className="p-2 bg-amber-50 rounded-lg">
                      <span className="text-[10px] text-amber-600 block">Saldo Restante</span>
                      <strong className="text-amber-700">{formatCurrency(remainingBalance, details.currency)}</strong>
                    </div>
                  </div>
                </div>

                {/* Signatures */}
                <div className="grid grid-cols-2 gap-6 pt-6 border-t border-slate-200 text-center">
                  <div>
                    <div className="w-32 h-0.5 bg-slate-400 mx-auto mb-2 mt-6" />
                    <p className="font-bold text-slate-800">{details.plannerRepresentative || 'Carolina Restrepo - Gerencia'}</p>
                    <p className="text-[10px] text-slate-400">Por Infinity Wedding Planner S.A.S.</p>
                  </div>
                  <div>
                    <div className="w-32 h-0.5 bg-slate-400 mx-auto mb-2 mt-6" />
                    <p className="font-bold text-slate-800">{selectedReceipt.receivedBy || vendor.contactName || vendor.name}</p>
                    <p className="text-[10px] text-slate-400">Recibido Conforme / Proveedor</p>
                  </div>
                </div>

                {/* Receipt Footer */}
                <div className="mt-8 text-center text-[10px] text-slate-400">
                  Documento soporte contable &bull; Archivo: 03_Recibos_y_Anticipos/{selectedReceipt.receiptNumber}_{vendor.name.replace(/\s+/g, '_')}.pdf
                </div>

              </div>
            ) : null}

          </div>

        </div>

      </div>
    </div>
  );
};
