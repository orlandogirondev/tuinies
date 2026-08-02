import React, { useState } from 'react';
import { Building2, Search, Plus, MapPin, Phone, Mail, FileText, ChevronRight } from 'lucide-react';

interface Branch {
  id: string;
  name: string;
  address: string;
  phone: string;
}

interface Contact {
  name: string;
  phone: string;
  email: string;
  role: string;
}

interface Client {
  id: string;
  commercialName: string;
  businessName: string;
  ruc: string;
  dni?: string;
  category: 'Bodega' | 'Mayorista' | 'Distribuidores';
  zone: string;
  address: string;
  phone: string;
  email: string;
  points: number;
  branches: Branch[];
  contacts: Contact[];
}

export const ClientsPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);

  const mockClients: Client[] = [
    {
      id: 'CL-001',
      commercialName: 'Supermercado El Sol',
      businessName: 'Inversiones El Sol S.A.C.',
      ruc: '20601234567',
      category: 'Mayorista',
      zone: 'Zona Norte - Chiclayo',
      address: 'Av. Balta 1240, Chiclayo',
      phone: '+51 987 654 321',
      email: 'ventas@elsol.pe',
      points: 1250,
      branches: [
        { id: 'b1', name: 'Sucursal Balta', address: 'Av. Balta 1240', phone: '074-234567' },
        { id: 'b2', name: 'Sucursal Moshoqueque', address: 'Calle 8 N° 450', phone: '074-876543' }
      ],
      contacts: [
        { name: 'Marcos Ruiz', phone: '987654321', email: 'mruiz@elsol.pe', role: 'Gerente Compras' },
        { name: 'Ana Mendoza', phone: '912345678', email: 'amendoza@elsol.pe', role: 'Jefa Almacén' }
      ]
    },
    {
      id: 'CL-002',
      commercialName: 'Bodega La Esquina',
      businessName: 'Comercial La Esquina E.I.R.L.',
      ruc: '10456789012',
      dni: '45678901',
      category: 'Bodega',
      zone: 'Zona Centro - Lima',
      address: 'Jr. Huallaga 560, Lima',
      phone: '+51 912 345 678',
      email: 'contacto@laesquina.pe',
      points: 480,
      branches: [
        { id: 'b3', name: 'Tienda Principal', address: 'Jr. Huallaga 560', phone: '01-4281234' }
      ],
      contacts: [
        { name: 'Lucía Torres', phone: '912345678', email: 'lucia@laesquina.pe', role: 'Propietaria' }
      ]
    },
    {
      id: 'CL-003',
      commercialName: 'Ferretería Industrial Sur',
      businessName: 'Distribuidora Industrial Sur S.R.L.',
      ruc: '20554433221',
      category: 'Mayorista',
      zone: 'Zona Sur - Arequipa',
      address: 'Av. Ejército 890, Arequipa',
      phone: '+51 954 112 233',
      email: 'compras@industrialsur.pe',
      points: 2150,
      branches: [
        { id: 'b4', name: 'Sede Yanahuara', address: 'Av. Ejército 890', phone: '054-253647' }
      ],
      contacts: [
        { name: 'Jorge Benavides', phone: '954112233', email: 'jbenavides@industrialsur.pe', role: 'Administrador' }
      ]
    }
  ];

  const filteredClients = mockClients.filter(c => {
    const matchesSearch = c.commercialName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          c.ruc.includes(searchTerm) ||
                          c.businessName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = categoryFilter === 'ALL' || c.category === categoryFilter;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Building2 className="w-5 h-5 text-indigo-400" />
            Gestión de Clientes B2B
          </h2>
          <p className="text-xs text-slate-400">
            Administra los clientes, razones sociales, categorías, sucursales y contactos.
          </p>
        </div>
        <button className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs px-4 py-2.5 rounded-lg flex items-center gap-2 transition-all shadow-md shadow-indigo-600/30">
          <Plus className="w-4 h-4" />
          Registrar Nuevo Cliente
        </button>
      </div>

      {/* Filters */}
      <div className="glass-panel p-4 rounded-xl border border-slate-800 flex flex-col md:flex-row gap-3 items-center justify-between">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Buscar por Nombre, RUC o Razón Social..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700/80 rounded-lg pl-9 pr-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
          />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <span className="text-xs text-slate-400 font-medium">Categoría:</span>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="bg-slate-900 border border-slate-700/80 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
          >
            <option value="ALL">Todas las categorías</option>
            <option value="Bodega">Bodega</option>
            <option value="Mayorista">Mayorista</option>
            <option value="Distribuidores">Distribuidores</option>
          </select>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Clients Table */}
        <div className="lg:col-span-2 glass-panel rounded-xl p-5 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-white text-sm">Lista de Clientes ({filteredClients.length})</h3>
            <span className="text-[11px] text-slate-400">Selecciona un cliente para ver detalles</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="text-slate-400 border-b border-slate-800 uppercase text-[10px]">
                <tr>
                  <th className="py-2.5 px-3">Cliente / Razón Social</th>
                  <th className="py-2.5 px-3">RUC / DNI</th>
                  <th className="py-2.5 px-3">Categoría</th>
                  <th className="py-2.5 px-3">Zona</th>
                  <th className="py-2.5 px-3">Puntos</th>
                  <th className="py-2.5 px-3 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                {filteredClients.map((client) => (
                  <tr
                    key={client.id}
                    onClick={() => setSelectedClient(client)}
                    className={`cursor-pointer transition-colors ${
                      selectedClient?.id === client.id ? 'bg-indigo-950/40 border-l-2 border-indigo-500' : 'hover:bg-slate-800/40'
                    }`}
                  >
                    <td className="py-3 px-3">
                      <p className="font-semibold text-white">{client.commercialName}</p>
                      <p className="text-[11px] text-slate-400">{client.businessName}</p>
                    </td>
                    <td className="py-3 px-3 font-mono text-slate-300">{client.ruc}</td>
                    <td className="py-3 px-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                        client.category === 'Mayorista'
                          ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                          : 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                      }`}>
                        {client.category}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-slate-400">{client.zone}</td>
                    <td className="py-3 px-3 font-bold text-amber-400">{client.points} pts</td>
                    <td className="py-3 px-3 text-right">
                      <ChevronRight className="w-4 h-4 text-slate-500 inline-block" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Selected Client Detail Card */}
        <div className="glass-panel rounded-xl p-5 border border-slate-800 space-y-4">
          {selectedClient ? (
            <div className="space-y-4">
              <div className="border-b border-slate-800 pb-3">
                <span className="text-[10px] font-bold tracking-wider text-indigo-400 uppercase">{selectedClient.id}</span>
                <h3 className="font-bold text-lg text-white">{selectedClient.commercialName}</h3>
                <p className="text-xs text-slate-400">{selectedClient.businessName}</p>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex items-center gap-2 text-slate-300">
                  <FileText className="w-4 h-4 text-indigo-400" />
                  <span className="font-mono">RUC: {selectedClient.ruc}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-300">
                  <MapPin className="w-4 h-4 text-indigo-400" />
                  <span>{selectedClient.address}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-300">
                  <Phone className="w-4 h-4 text-indigo-400" />
                  <span>{selectedClient.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-300">
                  <Mail className="w-4 h-4 text-indigo-400" />
                  <span>{selectedClient.email}</span>
                </div>
              </div>

              {/* Branches section */}
              <div className="pt-2 border-t border-slate-800">
                <h4 className="font-semibold text-xs text-slate-200 mb-2">Sucursales Registradas ({selectedClient.branches.length})</h4>
                <div className="space-y-2">
                  {selectedClient.branches.map(b => (
                    <div key={b.id} className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800 text-xs">
                      <p className="font-semibold text-slate-200">{b.name}</p>
                      <p className="text-[11px] text-slate-400">{b.address}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contacts section */}
              <div className="pt-2 border-t border-slate-800">
                <h4 className="font-semibold text-xs text-slate-200 mb-2">Contactos ({selectedClient.contacts.length})</h4>
                <div className="space-y-2">
                  {selectedClient.contacts.map((c, i) => (
                    <div key={i} className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800 text-xs">
                      <div className="flex justify-between">
                        <span className="font-semibold text-slate-200">{c.name}</span>
                        <span className="text-[10px] text-indigo-300 bg-indigo-500/10 px-1.5 py-0.5 rounded">{c.role}</span>
                      </div>
                      <p className="text-[11px] text-slate-400">{c.phone} • {c.email}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 space-y-3">
              <Building2 className="w-10 h-10 text-slate-600 mx-auto" />
              <p className="text-xs text-slate-400">Selecciona un cliente de la lista para ver sus sucursales, contactos y puntos.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
