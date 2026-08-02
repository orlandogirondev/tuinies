import React from 'react';
import { BarChart3, ArrowUpRight } from 'lucide-react';

export const ReportsPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-indigo-400" />
            Reportes e Indicadores Comerciales B2B
          </h2>
          <p className="text-xs text-slate-400">
            Análisis de ventas por vendedor, ventas por cliente, rotación de productos y rankings.
          </p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="glass-panel p-4 rounded-xl border border-slate-800">
          <span className="text-[11px] text-slate-400">Ventas Totales (Mes)</span>
          <p className="text-xl font-bold text-white mt-1">S/ 148,920.00</p>
          <span className="text-[10px] text-emerald-400 flex items-center gap-1 mt-1">
            <ArrowUpRight className="w-3 h-3" /> +18.5% vs. mes anterior
          </span>
        </div>

        <div className="glass-panel p-4 rounded-xl border border-slate-800">
          <span className="text-[11px] text-slate-400">Top Vendedor (Mes)</span>
          <p className="text-xl font-bold text-white mt-1">Marcos Ruiz</p>
          <span className="text-[10px] text-indigo-300 mt-1 block">S/ 62,400.00 en pedidos</span>
        </div>

        <div className="glass-panel p-4 rounded-xl border border-slate-800">
          <span className="text-[11px] text-slate-400">Producto Más Vendido</span>
          <p className="text-sm font-bold text-white mt-1 line-clamp-1">Pañales Tuinies Talla M</p>
          <span className="text-[10px] text-emerald-400 mt-1 block">1,850 paquetes</span>
        </div>

        <div className="glass-panel p-4 rounded-xl border border-slate-800">
          <span className="text-[11px] text-slate-400">Clientes sin Compras (&gt;30d)</span>
          <p className="text-xl font-bold text-amber-400 mt-1">12 Clientes</p>
          <span className="text-[10px] text-amber-400 mt-1 block">Requiere visita comercial</span>
        </div>
      </div>

      {/* Tables Rankings Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Ranking Sellers */}
        <div className="glass-panel rounded-xl p-5 border border-slate-800 space-y-4">
          <h3 className="font-semibold text-white text-sm">Ranking de Vendedores</h3>
          <div className="space-y-3">
            {[
              { rank: 1, name: 'Marcos Ruiz', sales: 'S/ 62,400.00', orders: 48, goal: '115%' },
              { rank: 2, name: 'Laura Benítez', sales: 'S/ 48,200.00', orders: 36, goal: '98%' },
              { rank: 3, name: 'Roberto Gómez', sales: 'S/ 38,320.00', orders: 29, goal: '89%' },
            ].map(seller => (
              <div key={seller.rank} className="flex items-center justify-between p-3 rounded-lg bg-slate-900/80 border border-slate-800">
                <div className="flex items-center gap-3">
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs ${
                    seller.rank === 1 ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                  }`}>
                    {seller.rank}
                  </span>
                  <div>
                    <p className="font-semibold text-white text-xs">{seller.name}</p>
                    <p className="text-[10px] text-slate-400">{seller.orders} pedidos tomados</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-white text-xs">{seller.sales}</p>
                  <span className="text-[10px] text-emerald-400 font-semibold">Meta: {seller.goal}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Low Rotation Products */}
        <div className="glass-panel rounded-xl p-5 border border-slate-800 space-y-4">
          <h3 className="font-semibold text-white text-sm">Productos de Menor Rotación (Alerta)</h3>
          <div className="space-y-3">
            {[
              { code: 'FDOC-008', name: 'Guantes de Nitrilo Talla L (x100)', brand: 'Family Doctor', stock: 600, daysWithoutSale: 45 },
              { code: 'TUIN-009', name: 'Biberón Tuinies 250ml AntICólicos', brand: 'Tuinies', stock: 420, daysWithoutSale: 38 },
            ].map(prod => (
              <div key={prod.code} className="flex items-center justify-between p-3 rounded-lg bg-slate-900/80 border border-slate-800">
                <div>
                  <p className="font-semibold text-white text-xs">{prod.name}</p>
                  <span className="text-[10px] text-slate-400">{prod.brand} • Stock: {prod.stock} u.</span>
                </div>
                <div className="text-right">
                  <span className="px-2 py-0.5 rounded text-[10px] bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    {prod.daysWithoutSale} días sin venta
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
