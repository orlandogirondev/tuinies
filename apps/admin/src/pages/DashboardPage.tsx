import React from 'react';
import { Users, Bell, HardDrive, ShieldAlert, ArrowUpRight, Smartphone } from 'lucide-react';

export const DashboardPage: React.FC = () => {
  const stats = [
    {
      title: 'Usuarios Registrados',
      value: '1,420',
      change: '+14% este mes',
      icon: Users,
      color: 'from-blue-500 to-indigo-600',
    },
    {
      title: 'Notificaciones FCM Enviadas',
      value: '18,940',
      change: '+28% esta semana',
      icon: Bell,
      color: 'from-purple-500 to-pink-600',
    },
    {
      title: 'Almacenamiento Usado (Storage)',
      value: '4.2 GB',
      change: '12% del límite',
      icon: HardDrive,
      color: 'from-emerald-500 to-teal-600',
    },
    {
      title: 'Sesiones Activas (Auth)',
      value: '312',
      change: 'Tiempo real',
      icon: Smartphone,
      color: 'from-amber-500 to-orange-600',
    },
  ];

  const recentUsers = [
    { id: '1', name: 'Carlos Mendoza', email: 'carlos@example.com', role: 'Usuario', status: 'Activo', registered: 'Hace 10 min' },
    { id: '2', name: 'Valeria Gómez', email: 'valeria@example.com', role: 'Usuario', status: 'Activo', registered: 'Hace 45 min' },
    { id: '3', name: 'Mateo Fernández', email: 'mateo@example.com', role: 'Admin', status: 'Activo', registered: 'Hace 2 horas' },
    { id: '4', name: 'Lucía Torres', email: 'lucia@example.com', role: 'Usuario', status: 'Pendiente', registered: 'Hace 5 horas' },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="glass-panel p-6 rounded-2xl bg-gradient-to-r from-indigo-900/40 via-purple-900/30 to-slate-900 border border-indigo-500/20 relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 mb-3">
            <ShieldAlert className="w-3.5 h-3.5" /> Firebase Backend Operativo
          </span>
          <h2 className="text-2xl font-bold text-white mb-2">Panel de Control General — Tuinies</h2>
          <p className="text-sm text-slate-300">
            Monitorea en tiempo real los usuarios de Firebase Authentication, documentos en Firestore, archivos en Storage y envíos de notificaciones push FCM.
          </p>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="glass-panel p-5 rounded-xl border border-slate-800 hover:border-slate-700 transition-all">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-slate-400">{stat.title}</span>
                <div className={`w-9 h-9 rounded-lg bg-gradient-to-tr ${stat.color} flex items-center justify-center shadow-md`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
              </div>
              <p className="text-2xl font-bold text-white mb-1">{stat.value}</p>
              <p className="text-xs text-emerald-400 flex items-center gap-1">
                <ArrowUpRight className="w-3.5 h-3.5" />
                {stat.change}
              </p>
            </div>
          );
        })}
      </div>

      {/* Quick Tables Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Firestore Users */}
        <div className="lg:col-span-2 glass-panel rounded-xl p-5 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-200 text-sm">Últimos Usuarios Registrados</h3>
            <span className="text-xs text-indigo-400 hover:underline cursor-pointer">Ver todos</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="text-slate-400 border-b border-slate-800 uppercase text-[10px]">
                <tr>
                  <th className="py-2.5 px-3">Nombre</th>
                  <th className="py-2.5 px-3">Email</th>
                  <th className="py-2.5 px-3">Rol</th>
                  <th className="py-2.5 px-3">Estado</th>
                  <th className="py-2.5 px-3">Registro</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                {recentUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-slate-800/30 transition-colors">
                    <td className="py-3 px-3 font-semibold text-white">{user.name}</td>
                    <td className="py-3 px-3 text-slate-400">{user.email}</td>
                    <td className="py-3 px-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                        user.role === 'Admin' ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30' : 'bg-slate-800 text-slate-300'
                      }`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="py-3 px-3">
                      <span className="inline-flex items-center gap-1 text-emerald-400 text-[11px]">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        {user.status}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-slate-400">{user.registered}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* FCM Push Notification Quick Actions */}
        <div className="glass-panel rounded-xl p-5 border border-slate-800 flex flex-col justify-between space-y-4">
          <div>
            <h3 className="font-bold text-slate-200 text-sm mb-2">Envío Rápido de Notificación Push FCM</h3>
            <p className="text-xs text-slate-400 mb-4">
              Envía un mensaje de prueba masivo o dirigido a los dispositivos móviles activos.
            </p>

            <form onSubmit={(e) => e.preventDefault()} className="space-y-3">
              <div>
                <label className="block text-[11px] font-medium text-slate-400 mb-1">Título de la Notificación</label>
                <input
                  type="text"
                  placeholder="¡Nueva actualización en Tuinies!"
                  className="w-full bg-slate-900 border border-slate-700/80 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-slate-400 mb-1">Mensaje / Cuerpo</label>
                <textarea
                  rows={3}
                  placeholder="Descubre las novedades que tenemos listas para ti en la app."
                  className="w-full bg-slate-900 border border-slate-700/80 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs py-2.5 rounded-lg shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center gap-2"
              >
                <Bell className="w-4 h-4" />
                Enviar Push vía FCM
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
