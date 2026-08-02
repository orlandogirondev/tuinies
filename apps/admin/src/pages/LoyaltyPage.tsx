import React, { useState } from 'react';
import { Award, CheckCircle2, XCircle } from 'lucide-react';

interface Redemption {
  id: string;
  clientName: string;
  category: string;
  rewardTitle: string;
  pointsCost: number;
  date: string;
  status: 'Pendiente' | 'Aprobado' | 'Rechazado';
}

export const LoyaltyPage: React.FC = () => {
  const [redemptions, setRedemptions] = useState<Redemption[]>([
    { id: 'RED-001', clientName: 'Ferretería Industrial Sur', category: 'Mayorista', rewardTitle: '10% Descuento en bombas industriales', pointsCost: 300, date: '05 Oct 2026', status: 'Pendiente' },
    { id: 'RED-002', clientName: 'Supermercado El Sol', category: 'Mayorista', rewardTitle: 'Pack Promocional 20x Pañales Talla M', pointsCost: 500, date: '28 Sep 2026', status: 'Aprobado' },
    { id: 'RED-003', clientName: 'Bodega La Esquina', category: 'Bodega', rewardTitle: 'Vale de Descuento S/ 50.00 en factura', pointsCost: 200, date: '15 Sep 2026', status: 'Aprobado' }
  ]);

  const handleApprove = (id: string) => {
    setRedemptions(prev => prev.map(r => r.id === id ? { ...r, status: 'Aprobado' } : r));
  };

  const handleReject = (id: string) => {
    setRedemptions(prev => prev.map(r => r.id === id ? { ...r, status: 'Rechazado' } : r));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Award className="w-5 h-5 text-indigo-400" />
            Programa de Fidelización y Canje de Puntos
          </h2>
          <p className="text-xs text-slate-400">
            Configuración de reglas de acumulación (1 pt por cada S/ 100), catálogo de premios y aprobación de canjes por Admin.
          </p>
        </div>
      </div>

      {/* Loyalty Rules & Tier Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="glass-panel p-5 rounded-xl border border-slate-800 space-y-2">
          <span className="text-[10px] uppercase tracking-wider font-bold text-indigo-400">Regla General</span>
          <h3 className="font-bold text-lg text-white">1 Punto = S/ 100 en Compras</h3>
          <p className="text-xs text-slate-400">Vigencia automática de puntos: <strong>12 meses</strong> desde la fecha de emisión.</p>
        </div>

        <div className="glass-panel p-5 rounded-xl border border-slate-800 space-y-2">
          <span className="text-[10px] uppercase tracking-wider font-bold text-purple-400">Regla Mayoristas</span>
          <h3 className="font-bold text-lg text-white">Bonus Nivel Oro / Platino</h3>
          <p className="text-xs text-slate-400">Acumulación de 1.5x puntos al superar S/ 5,000 mensuales en compras.</p>
        </div>

        <div className="glass-panel p-5 rounded-xl border border-slate-800 space-y-2">
          <span className="text-[10px] uppercase tracking-wider font-bold text-emerald-400">Regla Bodegas</span>
          <h3 className="font-bold text-lg text-white">Acumulación Estándar</h3>
          <p className="text-xs text-slate-400">Puntos canjeables por productos de alta rotación y vales de descuento.</p>
        </div>
      </div>

      {/* Redemptions Pending Approval */}
      <div className="glass-panel rounded-xl p-5 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-white text-sm">Solicitudes de Canje de Puntos</h3>
            <p className="text-xs text-slate-400">Todo canje requiere aprobación explícita del Administrador.</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="text-slate-400 border-b border-slate-800 uppercase text-[10px]">
              <tr>
                <th className="py-2.5 px-3">Código</th>
                <th className="py-2.5 px-3">Cliente</th>
                <th className="py-2.5 px-3">Premio Solicitado</th>
                <th className="py-2.5 px-3">Puntos Requeridos</th>
                <th className="py-2.5 px-3">Fecha</th>
                <th className="py-2.5 px-3">Estado</th>
                <th className="py-2.5 px-3 text-right">Aprobación Admin</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              {redemptions.map((red) => (
                <tr key={red.id} className="hover:bg-slate-800/30 transition-colors">
                  <td className="py-3 px-3 font-mono font-semibold text-indigo-400">{red.id}</td>
                  <td className="py-3 px-3">
                    <p className="font-semibold text-white">{red.clientName}</p>
                    <span className="text-[10px] text-slate-400">{red.category}</span>
                  </td>
                  <td className="py-3 px-3 font-medium text-slate-200">{red.rewardTitle}</td>
                  <td className="py-3 px-3 font-bold text-amber-400">{red.pointsCost} pts</td>
                  <td className="py-3 px-3 text-slate-400">{red.date}</td>
                  <td className="py-3 px-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                      red.status === 'Aprobado' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' :
                      red.status === 'Rechazado' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' :
                      'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                    }`}>
                      {red.status}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-right">
                    {red.status === 'Pendiente' ? (
                      <div className="flex justify-end gap-1.5">
                        <button
                          onClick={() => handleApprove(red.id)}
                          className="bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] px-2.5 py-1 rounded flex items-center gap-1 transition-all"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" /> Aprobar
                        </button>
                        <button
                          onClick={() => handleReject(red.id)}
                          className="bg-rose-600 hover:bg-rose-500 text-white text-[11px] px-2.5 py-1 rounded flex items-center gap-1 transition-all"
                        >
                          <XCircle className="w-3.5 h-3.5" /> Rechazar
                        </button>
                      </div>
                    ) : (
                      <span className="text-[11px] text-slate-500 italic">Procesado</span>
                    )}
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
