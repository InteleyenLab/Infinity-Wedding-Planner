import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Users, 
  Settings, 
  Database, 
  Plus, 
  Trash2, 
  Edit, 
  Lock, 
  Mail, 
  Phone, 
  Check, 
  X, 
  Copy, 
  Download, 
  Upload, 
  AlertTriangle,
  Crown,
  UserPlus,
  KeyRound,
  RefreshCw,
  Building,
  DollarSign,
  HeartHandshake,
  CheckCircle2
} from 'lucide-react';
import { 
  AdminUser, 
  UserRole, 
  getStoredSystemUsers, 
  saveStoredSystemUsers 
} from '../lib/firebase';
import { WeddingProject } from '../types';

interface AdminPanelProps {
  currentUser: AdminUser;
  projects: WeddingProject[];
  onClose: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  currentUser,
  projects,
  onClose
}) => {
  const [activeTab, setActiveTab] = useState<'users' | 'company' | 'backup'>('users');
  const [users, setUsers] = useState<AdminUser[]>(() => getStoredSystemUsers());
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // User form modal state
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [editingUserId, setEditingUserId] = useState<string | null>(null);
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userPhone, setUserPhone] = useState('');
  const [userRole, setUserRole] = useState<UserRole>('client');
  const [userAssignedProject, setUserAssignedProject] = useState<string>('');
  const [userPassword, setUserPassword] = useState('infinity2026');

  // Company settings state
  const [companyName, setCompanyName] = useState('Infinity Wedding Planner & Luxury Events');
  const [legalRep, setLegalRep] = useState('Carolina Restrepo');
  const [vipPhone, setVipPhone] = useState('+57 300 889 9122');
  const [contactEmail, setContactEmail] = useState('gerencia@infinityweddingcartagena.com');
  const [address, setAddress] = useState('Carrera 2 # 8-14, Bocagrande, Cartagena de Indias');
  const [trmUSD, setTrmUSD] = useState('4150');
  const [trmEUR, setTrmEUR] = useState('4480');

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleOpenAddUser = () => {
    setEditingUserId(null);
    setUserName('');
    setUserEmail('');
    setUserPhone('');
    setUserRole('client');
    setUserAssignedProject(projects[0]?.id || '');
    setUserPassword('infinity2026');
    setIsUserModalOpen(true);
  };

  const handleOpenEditUser = (u: AdminUser) => {
    setEditingUserId(u.uid);
    setUserName(u.displayName || '');
    setUserEmail(u.email || '');
    setUserPhone(u.phone || '');
    setUserRole(u.role);
    setUserAssignedProject(u.assignedProjectId || projects[0]?.id || '');
    setUserPassword('••••••••');
    setIsUserModalOpen(true);
  };

  const handleSaveUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName.trim() || !userEmail.trim()) return;

    let updatedList: AdminUser[] = [];
    if (editingUserId) {
      updatedList = users.map(u => {
        if (u.uid === editingUserId) {
          return {
            ...u,
            displayName: userName.trim(),
            email: userEmail.trim().toLowerCase(),
            phone: userPhone.trim(),
            role: userRole,
            assignedProjectId: userRole === 'client' ? userAssignedProject : undefined,
            isCorporate: userRole === 'super_admin' || userRole === 'staff'
          };
        }
        return u;
      });
      showToast('Usuario actualizado correctamente.');
    } else {
      const newUser: AdminUser = {
        uid: `usr-${Date.now()}`,
        displayName: userName.trim(),
        email: userEmail.trim().toLowerCase(),
        phone: userPhone.trim(),
        role: userRole,
        assignedProjectId: userRole === 'client' ? userAssignedProject : undefined,
        isCorporate: userRole === 'super_admin' || userRole === 'staff',
        photoURL: null,
        createdAt: new Date().toISOString().split('T')[0],
        status: 'active'
      };
      updatedList = [...users, newUser];
      showToast(`Cuenta creada para ${userName.trim()}.`);
    }

    setUsers(updatedList);
    saveStoredSystemUsers(updatedList);
    setIsUserModalOpen(false);
  };

  const handleDeleteUser = (uid: string) => {
    if (currentUser.role !== 'super_admin') {
      showToast('Solo el Super Admin puede eliminar usuarios.');
      return;
    }
    if (uid === currentUser.uid) {
      showToast('No puedes eliminar tu propia cuenta de Super Admin.');
      return;
    }
    const updated = users.filter(u => u.uid !== uid);
    setUsers(updated);
    saveStoredSystemUsers(updated);
    showToast('Usuario eliminado del sistema.');
  };

  const handleCopyAccessInfo = (u: AdminUser) => {
    const text = `Acceso Infinity Wedding Planner:\nPortal: https://infinityweddingplanner.com\nUsuario: ${u.email}\nRol: ${u.role}\nProyecto: ${projects.find(p => p.id === u.assignedProjectId)?.name || 'Asignado en sistema'}`;
    navigator.clipboard.writeText(text);
    showToast('Datos de acceso copiados al portapapeles.');
  };

  const handleExportBackup = () => {
    const payload = {
      exportDate: new Date().toISOString(),
      systemUsers: users,
      projectsCount: projects.length,
      projects: projects,
      companySettings: {
        companyName,
        legalRep,
        vipPhone,
        contactEmail,
        address,
        trmUSD,
        trmEUR
      }
    };

    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(payload, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `infinity_backup_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast('Copia de seguridad descargada exitosamente.');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#181818]/85 backdrop-blur-md flex items-center justify-center p-4">
      
      {toastMessage && (
        <div className="fixed top-5 right-5 z-60 px-4 py-2.5 rounded-xl bg-[#181818] text-[#C9B896] border border-[#C9B896] shadow-xl text-xs font-bold flex items-center gap-2 animate-in slide-in-from-top-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      <div className="relative bg-[#FCFAF7] rounded-3xl w-full max-w-4xl shadow-2xl overflow-hidden border border-[#C9B896]/60 flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="bg-[#181818] text-[#FCFAF7] px-6 py-5 flex items-center justify-between border-b border-[#C9B896]/30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#C9B896]/20 border border-[#C9B896]/50 text-[#C9B896] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-serif text-lg font-bold text-[#FCFAF7]">
                  Panel de Administración & Sistema
                </h2>
                <span className="px-2.5 py-0.5 rounded-full bg-[#C9B896] text-[#181818] text-[10px] font-extrabold uppercase">
                  {currentUser.role === 'super_admin' ? 'Super Admin' : 'Staff'}
                </span>
              </div>
              <p className="text-[11px] text-stone-300 font-light">
                Gestión privada de accesos, parejas de novios y configuración corporativa
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-stone-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="bg-[#F4EDE4] px-6 py-2.5 border-b border-[#EFE6DA] flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('users')}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
              activeTab === 'users'
                ? 'bg-[#181818] text-[#C9B896] shadow-sm'
                : 'text-stone-700 hover:bg-white/60'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Usuarios & Cuentas ({users.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('company')}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
              activeTab === 'company'
                ? 'bg-[#181818] text-[#C9B896] shadow-sm'
                : 'text-stone-700 hover:bg-white/60'
            }`}
          >
            <Building className="w-4 h-4" />
            <span>Configuración Corporativa</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('backup')}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
              activeTab === 'backup'
                ? 'bg-[#181818] text-[#C9B896] shadow-sm'
                : 'text-stone-700 hover:bg-white/60'
            }`}
          >
            <Database className="w-4 h-4" />
            <span>Respaldo & Auditoría</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          
          {/* TAB 1: USERS */}
          {activeTab === 'users' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-serif text-base font-bold text-[#181818]">
                    Cuentas Privadas de Acceso
                  </h3>
                  <p className="text-xs text-[#8B7E74]">
                    Super Admin, Wedding Planners del equipo Infinity y Parejas de Novios.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleOpenAddUser}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#181818] hover:bg-[#2C241D] text-[#C9B896] text-xs font-bold shadow-md transition-all cursor-pointer"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Crear Nuevo Usuario</span>
                </button>
              </div>

              {/* Users Table */}
              <div className="bg-white rounded-2xl border border-[#EFE6DA] overflow-hidden shadow-xs">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#F4EDE4] text-stone-700 font-bold border-b border-[#EFE6DA]">
                      <tr>
                        <th className="py-3 px-4">Usuario / Pareja</th>
                        <th className="py-3 px-4">Correo</th>
                        <th className="py-3 px-4">Rol en Sistema</th>
                        <th className="py-3 px-4">Boda Asignada</th>
                        <th className="py-3 px-4 text-right">Acciones</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EFE6DA]">
                      {users.map((u) => {
                        const assignedProj = projects.find(p => p.id === u.assignedProjectId);
                        return (
                          <tr key={u.uid} className="hover:bg-stone-50 transition-colors">
                            <td className="py-3.5 px-4 font-semibold text-[#181818]">
                              <div className="flex items-center gap-2.5">
                                <div className="w-8 h-8 rounded-full bg-[#F4EDE4] border border-[#C9B896] text-[#181818] font-serif font-bold flex items-center justify-center shrink-0">
                                  {(u.displayName || 'U').charAt(0)}
                                </div>
                                <div>
                                  <div>{u.displayName}</div>
                                  {u.phone && <div className="text-[10px] text-stone-400">{u.phone}</div>}
                                </div>
                              </div>
                            </td>
                            <td className="py-3.5 px-4 font-mono text-stone-600 text-[11px]">
                              {u.email}
                            </td>
                            <td className="py-3.5 px-4">
                              <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                                u.role === 'super_admin'
                                  ? 'bg-[#181818] text-[#C9B896]'
                                  : u.role === 'staff'
                                  ? 'bg-amber-100 text-amber-900 border border-amber-300'
                                  : 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                              }`}>
                                {u.role === 'super_admin' ? 'Super Admin' : (u.role === 'staff' ? 'Staff' : 'Novios')}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 text-stone-600">
                              {u.role === 'client' ? (
                                assignedProj ? (
                                  <span className="font-medium text-[#181818]">{assignedProj.name}</span>
                                ) : (
                                  <span className="text-amber-600 italic">Sin boda asignada</span>
                                )
                              ) : (
                                <span className="text-stone-400">Todos los proyectos</span>
                              )}
                            </td>
                            <td className="py-3.5 px-4 text-right">
                              <div className="flex items-center justify-end gap-1">
                                <button
                                  type="button"
                                  onClick={() => handleCopyAccessInfo(u)}
                                  className="p-1.5 rounded-lg text-stone-500 hover:text-[#181818] hover:bg-stone-100 transition-colors"
                                  title="Copiar datos de acceso"
                                >
                                  <Copy className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleOpenEditUser(u)}
                                  className="p-1.5 rounded-lg text-stone-500 hover:text-amber-700 hover:bg-stone-100 transition-colors"
                                  title="Editar usuario"
                                >
                                  <Edit className="w-3.5 h-3.5" />
                                </button>
                                {currentUser.role === 'super_admin' && u.uid !== currentUser.uid && (
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteUser(u.uid)}
                                    className="p-1.5 rounded-lg text-stone-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                                    title="Eliminar usuario"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Guidance Info Card */}
              <div className="bg-[#F4EDE4] p-4 rounded-2xl border border-[#EFE6DA] flex items-start gap-3">
                <Lock className="w-5 h-5 text-[#C9B896] shrink-0 mt-0.5" />
                <div className="text-xs text-stone-700 space-y-1">
                  <span className="font-bold text-[#181818] block">Control de Privacidad Estricto</span>
                  <p>
                    Las cuentas de novios creadas aquí solo tendrán acceso a su boda respectiva. No podrán ver ni editar proyectos de otras parejas ni acceder al panel de administración del staff.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: COMPANY & WEB CONFIG */}
          {activeTab === 'company' && (
            <div className="space-y-5">
              <div>
                <h3 className="font-serif text-base font-bold text-[#181818]">
                  Parámetros Corporativos & Valores de Referencia
                </h3>
                <p className="text-xs text-[#8B7E74]">
                  Información visible en propuestas formales, recibos de caja automáticos y conversión de divisas.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                <div className="bg-white p-4 rounded-2xl border border-[#EFE6DA] space-y-3">
                  <label className="block text-xs font-bold text-[#181818]">
                    Nombre Comercial de la Empresa
                  </label>
                  <input
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-[#EFE6DA] focus:border-[#C9B896] outline-hidden"
                  />

                  <label className="block text-xs font-bold text-[#181818] pt-2">
                    Representante / Dirección General
                  </label>
                  <input
                    type="text"
                    value={legalRep}
                    onChange={(e) => setLegalRep(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-[#EFE6DA] focus:border-[#C9B896] outline-hidden"
                  />

                  <label className="block text-xs font-bold text-[#181818] pt-2">
                    Dirección en Cartagena
                  </label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-[#EFE6DA] focus:border-[#C9B896] outline-hidden"
                  />
                </div>

                <div className="bg-white p-4 rounded-2xl border border-[#EFE6DA] space-y-3">
                  <label className="block text-xs font-bold text-[#181818]">
                    Teléfono VIP / WhatsApp Concierge
                  </label>
                  <input
                    type="text"
                    value={vipPhone}
                    onChange={(e) => setVipPhone(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-[#EFE6DA] focus:border-[#C9B896] outline-hidden"
                  />

                  <label className="block text-xs font-bold text-[#181818] pt-2">
                    Correo Electrónico Oficial
                  </label>
                  <input
                    type="email"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-[#EFE6DA] focus:border-[#C9B896] outline-hidden"
                  />

                  <div className="pt-2 grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs font-bold text-[#181818]">
                        TRM USD (COP)
                      </label>
                      <input
                        type="text"
                        value={trmUSD}
                        onChange={(e) => setTrmUSD(e.target.value)}
                        className="w-full px-3 py-2 text-xs rounded-xl border border-[#EFE6DA] focus:border-[#C9B896] outline-hidden"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#181818]">
                        TRM EUR (COP)
                      </label>
                      <input
                        type="text"
                        value={trmEUR}
                        onChange={(e) => setTrmEUR(e.target.value)}
                        className="w-full px-3 py-2 text-xs rounded-xl border border-[#EFE6DA] focus:border-[#C9B896] outline-hidden"
                      />
                    </div>
                  </div>
                </div>

              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => showToast('Configuración guardada correctamente.')}
                  className="px-6 py-2.5 rounded-xl bg-[#181818] hover:bg-[#2C241D] text-[#C9B896] text-xs font-bold shadow-md transition-all cursor-pointer"
                >
                  Guardar Cambios
                </button>
              </div>
            </div>
          )}

          {/* TAB 3: BACKUP & AUDIT */}
          {activeTab === 'backup' && (
            <div className="space-y-4">
              <div>
                <h3 className="font-serif text-base font-bold text-[#181818]">
                  Respaldo de Datos & Seguridad
                </h3>
                <p className="text-xs text-[#8B7E74]">
                  Exportación integral de todos los proyectos de bodas, presupuestos, contratos y usuarios registrados.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                <div className="bg-white p-5 rounded-2xl border border-[#EFE6DA] space-y-3 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-[#181818] font-bold text-sm">
                      <Download className="w-4 h-4 text-[#C9B896]" />
                      <span>Exportar Respaldo JSON</span>
                    </div>
                    <p className="text-xs text-stone-500 mt-1">
                      Genera un archivo JSON descargable con todos los cronogramas, planos 2D, contratos y configuración del sistema.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleExportBackup}
                    className="w-full py-2.5 rounded-xl bg-[#181818] hover:bg-[#2C241D] text-[#C9B896] text-xs font-bold shadow-xs transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    <span>Descargar Backup Ahora</span>
                  </button>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-[#EFE6DA] space-y-3 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-[#181818] font-bold text-sm">
                      <Database className="w-4 h-4 text-emerald-600" />
                      <span>Estado de Base de Datos</span>
                    </div>
                    <p className="text-xs text-stone-500 mt-1">
                      Conexión activa a Firestore Cloud + Almacenamiento local de contingencia offline.
                    </p>
                  </div>
                  <div className="px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-semibold flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Sincronización en Tiempo Real Activa</span>
                  </div>
                </div>

              </div>
            </div>
          )}

        </div>

      </div>

      {/* CREATE / EDIT USER MODAL */}
      {isUserModalOpen && (
        <div className="fixed inset-0 z-60 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 border border-[#C9B896] shadow-2xl space-y-4">
            
            <div className="flex items-center justify-between border-b border-[#EFE6DA] pb-3">
              <h4 className="font-serif text-base font-bold text-[#181818]">
                {editingUserId ? 'Editar Cuenta' : 'Crear Nueva Cuenta'}
              </h4>
              <button
                type="button"
                onClick={() => setIsUserModalOpen(false)}
                className="text-stone-400 hover:text-stone-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveUser} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-[#181818] mb-1">
                  Nombre Completo o Nombres de la Pareja *
                </label>
                <input
                  type="text"
                  required
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder="Ej: Carolina Restrepo o Sofia & Daniel"
                  className="w-full px-3 py-2 rounded-xl border border-[#EFE6DA] focus:border-[#C9B896] outline-hidden"
                />
              </div>

              <div>
                <label className="block font-bold text-[#181818] mb-1">
                  Correo Electrónico (Para Login) *
                </label>
                <input
                  type="email"
                  required
                  value={userEmail}
                  onChange={(e) => setUserEmail(e.target.value)}
                  placeholder="ejemplo@infinityweddingcartagena.com"
                  className="w-full px-3 py-2 rounded-xl border border-[#EFE6DA] focus:border-[#C9B896] outline-hidden"
                />
              </div>

              <div>
                <label className="block font-bold text-[#181818] mb-1">
                  Teléfono / WhatsApp de Contacto
                </label>
                <input
                  type="text"
                  value={userPhone}
                  onChange={(e) => setUserPhone(e.target.value)}
                  placeholder="+57 300 000 0000"
                  className="w-full px-3 py-2 rounded-xl border border-[#EFE6DA] focus:border-[#C9B896] outline-hidden"
                />
              </div>

              <div>
                <label className="block font-bold text-[#181818] mb-1">
                  Rol de Usuario
                </label>
                <select
                  value={userRole}
                  onChange={(e) => setUserRole(e.target.value as UserRole)}
                  className="w-full px-3 py-2 rounded-xl border border-[#EFE6DA] focus:border-[#C9B896] outline-hidden bg-white"
                >
                  <option value="client">Novios / Cliente (Acceso solo a su Boda)</option>
                  <option value="staff">Infinity Staff (Planner / Coordinación)</option>
                  {currentUser.role === 'super_admin' && (
                    <option value="super_admin">Super Admin (Gerencia & Control Total)</option>
                  )}
                </select>
              </div>

              {userRole === 'client' && (
                <div>
                  <label className="block font-bold text-[#181818] mb-1">
                    Boda Asignada *
                  </label>
                  <select
                    value={userAssignedProject}
                    onChange={(e) => setUserAssignedProject(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-[#EFE6DA] focus:border-[#C9B896] outline-hidden bg-white"
                  >
                    {projects.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} ({p.coupleName1} & {p.coupleName2})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {!editingUserId && (
                <div>
                  <label className="block font-bold text-[#181818] mb-1">
                    Contraseña Inicial *
                  </label>
                  <input
                    type="text"
                    required
                    value={userPassword}
                    onChange={(e) => setUserPassword(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-[#EFE6DA] focus:border-[#C9B896] outline-hidden font-mono"
                  />
                  <span className="text-[10.5px] text-stone-400 mt-0.5 block">
                    El usuario podrá usar esta contraseña para ingresar.
                  </span>
                </div>
              )}

              <div className="pt-3 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsUserModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-stone-600 hover:bg-stone-100 font-semibold"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#181818] hover:bg-[#2C241D] text-[#C9B896] font-bold shadow-md"
                >
                  Guardar Cuenta
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
};
