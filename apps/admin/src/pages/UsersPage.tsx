import React, { useState } from 'react';
import { Search, Filter, UserPlus, MoreVertical, Mail, Smartphone } from 'lucide-react';


export const UsersPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRole, setSelectedRole] = useState('All');

  const mockUsers = [
    { id: 'usr_101', name: 'Sofia Ramírez', email: 'sofia.ramirez@example.com', role: 'Admin', phone: '+52 55 1234 5678', fcmToken: 'fcm_token_a1b2c3...', createdAt: '2026-07-28' },
    { id: 'usr_102', name: 'Diego Morales', email: 'diego.m@example.com', role: 'User', phone: '+52 55 8765 4321', fcmToken: 'fcm_token_d4e5f6...', createdAt: '2026-07-29' },
    { id: 'usr_103', name: 'Camila Navarro', email: 'camila.navarro@example.com', role: 'User', phone: '+52 81 9988 7766', fcmToken: 'fcm_token_g7h8i9...', createdAt: '2026-07-30' },
    { id: 'usr_104', name: 'Andrés Castillo', email: 'andres.castillo@example.com', role: 'Editor', phone: '+52 33 4455 6677', fcmToken: 'fcm_token_j0k1l2...', createdAt: '2026-08-01' },
  ];

  const filteredUsers = mockUsers.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = selectedRole === 'All' || user.role === selectedRole;
    return matchesSearch && matchesRole;
  });

  return (
    <div className="space-y-6">
      {/* Header & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white">Gestión de Usuarios (Firestore)</h2>
          <p className="text-xs text-slate-400">Administra cuentas registradas, roles de acceso y FCM Tokens.</p>
        </div>

        <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-xl text-xs font-semibold shadow-lg shadow-indigo-600/30 flex items-center gap-2 transition-all self-start sm:self-auto">
          <UserPlus className="w-4 h-4" />
          Registrar Nuevo Usuario
        </button>
      </div>

      {/* Filter Bar */}
      <div className="glass-panel p-4 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4 border border-slate-800">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar por nombre o correo..."
            className="w-full bg-slate-900 border border-slate-700/70 rounded-lg pl-9 pr-4 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-slate-400" />
          <select
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value)}
            className="bg-slate-900 border border-slate-700/70 text-slate-300 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-indigo-500"
          >
            <option value="All">Todos los Roles</option>
            <option value="Admin">Admin</option>
            <option value="Editor">Editor</option>
            <option value="User">User</option>
          </select>
        </div>
      </div>

      {/* Users Table */}
      <div className="glass-panel rounded-xl border border-slate-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900/80 text-slate-400 border-b border-slate-800 uppercase text-[10px] font-semibold">
              <tr>
                <th className="py-3 px-4">UID / Usuario</th>
                <th className="py-3 px-4">Contacto</th>
                <th className="py-3 px-4">Rol de Acceso</th>
                <th className="py-3 px-4">Token FCM</th>
                <th className="py-3 px-4">Fecha Registro</th>
                <th className="py-3 px-4 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              {filteredUsers.map((u) => (
                <tr key={u.id} className="hover:bg-slate-800/30 transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-800 text-indigo-400 font-bold flex items-center justify-center border border-slate-700 text-xs">
                        {u.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold text-white">{u.name}</p>
                        <p className="text-[10px] text-slate-400 font-mono">{u.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="space-y-0.5">
                      <p className="flex items-center gap-1.5 text-slate-300">
                        <Mail className="w-3 h-3 text-slate-500" /> {u.email}
                      </p>
                      <p className="flex items-center gap-1.5 text-slate-400 text-[11px]">
                        <Smartphone className="w-3 h-3 text-slate-500" /> {u.phone}
                      </p>
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-semibold ${
                      u.role === 'Admin' 
                        ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                        : u.role === 'Editor'
                        ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                        : 'bg-slate-800 text-slate-400'
                    }`}>
                      {u.role}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-mono text-[10px] text-slate-400">
                    <span className="bg-slate-900 px-2 py-1 rounded border border-slate-800 text-emerald-400">
                      {u.fcmToken}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-slate-400">{u.createdAt}</td>
                  <td className="py-3.5 px-4 text-right">
                    <button className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
