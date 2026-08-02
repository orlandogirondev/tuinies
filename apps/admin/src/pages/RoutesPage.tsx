import React from 'react';
import { MapPin, Plus, UserCheck, Calendar } from 'lucide-react';

export const RoutesPage: React.FC = () => {
  const routes = [
    { id: 'R-1', name: 'Ruta Chiclayo Norte - Lunes', seller: 'Marcos Ruiz', zone: 'Chiclayo', clientsCount: 14, status: 'Activa' },
    { id: 'R-2', name: 'Ruta Lima Centro - Martes', seller: 'Laura Benítez', zone: 'Lima', clientsCount: 18, status: 'Activa' },
    { id: 'R-3', name: 'Ruta Arequipa Sur - Miércoles', seller: 'Roberto Gómez', zone: 'Arequipa', clientsCount: 11, status: 'Activa' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <MapPin className="w-5 h-5 text-indigo-400" />
            Gestión de Rutas Comerciales
          </h2>
          <p className="text-xs text-slate-400">
            Asignación de itinerarios de visita por vendedor y zona geográfica.
          </p>
        </div>
        <button className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs px-4 py-2.5 rounded-lg flex items-center gap-2 transition-all shadow-md shadow-indigo-600/30">
          <Plus className="w-4 h-4" />
          Crear Nueva Ruta
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {routes.map(route => (
          <div key={route.id} className="glass-panel p-5 rounded-xl border border-slate-800 space-y-3">
            <div className="flex justify-between items-start">
              <span className="text-[10px] font-mono text-indigo-400 font-bold">{route.id}</span>
              <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-500/20 text-emerald-300 font-semibold border border-emerald-500/30">
                {route.status}
              </span>
            </div>
            <h3 className="font-bold text-white text-base">{route.name}</h3>
            <div className="space-y-1.5 text-xs text-slate-300">
              <p className="flex items-center gap-1.5">
                <UserCheck className="w-3.5 h-3.5 text-indigo-400" />
                Vendedor: <strong>{route.seller}</strong>
              </p>
              <p className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                Zona: <strong>{route.zone}</strong>
              </p>
              <p className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                Clientes en Ruta: <strong>{route.clientsCount} clientes</strong>
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
