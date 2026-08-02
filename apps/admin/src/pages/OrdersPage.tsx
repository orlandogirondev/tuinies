import React, { useState } from 'react';
import { ShoppingCart, Printer, Search } from 'lucide-react';

interface OrderItem {
  code: string;
  name: string;
  unitPrice: number;
  quantity: number;
  subtotal: number;
}

interface Order {
  id: string;
  orderNumber: string;
  clientName: string;
  clientRuc: string;
  sellerName: string;
  date: string;
  status: 'Borrador' | 'Confirmado (Reserva)' | 'Facturado' | 'Entregado';
  total: number;
  items: OrderItem[];
}

export const OrdersPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const mockOrders: Order[] = [
    {
      id: '1',
      orderNumber: 'PED-2026-0891',
      clientName: 'Supermercado El Sol',
      clientRuc: '20601234567',
      sellerName: 'Marcos Ruiz',
      date: '02 Ago 2026, 09:30 AM',
      status: 'Confirmado (Reserva)',
      total: 3500.00,
      items: [
        { code: 'TUIN-001', name: 'Pañales Tuinies Premium Talla M (x40)', unitPrice: 39.50, quantity: 50, subtotal: 1975.00 },
        { code: 'TUIN-002', name: 'Toallitas Húmedas Tuinies Aloe Vera (x80)', unitPrice: 10.20, quantity: 150, subtotal: 1525.00 },
      ]
    },
    {
      id: '2',
      orderNumber: 'PED-2026-0890',
      clientName: 'Distribuidora Norte',
      clientRuc: '20443322110',
      sellerName: 'Laura Benítez',
      date: '02 Ago 2026, 08:15 AM',
      status: 'Borrador',
      total: 1200.50,
      items: [
        { code: 'FDOC-002', name: 'Mascarillas Quirúrgicas Family Doctor (x50)', unitPrice: 21.00, quantity: 50, subtotal: 1050.00 },
      ]
    },
    {
      id: '3',
      orderNumber: 'PED-2026-0888',
      clientName: 'Tienda La Esquina',
      clientRuc: '10456789012',
      sellerName: 'Marcos Ruiz',
      date: '01 Ago 2026, 04:45 PM',
      status: 'Facturado',
      total: 850.00,
      items: [
        { code: 'TUIN-001', name: 'Pañales Tuinies Premium Talla M (x40)', unitPrice: 42.00, quantity: 20, subtotal: 840.00 },
      ]
    }
  ];

  const filteredOrders = mockOrders.filter(o => {
    const matchesSearch = o.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          o.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          o.sellerName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || o.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handlePrintPDF = (order: Order) => {
    const windowPrint = window.open('', '', 'width=800,height=600');
    if (!windowPrint) return;
    windowPrint.document.write(`
      <html>
        <head>
          <title>Resumen de Pedido ${order.orderNumber} - Tuinies</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 20px; color: #333; }
            h1 { color: #4F46E5; }
            .header { border-bottom: 2px solid #ddd; padding-bottom: 10px; margin-bottom: 20px; }
            table { width: 100%; border-collapse: collapse; margin-top: 15px; }
            th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
            th { background-color: #f3f4f6; }
            .total { text-align: right; font-size: 16px; font-weight: bold; margin-top: 15px; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>DISTRIBUIDORA TUINIES S.A.C.</h1>
            <p><strong>Resumen de Pedido:</strong> ${order.orderNumber}</p>
            <p><strong>Cliente:</strong> ${order.clientName} (RUC: ${order.clientRuc})</p>
            <p><strong>Vendedor:</strong> ${order.sellerName}</p>
            <p><strong>Fecha:</strong> ${order.date}</p>
            <p><strong>Estado:</strong> ${order.status}</p>
          </div>
          <table>
            <thead>
              <tr>
                <th>Código</th>
                <th>Producto</th>
                <th>Precio Unit.</th>
                <th>Cantidad</th>
                <th>Subtotal</th>
              </tr>
            </thead>
            <tbody>
              ${order.items.map(i => `
                <tr>
                  <td>${i.code}</td>
                  <td>${i.name}</td>
                  <td>S/ ${i.unitPrice.toFixed(2)}</td>
                  <td>${i.quantity}</td>
                  <td>S/ ${i.subtotal.toFixed(2)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
          <div class="total">
            Total General: S/ ${order.total.toFixed(2)}
          </div>
        </body>
      </html>
    `);
    windowPrint.document.close();
    windowPrint.focus();
    windowPrint.print();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-indigo-400" />
            Gestión de Pedidos y Facturación
          </h2>
          <p className="text-xs text-slate-400">
            Revisión de pedidos tomados en campo, estado de reserva e impresión de resúmenes en PDF.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="glass-panel p-4 rounded-xl border border-slate-800 flex flex-col md:flex-row gap-3 items-center justify-between">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Buscar por N° Pedido, Cliente o Vendedor..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700/80 rounded-lg pl-9 pr-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="bg-slate-900 border border-slate-700/80 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
        >
          <option value="ALL">Todos los estados</option>
          <option value="Borrador">Borrador</option>
          <option value="Confirmado (Reserva)">Confirmado (Reserva)</option>
          <option value="Facturado">Facturado</option>
          <option value="Entregado">Entregado</option>
        </select>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Orders Table */}
        <div className="lg:col-span-2 glass-panel rounded-xl p-5 border border-slate-800 space-y-4">
          <h3 className="font-semibold text-white text-sm">Listado de Pedidos ({filteredOrders.length})</h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="text-slate-400 border-b border-slate-800 uppercase text-[10px]">
                <tr>
                  <th className="py-2.5 px-3">N° Pedido</th>
                  <th className="py-2.5 px-3">Cliente</th>
                  <th className="py-2.5 px-3">Vendedor</th>
                  <th className="py-2.5 px-3">Monto Total</th>
                  <th className="py-2.5 px-3">Estado</th>
                  <th className="py-2.5 px-3 text-right">PDF</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                {filteredOrders.map((order) => (
                  <tr
                    key={order.id}
                    onClick={() => setSelectedOrder(order)}
                    className={`cursor-pointer transition-colors ${
                      selectedOrder?.id === order.id ? 'bg-indigo-950/40 border-l-2 border-indigo-500' : 'hover:bg-slate-800/40'
                    }`}
                  >
                    <td className="py-3 px-3 font-mono font-semibold text-indigo-400">{order.orderNumber}</td>
                    <td className="py-3 px-3">
                      <p className="font-semibold text-white">{order.clientName}</p>
                      <p className="text-[10px] text-slate-400">{order.date}</p>
                    </td>
                    <td className="py-3 px-3 text-slate-300">{order.sellerName}</td>
                    <td className="py-3 px-3 font-bold text-white">S/ {order.total.toFixed(2)}</td>
                    <td className="py-3 px-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                        order.status === 'Confirmado (Reserva)' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' :
                        order.status === 'Facturado' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' :
                        'bg-slate-800 text-slate-400'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-right">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handlePrintPDF(order);
                        }}
                        className="p-1.5 rounded hover:bg-slate-800 text-slate-400 hover:text-indigo-400 transition-colors"
                        title="Imprimir PDF Resumen"
                      >
                        <Printer className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Selected Order Detail Sidebar */}
        <div className="glass-panel rounded-xl p-5 border border-slate-800 space-y-4">
          {selectedOrder ? (
            <div className="space-y-4">
              <div className="flex justify-between items-start border-b border-slate-800 pb-3">
                <div>
                  <span className="text-[10px] font-bold text-indigo-400 uppercase font-mono">{selectedOrder.orderNumber}</span>
                  <h3 className="font-bold text-base text-white">{selectedOrder.clientName}</h3>
                  <p className="text-xs text-slate-400">RUC: {selectedOrder.clientRuc}</p>
                </div>
                <button
                  onClick={() => handlePrintPDF(selectedOrder)}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all"
                >
                  <Printer className="w-3.5 h-3.5" /> PDF
                </button>
              </div>

              <div className="space-y-2 text-xs">
                <p><span className="text-slate-400">Vendedor:</span> <strong className="text-slate-200">{selectedOrder.sellerName}</strong></p>
                <p><span className="text-slate-400">Fecha Pedido:</span> <strong className="text-slate-200">{selectedOrder.date}</strong></p>
                <p><span className="text-slate-400">Estado:</span> <strong className="text-amber-400">{selectedOrder.status}</strong></p>
              </div>

              <div className="pt-2 border-t border-slate-800">
                <h4 className="font-semibold text-xs text-slate-200 mb-2">Detalle de Ítems del Pedido</h4>
                <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                  {selectedOrder.items.map((item, idx) => (
                    <div key={idx} className="bg-slate-900 p-2.5 rounded-lg border border-slate-800 text-xs flex justify-between">
                      <div>
                        <p className="font-semibold text-slate-200">{item.name}</p>
                        <p className="text-[10px] text-slate-400">{item.quantity} u. x S/ {item.unitPrice.toFixed(2)}</p>
                      </div>
                      <span className="font-bold text-white">S/ {item.subtotal.toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 flex justify-between items-center">
                <span className="text-xs text-slate-400 font-medium">Total Pedido:</span>
                <span className="text-xl font-bold text-emerald-400">S/ {selectedOrder.total.toFixed(2)}</span>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 space-y-3">
              <ShoppingCart className="w-10 h-10 text-slate-600 mx-auto" />
              <p className="text-xs text-slate-400">Selecciona un pedido para ver el detalle de productos e imprimir el PDF.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
