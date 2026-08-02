import React from 'react';
import { Tag, Plus, Calendar, Percent } from 'lucide-react';

export const PromotionsPage: React.FC = () => {
  const promotions = [
    { id: 'PROM-01', title: 'Campaña Lanzamiento Tuinies Premium', brand: 'Tuinies', discount: '15% OFF', validUntil: '31 Ago 2026', status: 'Vigente' },
    { id: 'PROM-02', title: 'Pack Protección Family Doctor', brand: 'Family Doctor', discount: '10% OFF en Mascarillas', validUntil: '15 Ago 2026', status: 'Vigente' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Tag className="w-5 h-5 text-indigo-400" />
            Administración de Promociones Comerciales
          </h2>
          <p className="text-xs text-slate-400">
            Creación y gestión de descuentos por marca (Tuinies & Family Doctor).
          </p>
        </div>
        <button className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs px-4 py-2.5 rounded-lg flex items-center gap-2 transition-all shadow-md shadow-indigo-600/30">
          <Plus className="w-4 h-4" />
          Nueva Promoción
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {promotions.map(promo => (
          <div key={promo.id} className="glass-panel p-5 rounded-xl border border-slate-800 space-y-3">
            <div className="flex justify-between items-start">
              <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                promo.brand === 'Tuinies' ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30' : 'bg-teal-500/20 text-teal-300 border border-teal-500/30'
              }`}>
                {promo.brand}
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-500/20 text-emerald-300 font-semibold border border-emerald-500/30">
                {promo.status}
              </span>
            </div>
            <h3 className="font-bold text-white text-base">{promo.title}</h3>
            <p className="text-lg font-bold text-amber-400 flex items-center gap-1">
              <Percent className="w-4 h-4" /> {promo.discount}
            </p>
            <p className="text-xs text-slate-400 flex items-center gap-1.5 pt-2 border-t border-slate-800">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              Válido hasta: {promo.validUntil}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
