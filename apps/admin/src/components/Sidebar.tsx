import React from 'react';
import { 
  LayoutDashboard, 
  Smartphone,
  Users, 
  Building2,
  Package, 
  Warehouse, 
  ShoppingCart, 
  Award, 
  MapPin, 
  BarChart3, 
  Tag, 
  Bell, 
  Settings, 
  ShieldCheck, 
  LogOut,
  Sparkles
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard B2B', icon: LayoutDashboard },
    { id: 'mobile', label: 'App Móvil (Simulador)', icon: Smartphone },
    { id: 'clients', label: 'Gestión de Clientes', icon: Building2 },
    { id: 'sellers', label: 'Vendedores y Rutas', icon: MapPin },
    { id: 'products', label: 'Catálogo Productos', icon: Package },
    { id: 'inventory', label: 'Gestión Inventario', icon: Warehouse },
    { id: 'orders', label: 'Pedidos y Facturas', icon: ShoppingCart },
    { id: 'promotions', label: 'Promociones', icon: Tag },
    { id: 'loyalty', label: 'Programa Fidelización', icon: Award },
    { id: 'reports', label: 'Reportes B2B', icon: BarChart3 },
    { id: 'users', label: 'Usuarios y Permisos', icon: Users },
    { id: 'notifications', label: 'Notificaciones Push', icon: Bell },
    { id: 'settings', label: 'Configuración', icon: Settings },
  ];

  return (
    <aside className="w-64 glass-panel h-screen flex flex-col justify-between p-4 border-r border-slate-800 shrink-0 sticky top-0 overflow-y-auto">
      <div>
        {/* Brand */}
        <div className="flex items-center gap-3 px-3 py-4 mb-4 border-b border-slate-800">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-lg text-white leading-tight">Tuinies B2B</h1>
            <p className="text-xs text-indigo-400 font-medium">Panel Administrativo</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-xs transition-all duration-200 ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 font-semibold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer Info / Admin Card */}
      <div className="space-y-3 pt-4 border-t border-slate-800">
        <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-slate-800/40 border border-slate-700/50">
          <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xs">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-slate-200 truncate">Firebase Admin</p>
            <p className="text-[10px] text-emerald-400 font-mono">Conectado (Active)</p>
          </div>
        </div>

        <button className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium text-slate-400 hover:text-rose-400 transition-colors">
          <LogOut className="w-4 h-4" />
          Cerrar Sesión
        </button>
      </div>
    </aside>
  );
};
