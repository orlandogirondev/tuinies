import React, { useState } from 'react';
import { Send, Smartphone, Sparkles, CheckCircle2, History } from 'lucide-react';


export const NotificationsPage: React.FC = () => {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [target, setTarget] = useState('all');
  const [isSending, setIsSending] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);

  const handleSendFCM = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !body) return;

    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setSentSuccess(true);
      setTimeout(() => setSentSuccess(false), 4000);
    }, 1200);
  };

  const notificationLogs = [
    { id: 'fcm_1', title: '¡Nuevas funciones disponibles!', target: 'Todos los usuarios', sentAt: '2026-08-01 18:30', status: 'Entregado (1,410)' },
    { id: 'fcm_2', title: 'Recordatorio de cuenta', target: 'Usuarios inactivos', sentAt: '2026-07-29 10:15', status: 'Entregado (320)' },
    { id: 'fcm_3', title: 'Oferta especial de bienvenida', target: 'Nuevos registros', sentAt: '2026-07-25 14:00', status: 'Entregado (150)' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-white">Consola de Notificaciones FCM</h2>
        <p className="text-xs text-slate-400">Emisión masiva o segmentada de Notificaciones Push a la app móvil Flutter.</p>
      </div>

      {/* Grid Composition: Form + Device Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form Container */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-xl border border-slate-800 space-y-4">
          <h3 className="font-bold text-sm text-slate-200 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-400" /> Redactar Notificación Push
          </h3>

          {sentSuccess && (
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-lg flex items-center gap-2 text-xs text-emerald-400">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>¡Notificación FCM enviada correctamente a los dispositivos objetivo!</span>
            </div>
          )}

          <form onSubmit={handleSendFCM} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Segmento de Usuarios Target</label>
              <select
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700/80 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
              >
                <option value="all">Todos los Dispositivos (Broadcast)</option>
                <option value="active">Usuarios Activos (Últimos 7 días)</option>
                <option value="admin">Solo Administradores</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Título de la Notificación</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ejemplo: ¡Bienvenido a Tuinies! 🚀"
                className="w-full bg-slate-900 border border-slate-700/80 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Cuerpo / Mensaje</label>
              <textarea
                required
                rows={4}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Describe el contenido o anuncio que aparecerá en el dispositivo móvil..."
                className="w-full bg-slate-900 border border-slate-700/80 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <button
              type="submit"
              disabled={isSending}
              className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-semibold text-xs px-6 py-2.5 rounded-lg shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              {isSending ? 'Enviando vía Firebase Cloud Messaging...' : 'Enviar Push Ahora'}
            </button>
          </form>
        </div>

        {/* Live Device Preview Card */}
        <div className="glass-panel p-6 rounded-xl border border-slate-800 flex flex-col items-center justify-center space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
            <Smartphone className="w-4 h-4" /> Vista Previa Móvil (iOS / Android)
          </div>

          {/* Smartphone mockup */}
          <div className="w-64 h-96 bg-slate-950 border-4 border-slate-800 rounded-[32px] p-3 shadow-2xl relative flex flex-col justify-start">
            {/* Camera notch */}
            <div className="w-20 h-4 bg-slate-800 rounded-b-xl mx-auto mb-4" />

            {/* Simulated Banner Notification */}
            <div className="bg-slate-900/95 border border-indigo-500/40 rounded-xl p-3 shadow-lg space-y-1 transform transition-all duration-300">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-indigo-400 flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Tuinies App
                </span>
                <span className="text-[9px] text-slate-500">Ahora</span>
              </div>
              <p className="text-xs font-bold text-white truncate">
                {title || 'Título de la Notificación'}
              </p>
              <p className="text-[11px] text-slate-300 line-clamp-3 leading-tight">
                {body || 'El mensaje aparecerá aquí exactamente como se verá en la pantalla de bloqueo del usuario.'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* History */}
      <div className="glass-panel p-5 rounded-xl border border-slate-800 space-y-4">
        <h3 className="font-bold text-slate-200 text-sm flex items-center gap-2">
          <History className="w-4 h-4 text-slate-400" /> Historial de Envíos Recientes
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900/80 text-slate-400 border-b border-slate-800 uppercase text-[10px]">
              <tr>
                <th className="py-2.5 px-3">Notificación</th>
                <th className="py-2.5 px-3">Audiencia Target</th>
                <th className="py-2.5 px-3">Fecha y Hora</th>
                <th className="py-2.5 px-3">Estado FCM</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              {notificationLogs.map((log) => (
                <tr key={log.id}>
                  <td className="py-3 px-3 font-semibold text-white">{log.title}</td>
                  <td className="py-3 px-3 text-slate-400">{log.target}</td>
                  <td className="py-3 px-3 text-slate-400">{log.sentAt}</td>
                  <td className="py-3 px-3">
                    <span className="inline-flex items-center gap-1 text-emerald-400 font-mono text-[11px]">
                      <CheckCircle2 className="w-3.5 h-3.5" /> {log.status}
                    </span>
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
