import React from 'react';
import { Key, Globe, Shield, Database, Cloud, RefreshCw } from 'lucide-react';

export const SettingsPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-white">Configuración e Infraestructura Firebase</h2>
        <p className="text-xs text-slate-400">Estado de servicios, credenciales de proyecto y enlaces de despliegue.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Firebase Services Status */}
        <div className="glass-panel p-5 rounded-xl border border-slate-800 space-y-4">
          <h3 className="font-bold text-slate-200 text-sm flex items-center gap-2">
            <Cloud className="w-4 h-4 text-indigo-400" /> Estado de Servicios Firebase
          </h3>

          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between p-3 bg-slate-900/80 rounded-lg border border-slate-800">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-emerald-400" />
                <span className="font-medium text-slate-200">Firebase Authentication</span>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-500/20 text-emerald-300 font-mono">Activo</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-slate-900/80 rounded-lg border border-slate-800">
              <div className="flex items-center gap-2">
                <Database className="w-4 h-4 text-emerald-400" />
                <span className="font-medium text-slate-200">Cloud Firestore Database</span>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-500/20 text-emerald-300 font-mono">Activo (US-Central)</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-slate-900/80 rounded-lg border border-slate-800">
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-emerald-400" />
                <span className="font-medium text-slate-200">Firebase Hosting</span>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-500/20 text-emerald-300 font-mono">Hosting Activo</span>
            </div>
          </div>
        </div>

        {/* Project Keys & Env Vars */}
        <div className="glass-panel p-5 rounded-xl border border-slate-800 space-y-4">
          <h3 className="font-bold text-slate-200 text-sm flex items-center gap-2">
            <Key className="w-4 h-4 text-amber-400" /> Identificadores de Proyecto
          </h3>

          <div className="space-y-3 text-xs">
            <div>
              <label className="block text-[11px] text-slate-400 mb-1">Project ID</label>
              <input
                type="text"
                readOnly
                value="tuinies-app"
                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-slate-300 font-mono text-xs focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] text-slate-400 mb-1">Storage Bucket</label>
              <input
                type="text"
                readOnly
                value="tuinies-app.appspot.com"
                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-slate-300 font-mono text-xs focus:outline-none"
              />
            </div>

            <div className="pt-2">
              <button className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all">
                <RefreshCw className="w-3.5 h-3.5" /> Sincronizar Reglas con Firebase CLI
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
