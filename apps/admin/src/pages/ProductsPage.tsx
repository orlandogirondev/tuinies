import React, { useState } from 'react';
import { Package, Search, Plus, AlertTriangle } from 'lucide-react';

interface Product {
  id: string;
  code: string;
  sku: string;
  name: string;
  brand: 'Tuinies' | 'Family Doctor';
  category: string;
  priceList1: number; // Estándar
  priceList2: number; // Mayorista
  priceList3: number; // Especial
  promoPrice?: number;
  stock: number;
  reservedStock: number;
  unit: string;
  imageUrl: string;
}

export const ProductsPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [brandFilter, setBrandFilter] = useState('ALL');
  const [activePriceList, setActivePriceList] = useState<'l1' | 'l2' | 'l3'>('l1');

  const mockProducts: Product[] = [
    {
      id: 'PROD-01',
      code: 'TUIN-001',
      sku: 'SKU-TUIN-PAN-M',
      name: 'Pañales Tuinies Premium Talla M (x40)',
      brand: 'Tuinies',
      category: 'Cuidado Bebé',
      priceList1: 45.00,
      priceList2: 39.50,
      priceList3: 36.00,
      promoPrice: 42.00,
      stock: 450,
      reservedStock: 30,
      unit: 'Paquete',
      imageUrl: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=150&auto=format&fit=crop&q=60'
    },
    {
      id: 'PROD-02',
      code: 'TUIN-002',
      sku: 'SKU-TUIN-TOA-80',
      name: 'Toallitas Húmedas Tuinies Aloe Vera (x80)',
      brand: 'Tuinies',
      category: 'Higiene Infantil',
      priceList1: 12.50,
      priceList2: 10.20,
      priceList3: 9.00,
      stock: 1200,
      reservedStock: 150,
      unit: 'Pack',
      imageUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=150&auto=format&fit=crop&q=60'
    },
    {
      id: 'PROD-03',
      code: 'FDOC-001',
      sku: 'SKU-FDOC-ALC-70',
      name: 'Alcohol en Gel Family Doctor 500ml',
      brand: 'Family Doctor',
      category: 'Cuidado Personal',
      priceList1: 18.00,
      priceList2: 15.50,
      priceList3: 13.80,
      promoPrice: 16.00,
      stock: 0, // Sin stock
      reservedStock: 0,
      unit: 'Frasco',
      imageUrl: 'https://images.unsplash.com/photo-1608248597260-50d4f3b7b3b4?w=150&auto=format&fit=crop&q=60'
    },
    {
      id: 'PROD-04',
      code: 'FDOC-002',
      sku: 'SKU-FDOC-MAS-50',
      name: 'Mascarillas Quirúrgicas Family Doctor (x50)',
      brand: 'Family Doctor',
      category: 'Protección Médica',
      priceList1: 25.00,
      priceList2: 21.00,
      priceList3: 19.50,
      stock: 800,
      reservedStock: 40,
      unit: 'Caja',
      imageUrl: 'https://images.unsplash.com/photo-1586942593568-29364ef3789f?w=150&auto=format&fit=crop&q=60'
    }
  ];

  const filteredProducts = mockProducts.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          p.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          p.sku.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesBrand = brandFilter === 'ALL' || p.brand === brandFilter;
    return matchesSearch && matchesBrand;
  });

  const getPrice = (p: Product) => {
    if (activePriceList === 'l2') return p.priceList2;
    if (activePriceList === 'l3') return p.priceList3;
    return p.priceList1;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Package className="w-5 h-5 text-indigo-400" />
            Catálogo de Productos y Listas de Precios
          </h2>
          <p className="text-xs text-slate-400">
            Administración de marcas (Tuinies, Family Doctor), 3 listas de precios B2B y control de stock.
          </p>
        </div>
        <button className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs px-4 py-2.5 rounded-lg flex items-center gap-2 transition-all shadow-md shadow-indigo-600/30">
          <Plus className="w-4 h-4" />
          Agregar Nuevo Producto
        </button>
      </div>

      {/* Filters & Price List Toggle */}
      <div className="glass-panel p-4 rounded-xl border border-slate-800 flex flex-col lg:flex-row gap-4 items-center justify-between">
        <div className="flex flex-col md:flex-row gap-3 w-full lg:w-auto">
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Buscar por Nombre, Código o SKU..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700/80 rounded-lg pl-9 pr-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <select
            value={brandFilter}
            onChange={(e) => setBrandFilter(e.target.value)}
            className="bg-slate-900 border border-slate-700/80 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
          >
            <option value="ALL">Todas las marcas</option>
            <option value="Tuinies">Tuinies</option>
            <option value="Family Doctor">Family Doctor</option>
          </select>
        </div>

        {/* Price List Selector */}
        <div className="flex items-center gap-2 bg-slate-900 p-1 rounded-lg border border-slate-800">
          <span className="text-[11px] text-slate-400 px-2 font-medium">Ver Lista:</span>
          <button
            onClick={() => setActivePriceList('l1')}
            className={`px-3 py-1 rounded text-xs font-semibold transition-all ${
              activePriceList === 'l1' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Lista 1 (Estándar)
          </button>
          <button
            onClick={() => setActivePriceList('l2')}
            className={`px-3 py-1 rounded text-xs font-semibold transition-all ${
              activePriceList === 'l2' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Lista 2 (Mayorista)
          </button>
          <button
            onClick={() => setActivePriceList('l3')}
            className={`px-3 py-1 rounded text-xs font-semibold transition-all ${
              activePriceList === 'l3' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Lista 3 (Especial)
          </button>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredProducts.map((product) => {
          const isOutOfStock = product.stock <= 0;
          const available = product.stock - product.reservedStock;
          const price = getPrice(product);

          return (
            <div
              key={product.id}
              className={`glass-panel p-4 rounded-xl border transition-all flex flex-col justify-between space-y-3 ${
                isOutOfStock ? 'border-rose-900/40 bg-rose-950/10' : 'border-slate-800 hover:border-slate-700'
              }`}
            >
              <div>
                <div className="flex justify-between items-start mb-2">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    product.brand === 'Tuinies' ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30' : 'bg-teal-500/20 text-teal-300 border border-teal-500/30'
                  }`}>
                    {product.brand}
                  </span>
                  {isOutOfStock ? (
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30 flex items-center gap-1">
                      <AlertTriangle className="w-3 h-3" /> Sin Stock
                    </span>
                  ) : (
                    <span className="text-[11px] text-emerald-400 font-medium">
                      Stock: {available} {product.unit}s
                    </span>
                  )}
                </div>

                <h3 className="font-semibold text-white text-sm leading-snug line-clamp-2">{product.name}</h3>
                <p className="text-[11px] text-slate-400 font-mono mt-1">
                  Código: {product.code} | {product.sku}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-slate-400 font-medium uppercase">
                    Precio ({activePriceList === 'l1' ? 'Lista 1' : activePriceList === 'l2' ? 'Lista 2' : 'Lista 3'})
                  </p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-lg font-bold text-white">S/ {price.toFixed(2)}</span>
                    {product.promoPrice && activePriceList === 'l1' && (
                      <span className="text-xs text-amber-400 font-semibold line-through">S/ {product.promoPrice.toFixed(2)}</span>
                    )}
                  </div>
                </div>
                <span className="text-[11px] text-slate-500 bg-slate-900 px-2 py-1 rounded border border-slate-800">
                  {product.unit}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
