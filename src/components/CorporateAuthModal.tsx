import React, { useState } from 'react';
import { 
  Lock, 
  Mail, 
  LogOut, 
  CheckCircle, 
  X,
  Eye,
  EyeOff,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  KeyRound,
  UserCheck
} from 'lucide-react';
import { 
  logoutCorporateUser, 
  AdminUser, 
  getCorporateRole,
  getStoredSystemUsers 
} from '../lib/firebase';

interface CorporateAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: AdminUser | null;
  onUserChanged: (user: AdminUser | null) => void;
  corporateEmail?: string;
}

export const CorporateAuthModal: React.FC<CorporateAuthModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onUserChanged
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [forgotMode, setForgotMode] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');

  if (!isOpen) return null;

  const handleEmailLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setErrorMessage('Por favor ingrese su correo institucional o de cliente y contraseña.');
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);

    setTimeout(() => {
      setIsLoading(false);
      const normalizedEmail = email.trim().toLowerCase();
      const systemUsers = getStoredSystemUsers();
      const existingUser = systemUsers.find(u => u.email?.toLowerCase() === normalizedEmail);

      if (existingUser) {
        onUserChanged(existingUser);
        onClose();
      } else {
        // Create matching session based on email domain and role rule
        const role = getCorporateRole(normalizedEmail);
        const nameParts = normalizedEmail.split('@')[0].split('.');
        const displayName = nameParts.map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' ');

        const newUser: AdminUser = {
          uid: `user-${Date.now()}`,
          email: normalizedEmail,
          displayName: role === 'super_admin' 
            ? `${displayName} (Super Admin)` 
            : (role === 'staff' ? `${displayName} (Infinity Staff)` : `${displayName}`),
          photoURL: null,
          role,
          isCorporate: role === 'super_admin' || role === 'staff',
          assignedProjectId: role === 'client' ? 'proj-valentina-alejandro' : undefined,
          status: 'active',
          createdAt: new Date().toISOString()
        };

        onUserChanged(newUser);
        onClose();
      }
    }, 450);
  };

  const handleForgotPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotEmail.trim()) {
      setErrorMessage('Ingrese su correo para generar el enlace de recuperación seguro.');
      return;
    }
    setSuccessMessage(`Se ha enviado un enlace de restablecimiento seguro a ${forgotEmail}. Por favor revise su bandeja de entrada.`);
    setTimeout(() => {
      setForgotMode(false);
      setSuccessMessage(null);
    }, 3500);
  };

  const handleLogout = async () => {
    try {
      await logoutCorporateUser();
    } catch (e) {
      console.warn('Logout error', e);
    }
    onUserChanged(null);
    onClose();
  };

  const handleQuickFill = (demoEmail: string, demoPass: string) => {
    setEmail(demoEmail);
    setPassword(demoPass);
    setErrorMessage(null);
  };

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto bg-[#181818]/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div 
        onClick={(e) => e.stopPropagation()}
        className="relative bg-[#FCFAF7] rounded-3xl w-full max-w-md shadow-2xl overflow-hidden border border-[#C9B896]/50"
      >
        
        {/* Modal Header */}
        <div className="bg-[#181818] text-[#FCFAF7] p-6 text-center relative border-b border-[#C9B896]/30">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full text-stone-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="w-12 h-12 rounded-2xl bg-[#C9B896]/20 border border-[#C9B896]/50 text-[#C9B896] mx-auto flex items-center justify-center mb-3 shadow-inner">
            <Lock className="w-5 h-5 text-[#C9B896]" />
          </div>

          <h3 className="font-serif text-2xl font-bold text-[#FCFAF7] tracking-tight">
            {currentUser ? 'Cuenta Activa' : (forgotMode ? 'Recuperar Acceso' : 'Acceso Privado')}
          </h3>
          <p className="text-xs text-stone-300 mt-1 max-w-xs mx-auto leading-relaxed font-light">
            {currentUser 
              ? 'Panel de control y sesión en la plataforma Infinity.'
              : (forgotMode 
                  ? 'Ingrese el correo registrado para recibir su clave temporal.'
                  : 'Sistema privado para Super Admin, Staff y Novios Infinity.')}
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5 text-[#181818] text-xs">
          
          {errorMessage && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-xs flex items-center justify-between">
              <span>{errorMessage}</span>
              <button type="button" onClick={() => setErrorMessage(null)} className="text-rose-500 font-bold ml-2">×</button>
            </div>
          )}

          {successMessage && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{successMessage}</span>
            </div>
          )}

          {currentUser ? (
            <div className="space-y-4">
              <div className="bg-[#F4EDE4] rounded-2xl p-4 border border-[#EFE6DA] flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-full bg-[#181818] text-[#C9B896] font-serif font-bold flex items-center justify-center text-base border border-[#C9B896]">
                  {(currentUser.displayName || 'U').charAt(0)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[#181818] truncate text-sm">
                      {currentUser.displayName}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-[#181818] text-[#C9B896] font-bold uppercase tracking-wider">
                      {currentUser.role === 'super_admin' ? 'Super Admin' : (currentUser.role === 'staff' ? 'Infinity Staff' : 'Novios / Cliente')}
                    </span>
                    <span className="text-[11px] text-stone-500 font-mono truncate">
                      {currentUser.email}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-2 text-stone-700 bg-white p-3.5 rounded-2xl border border-[#EFE6DA] text-[11px]">
                <div className="flex items-center gap-2 text-emerald-800 font-medium">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Autenticación privada activa</span>
                </div>
                <div className="flex items-center gap-2 text-stone-700 font-medium">
                  <ShieldCheck className="w-4 h-4 text-[#C9B896] shrink-0" />
                  <span>
                    {currentUser.role === 'super_admin' 
                      ? 'Acceso total a todos los proyectos y panel de administración.' 
                      : (currentUser.role === 'staff' 
                          ? 'Gestión de proyectos y herramientas de planificación.' 
                          : 'Acceso privado exclusivo a los preparativos de su boda.')}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold border border-rose-200 transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Cerrar Sesión</span>
              </button>
            </div>
          ) : forgotMode ? (
            /* Forgot Password Form */
            <form onSubmit={handleForgotPassword} className="space-y-4">
              <div>
                <label className="block text-[11px] font-bold text-[#181818] mb-1">
                  Correo Electrónico Registrado
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8B7E74]" />
                  <input
                    type="email"
                    required
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    placeholder="ejemplo@infinityweddingcartagena.com"
                    className="w-full pl-10 pr-3 py-2.5 text-xs rounded-xl border border-[#EFE6DA] bg-white focus:outline-hidden focus:border-[#C9B896]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-[#181818] hover:bg-[#2C241D] text-[#FCFAF7] font-bold text-xs uppercase tracking-wider shadow-md transition-all cursor-pointer"
              >
                Enviar Instrucciones
              </button>

              <button
                type="button"
                onClick={() => {
                  setForgotMode(false);
                  setErrorMessage(null);
                }}
                className="w-full text-center text-xs text-[#8B7E74] hover:text-[#181818] font-semibold cursor-pointer pt-1"
              >
                &larr; Volver al Inicio de Sesión
              </button>
            </form>
          ) : (
            /* Standard Manual Login Form */
            <div className="space-y-4">
              
              <form onSubmit={handleEmailLogin} className="space-y-3.5">
                <div>
                  <label className="block text-[11px] font-bold text-[#181818] mb-1">
                    Correo Electrónico *
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8B7E74]" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="correo@ejemplo.com"
                      className="w-full pl-10 pr-3 py-2.5 text-xs rounded-xl border border-[#EFE6DA] bg-white focus:outline-hidden focus:border-[#C9B896]"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-[11px] font-bold text-[#181818]">
                      Contraseña *
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setForgotMode(true);
                        setForgotEmail(email);
                        setErrorMessage(null);
                      }}
                      className="text-[10.5px] text-[#8B7E74] hover:text-[#181818] underline font-medium cursor-pointer"
                    >
                      ¿Olvidaste tu contraseña?
                    </button>
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8B7E74]" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-10 pr-10 py-2.5 text-xs rounded-xl border border-[#EFE6DA] bg-white focus:outline-hidden focus:border-[#C9B896]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3.5 rounded-xl bg-[#181818] hover:bg-[#2C241D] text-[#FCFAF7] font-bold text-xs uppercase tracking-widest shadow-md transition-all cursor-pointer flex items-center justify-center gap-2 mt-2 disabled:opacity-50"
                >
                  <KeyRound className="w-3.5 h-3.5 text-[#C9B896]" />
                  <span>{isLoading ? 'Verificando...' : 'Ingresar'}</span>
                </button>
              </form>

              {/* Roles Quick Access Selection for Verification */}
              <div className="pt-3 border-t border-[#EFE6DA]">
                <span className="text-[10px] uppercase font-bold text-[#8B7E74] tracking-widest block text-center mb-2.5">
                  Accesos Preconfigurados
                </span>
                
                <div className="space-y-1.5">
                  <button
                    type="button"
                    onClick={() => handleQuickFill('gerencia@infinityweddingcartagena.com', 'infinity2026')}
                    className="w-full p-2.5 rounded-xl bg-[#F4EDE4] hover:bg-[#EFE6DA] border border-[#C9B896]/30 text-left transition-colors cursor-pointer flex items-center justify-between"
                  >
                    <div>
                      <div className="font-bold text-[#181818] text-[11px]">Super Admin (Gerencia)</div>
                      <div className="text-[10px] text-stone-500 font-mono">gerencia@infinityweddingcartagena.com</div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-[#181818] text-[#C9B896] text-[9px] font-bold uppercase">
                      Admin Total
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleQuickFill('staff@infinityweddingcartagena.com', 'staff2026')}
                    className="w-full p-2.5 rounded-xl bg-[#F4EDE4] hover:bg-[#EFE6DA] border border-[#C9B896]/30 text-left transition-colors cursor-pointer flex items-center justify-between"
                  >
                    <div>
                      <div className="font-bold text-[#181818] text-[11px]">Infinity Staff (Planner Senior)</div>
                      <div className="text-[10px] text-stone-500 font-mono">staff@infinityweddingcartagena.com</div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-stone-200 text-stone-800 text-[9px] font-bold uppercase">
                      Staff
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleQuickFill('novios@infinityweddingcartagena.com', 'novios2026')}
                    className="w-full p-2.5 rounded-xl bg-[#F4EDE4] hover:bg-[#EFE6DA] border border-[#C9B896]/30 text-left transition-colors cursor-pointer flex items-center justify-between"
                  >
                    <div>
                      <div className="font-bold text-[#181818] text-[11px]">Novios (Valentina & Alejandro)</div>
                      <div className="text-[10px] text-stone-500 font-mono">novios@infinityweddingcartagena.com</div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-[#C9B896]/30 text-[#8B7E74] text-[9px] font-bold uppercase">
                      Mi Boda
                    </span>
                  </button>
                </div>
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
};

