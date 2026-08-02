import React, { useState } from 'react';
import { Warehouse, Lock, ArrowUpRight, Search, RefreshCw } from 'lucide-react';

export const InventoryPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const mockInventory = [
    { id: '1', code: 'TUIN-001', name: 'Pañales Tuinies Premium Talla M (x40)', brand: 'Tuinies', totalStock: 480, reservedStock: 30, availableStock: 450, status: 'Normal' },
    { id: '2', code: 'TUIN-002', name: 'Toallitas Húmedas Tuinies Aloe Vera (x80)', brand: 'Tuinies', totalStock: 1350, reservedStock: 150, availableStock: 1200, status: 'Normal' },
    { id: '3', code: 'FDOC-001', name: 'Alcohol en Gel Family Doctor 500ml', brand: 'Family Doctor', totalStock: 0, reservedStock: 0, availableStock: 0, status: 'Agotado' },
    { id: '4', code: 'FDOC-002', name: 'Mascarillas Quirúrgicas Family Doctor (x50)', brand: 'Family Doctor', totalStock: 840, reservedStock: 40, availableStock: 800, status: 'Normal' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Warehouse className="w-5 h-5 text-indigo-400" />
            Gestión del Inventario (Almacén Principal)
          </h2>
          <p className="text-xs text-slate-400">
            Monitoreo en tiempo real de stock libre, stock en reserva por pedidos confirmados y ajustes manuales.
          </p>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-panel p-5 rounded-xl border border-slate-800">
          <p className="text-xs text-slate-400 font-medium mb-1">Total Unidades en Almacén</p>
          <p className="text-2xl font-bold text-white">2,670 u.</p>
          <span className="text-[11px] text-emerald-400 flex items-center gap-1 mt-1">
            <ArrowUpRight className="w-3.5 h-3.5" /> 4 Productos activos
          </span>
        </div>

        <div className="glass-panel p-5 rounded-xl border border-slate-800">
          <p className="text-xs text-slate-400 font-medium mb-1">Unidades Reservadas (Pedidos)</p>
          <p className="text-2xl font-bold text-amber-400 flex items-center gap-2">
            <Lock className="w-5 h-5 text-amber-400" /> 220 u.
          </p>
          <span className="text-[11px] text-slate-400 mt-1 block">Pendientes de facturación y despacho</span>
        </div>

        <div className="glass-panel p-5 rounded-xl border border-slate-800">
          <p className="text-xs text-slate-400 font-medium mb-1">Unidades Disponibles para Venta</p>
          <p className="text-2xl font-bold text-emerald-400">2,450 u.</p>
          <span className="text-[11px] text-emerald-400 mt-1 block">Visibles en la app para vendedores</span>
        </div>
      </div>

      {/* Table */}
      <div className="glass-panel rounded-xl p-5 border border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Buscar por código o producto..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700/80 rounded-lg pl-9 pr-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
            />
          </div>
          <button className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs px-3 py-2 rounded-lg flex items-center gap-2 border border-slate-700">
            <RefreshCw className="w-3.5 h-3.5" /> Sincronizar Stock
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="text-slate-400 border-b border-slate-800 uppercase text-[10px]">
              <tr>
                <th className="py-2.5 px-3">Código</th>
                <th className="py-2.5 px-3">Producto / Marca</th>
                <th className="py-2.5 px-3">Stock Físico Total</th>
                <th className="py-2.5 px-3">En Reserva</th>
                <th className="py-2.5 px-3">Disponible</th>
                <th className="py-2.5 px-3">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              {mockInventory.filter(item => item.name.toLowerCase().includes(searchTerm.toLowerCase()) || item.code.toLowerCase().includes(searchTerm.toLowerCase())).map((item) => (
                <tr key={item.id} className="hover:bg-slate-800/30 transition-colors">
                  <td className="py-3 px-3 font-mono text-indigo-400 font-semibold">{item.code}</td>
                  <td className="py-3 px-3">
                    <p className="font-semibold text-white">{item.name}</p>
                    <span className="text-[10px] text-slate-400">{item.brand}</span>
                  </td>
                  <td className="py-3 px-3 font-bold text-white">{item.totalStock} u.</td>
                  <td className="py-3 px-3 font-semibold text-amber-400">{item.reservedStock} u.</td>
                  <td className="py-3 px-3 font-bold text-emerald-400">{item.availableStock} u.</td>
                  <td className="py-3 px-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                      item.status === 'Agotado' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    }`}>
                      {item.status}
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
