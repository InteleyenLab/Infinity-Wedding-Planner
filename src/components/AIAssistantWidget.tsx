import React, { useState, useRef, useEffect } from 'react';
import { 
  Sparkles, 
  X, 
  Send, 
  Copy, 
  Check, 
  RotateCcw, 
  Bot, 
  User, 
  Clock, 
  Wine, 
  Users, 
  MessageCircle, 
  HelpCircle 
} from 'lucide-react';
import { WeddingDetails, Guest, TableItem, BudgetItem, WeddingFullData } from '../types';
import { initialWeddingDetails } from '../data/initialData';

interface AIAssistantWidgetProps {
  details?: WeddingDetails;
  weddingContext?: WeddingFullData;
  guests?: Guest[];
  tables?: TableItem[];
  budget?: BudgetItem[];
  isOpen?: boolean;
  onToggle?: () => void;
  isOpenDirectly?: boolean;
  onCloseDirectly?: () => void;
  onClose?: () => void;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}

export const AIAssistantWidget: React.FC<AIAssistantWidgetProps> = ({
  details: propDetails,
  weddingContext,
  guests: propGuests,
  tables: propTables,
  budget: propBudget,
  isOpen: propIsOpen,
  onToggle,
  isOpenDirectly,
  onCloseDirectly,
  onClose
}) => {
  const details = propDetails || weddingContext?.details || initialWeddingDetails;
  const guests = propGuests || weddingContext?.guests || [];
  const tables = propTables || weddingContext?.tables || [];
  const budget = propBudget || weddingContext?.budget || [];

  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const isOpen = propIsOpen !== undefined ? propIsOpen : (isOpenDirectly !== undefined ? isOpenDirectly : internalIsOpen);

  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  
  const coupleLabel = `${details?.coupleName1 || 'Valentina'} y ${details?.coupleName2 || 'Alejandro'}`;

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-msg',
      sender: 'ai',
      text: `¡Hola! Soy tu Asistente IA para la boda de ${coupleLabel} en Cartagena. ¿En qué te puedo ayudar hoy?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClose = () => {
    if (onClose) onClose();
    if (onToggle) onToggle();
    if (onCloseDirectly) onCloseDirectly();
    setInternalIsOpen(false);
  };

  const handleOpen = () => {
    if (onToggle) onToggle();
    setInternalIsOpen(true);
  };

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
        inputRef.current?.focus();
      }, 150);
    }
  }, [isOpen, messages]);

  const quickPrompts = [
    { label: 'Minutero y tiempos', prompt: 'Sugiéreme un cronograma minuto a minuto ideal para una boda al atardecer en Cartagena', icon: Clock },
    { label: 'Calcular licor y barra', prompt: 'Calcula la cantidad de botellas de licor, vino y cerveza para 90 invitados adultos', icon: Wine },
    { label: 'Distribución de mesas', prompt: '¿Cómo ubicar adecuadamente a los invitados y familias para que todos disfruten la fiesta?', icon: Users },
    { label: 'Mensaje RSVP WhatsApp', prompt: 'Redacta un mensaje cálido y elegante para recordar la confirmación de asistencia por WhatsApp', icon: MessageCircle }
  ];

  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend || inputMessage).trim();
    if (!query || loading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputMessage('');
    setLoading(true);

    try {
      const response = await fetch('/api/gemini', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          context: {
            details,
            guestCount: guests.length,
            tableCount: tables.length,
            totalBudget: details.totalBudgetGoal,
            city: details.city || 'Cartagena de Indias',
            venue: details.venueName || 'Hotel Las Américas'
          }
        })
      });

      const data = await response.json();
      const aiText = data.text || (data.success && data.text) || 'No se pudo procesar la respuesta en este momento.';

      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: aiText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, aiMsg]);
    } catch (err) {
      // Offline fallback
      const fallbackMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: `✨ Recomendación para la boda de ${details.coupleName1 || 'los novios'} y ${details.coupleName2 || ''}:
• Para el atardecer caribeño en ${details.venueName || 'Cartagena'}, se recomienda iniciar la ceremonia a las 17:15.
• Cóctel sunset con música en vivo de 18:00 a 19:30.
• Entrada a cena de gala y brindis a las 20:00.
• Apertura de pista y fiesta a las 21:00.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, fallbackMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleCopyText = (msgId: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(msgId);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: 'welcome-msg-reset',
        sender: 'ai',
        text: `¡Chat reiniciado! ¿Qué deseas consultar para la boda de ${coupleLabel}?`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  return (
    <>
      {/* Floating Button */}
      {!isOpen && (
        <button
          id="btn-floating-ai-assistant"
          type="button"
          onClick={handleOpen}
          className="fixed bottom-6 right-6 z-40 group flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#241C16] text-[#FAF6F0] border-2 border-[#A07038] shadow-2xl hover:scale-105 hover:bg-[#1D1611] transition-all duration-200 cursor-pointer"
          title="Abrir Asistente IA"
        >
          <div className="w-7 h-7 rounded-full bg-[#A07038] flex items-center justify-center text-white shadow-xs">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span className="text-xs font-bold tracking-wide text-[#FAF6F0] pr-1">
            Asistente IA
          </span>
          <span className="w-2 h-2 rounded-full bg-[#D9A86C] animate-pulse"></span>
        </button>
      )}

      {/* Floating Chat Modal (with backdrop click to close) */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-end sm:items-center justify-end sm:justify-end sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              handleClose();
            }
          }}
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:w-[440px] h-[85vh] sm:h-[580px] bg-[#FAF6F0] text-[#2E241E] rounded-t-3xl sm:rounded-3xl border-2 border-[#A07038] shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-6 duration-200"
          >
            {/* Header */}
            <div className="bg-[#241C16] text-[#FAF6F0] px-4 py-3.5 border-b border-[#3D2E20] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#A07038] flex items-center justify-center text-white">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#FAF6F0] leading-tight">
                    Asistente IA Nupcial
                  </h3>
                  <p className="text-[10px] text-[#D9A86C]">
                    {details.coupleName1} & {details.coupleName2} • Cartagena
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleClearChat}
                  className="p-1.5 rounded-lg text-[#B3A090] hover:text-white hover:bg-[#3D2E20] transition-colors cursor-pointer"
                  title="Reiniciar conversación"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={handleClose}
                  className="p-1.5 rounded-lg text-[#B3A090] hover:text-white hover:bg-[#3D2E20] transition-colors cursor-pointer"
                  title="Cerrar"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Quick Suggestions Chips */}
            <div className="px-3 py-2 bg-[#F2E8DC] border-b border-[#E6DCce] flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {quickPrompts.map((qp, idx) => {
                const Icon = qp.icon;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSendMessage(qp.prompt)}
                    disabled={loading}
                    className="shrink-0 flex items-center gap-1 px-2.5 py-1 rounded-full bg-white hover:bg-[#A07038] hover:text-white border border-[#D6C4B0] text-[11px] font-medium text-[#5C4838] shadow-2xs transition-all cursor-pointer whitespace-nowrap"
                  >
                    <Icon className="w-3 h-3 text-[#A07038] group-hover:text-white" />
                    <span>{qp.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Messages Thread */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
              {messages.map((msg) => {
                const isAI = msg.sender === 'ai';

                return (
                  <div
                    key={msg.id}
                    className={`flex items-start gap-2 ${isAI ? 'justify-start' : 'justify-end'}`}
                  >
                    {isAI && (
                      <div className="w-6 h-6 rounded-full bg-[#A07038] text-white flex items-center justify-center text-[10px] shrink-0 mt-0.5">
                        <Sparkles className="w-3 h-3" />
                      </div>
                    )}

                    <div
                      className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs shadow-2xs ${
                        isAI
                          ? 'bg-white text-[#2E241E] border border-[#E6DCce]'
                          : 'bg-[#241C16] text-[#FAF6F0]'
                      }`}
                    >
                      <div className="whitespace-pre-wrap leading-relaxed">
                        {msg.text}
                      </div>

                      <div className="flex items-center justify-between mt-1.5 pt-1 border-t border-black/5 text-[9px] text-stone-400">
                        <span>{msg.timestamp}</span>

                        {isAI && (
                          <button
                            type="button"
                            onClick={() => handleCopyText(msg.id, msg.text)}
                            className="flex items-center gap-1 text-[#A07038] hover:text-[#8C5E2E] font-semibold cursor-pointer ml-2"
                            title="Copiar texto"
                          >
                            {copiedId === msg.id ? (
                              <>
                                <Check className="w-2.5 h-2.5 text-emerald-600" />
                                <span className="text-emerald-600">Copiado</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-2.5 h-2.5" />
                                <span>Copiar</span>
                              </>
                            )}
                          </button>
                        )}
                      </div>
                    </div>

                    {!isAI && (
                      <div className="w-6 h-6 rounded-full bg-[#241C16] text-[#FAF6F0] flex items-center justify-center text-[10px] shrink-0 mt-0.5">
                        <User className="w-3 h-3 text-[#D9A86C]" />
                      </div>
                    )}
                  </div>
                );
              })}

              {loading && (
                <div className="flex items-center gap-2 text-xs text-[#8C5E2E] italic bg-white/70 p-2.5 rounded-2xl border border-[#E6DCce] w-fit">
                  <Sparkles className="w-3.5 h-3.5 animate-spin text-[#A07038]" />
                  <span>Elaborando respuesta nupcial...</span>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="p-3 bg-white border-t border-[#D6C4B0] flex items-center gap-2"
            >
              <input
                ref={inputRef}
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Escribe tu consulta sobre la boda..."
                className="flex-1 px-3.5 py-2 text-xs rounded-xl border border-[#D6C4B0] bg-[#FAF6F0] text-[#2E241E] focus:outline-hidden focus:border-[#A07038] placeholder:text-stone-400"
              />

              <button
                type="submit"
                disabled={!inputMessage.trim() || loading}
                className="p-2 rounded-xl bg-[#A07038] hover:bg-[#8C5E2E] disabled:opacity-40 text-white shadow-xs transition-all cursor-pointer"
                title="Enviar mensaje"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
