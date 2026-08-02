import React, { useState } from 'react';
import { Smartphone, Store, ShoppingCart, Users, Award, ArrowLeft, TrendingUp, Lock, CheckCircle2, Plus } from 'lucide-react';

export const MobileAppSimulator: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<'login' | 'dashboard' | 'orders' | 'loyalty' | 'clients'>('dashboard');
  const [cartCount, setCartCount] = useState(0);
  const [cartTotal, setCartTotal] = useState(0);
  const [priceList, setPriceList] = useState<1 | 2 | 3>(1);
  const [orderConfirmed, setOrderConfirmed] = useState(false);

  const products = [
    { id: 'P1', name: 'Pañales Tuinies Premium M (x40)', brand: 'Tuinies', l1: 45.0, l2: 39.5, l3: 36.0, stock: 450, unit: 'Paquete' },
    { id: 'P2', name: 'Toallitas Húmedas Tuinies Aloe (x80)', brand: 'Tuinies', l1: 12.5, l2: 10.2, l3: 9.0, stock: 1200, unit: 'Pack' },
    { id: 'P3', name: 'Mascarillas Quirúrgicas Family Doctor', brand: 'Family Doctor', l1: 25.0, l2: 21.0, l3: 19.5, stock: 800, unit: 'Caja' },
  ];

  const addToCart = (p: typeof products[0]) => {
    const price = priceList === 2 ? p.l2 : priceList === 3 ? p.l3 : p.l1;
    setCartCount(prev => prev + 1);
    setCartTotal(prev => prev + price);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Smartphone className="w-5 h-5 text-indigo-400" />
            Simulador de Aplicación Móvil (Tuinies Sales)
          </h2>
          <p className="text-xs text-slate-400">
            Prueba de la app móvil interactiva en tiempo real (Vendedor y Cliente).
          </p>
        </div>

        {/* Screen Switcher */}
        <div className="flex items-center gap-1.5 bg-slate-900 p-1.5 rounded-xl border border-slate-800">
          <button
            onClick={() => setCurrentScreen('login')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              currentScreen === 'login' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            1. Login
          </button>
          <button
            onClick={() => setCurrentScreen('dashboard')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              currentScreen === 'dashboard' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            2. Dashboard Vendedor
          </button>
          <button
            onClick={() => setCurrentScreen('orders')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              currentScreen === 'orders' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            3. Tomar Pedido
          </button>
          <button
            onClick={() => setCurrentScreen('loyalty')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              currentScreen === 'loyalty' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            4. Fidelización & Puntos
          </button>
        </div>
      </div>

      {/* Simulator Device Container */}
      <div className="flex justify-center items-center py-4">
        {/* Mobile Phone Mockup Frame */}
        <div className="w-[375px] h-[740px] bg-slate-900 rounded-[44px] p-3 border-4 border-slate-700 shadow-2xl relative flex flex-col overflow-hidden">
          {/* Top Notch / Island */}
          <div className="w-32 h-5 bg-slate-800 rounded-full mx-auto mb-2 shrink-0 z-30 flex items-center justify-center">
            <div className="w-3 h-3 bg-slate-900 rounded-full mr-2" />
            <div className="w-2 h-2 bg-slate-900 rounded-full" />
          </div>

          {/* Screen Display Content */}
          <div className="flex-1 bg-slate-50 text-slate-900 rounded-[32px] overflow-y-auto relative flex flex-col">
            {/* SCREEN 1: LOGIN (Matching Mockup 1) */}
            {currentScreen === 'login' && (
              <div className="flex-1 p-6 flex flex-col justify-center items-center bg-slate-50">
                <div className="w-full bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-center space-y-4">
                  <div className="w-12 h-12 bg-blue-50 border border-blue-100 rounded-xl flex items-center justify-center mx-auto text-blue-600">
                    <Store className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">Tuinies</h3>
                    <p className="text-xs text-slate-500">Gestión Inteligente de ventas</p>
                  </div>

                  <div className="space-y-3 text-left">
                    <div>
                      <label className="text-[11px] font-bold text-slate-700 block mb-1">Correo Electrónico</label>
                      <input
                        type="email"
                        defaultValue="marcos@tuinies.pe"
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-blue-600"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <label className="text-[11px] font-bold text-slate-700">Contraseña</label>
                        <span className="text-[10px] font-bold text-blue-600 cursor-pointer">¿Olvidaste tu contraseña?</span>
                      </div>
                      <input
                        type="password"
                        defaultValue="••••••••"
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-blue-600"
                      />
                    </div>
                  </div>

                  <button
                    onClick={() => setCurrentScreen('dashboard')}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs py-3 rounded-xl shadow-md transition-all"
                  >
                    Iniciar Sesión
                  </button>

                  <p className="text-[11px] text-slate-500">
                    ¿No tienes una cuenta? <span className="font-bold text-blue-600 cursor-pointer">Contacta a soporte</span>
                  </p>
                </div>
              </div>
            )}

            {/* SCREEN 2: SELLER DASHBOARD (Matching Mockup 2) */}
            {currentScreen === 'dashboard' && (
              <div className="flex-1 flex flex-col justify-between bg-slate-50">
                <div className="p-4 space-y-4">
                  {/* Top Bar */}
                  <div className="flex justify-between items-center bg-white p-3 rounded-xl border border-slate-200 shadow-2xs">
                    <div className="flex items-center gap-2 text-blue-600 font-bold text-sm">
                      <Store className="w-5 h-5" />
                      <span>VentasPro</span>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xs">
                      MR
                    </div>
                  </div>

                  {/* Greeting */}
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">¡Hola, Marcos!</h3>
                    <p className="text-xs text-slate-500">Aquí tienes el resumen de tu actividad de hoy.</p>
                  </div>

                  {/* Ventas Totales Card */}
                  <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-bold text-slate-400 tracking-wider uppercase">Ventas Totales (Hoy)</span>
                      <div className="p-1.5 bg-blue-50 text-blue-600 rounded-lg">
                        <TrendingUp className="w-4 h-4" />
                      </div>
                    </div>
                    <p className="text-2xl font-bold text-blue-600">S/ 12,450.00</p>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-sky-100 text-sky-700">
                      ↑ 15% vs. ayer
                    </span>
                  </div>

                  {/* Pendientes Card */}
                  <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-bold text-slate-400 tracking-wider uppercase">Pendientes</span>
                      <div className="p-1.5 bg-rose-50 text-rose-600 rounded-lg">
                        <Lock className="w-4 h-4" />
                      </div>
                    </div>
                    <p className="text-3xl font-bold text-blue-600">8</p>
                    <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-rose-600 h-full w-[65%]" />
                    </div>
                    <p className="text-[10px] text-slate-500">Requieren atención hoy</p>
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-2">
                    <button
                      onClick={() => setCurrentScreen('orders')}
                      className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs py-3 rounded-xl flex items-center justify-center gap-2 shadow-sm"
                    >
                      <ShoppingCart className="w-4 h-4" /> Nuevo Pedido
                    </button>
                    <button
                      onClick={() => setCurrentScreen('clients')}
                      className="w-full bg-white border border-blue-200 text-blue-600 font-bold text-xs py-3 rounded-xl flex items-center justify-center gap-2"
                    >
                      <Users className="w-4 h-4" /> Mis Clientes
                    </button>
                  </div>

                  {/* Pedidos Recientes */}
                  <div className="bg-white p-4 rounded-2xl border border-slate-200 space-y-3">
                    <div className="flex justify-between items-center">
                      <h4 className="font-bold text-xs text-slate-900">Pedidos Recientes</h4>
                      <span className="text-[10px] font-bold text-blue-600">Ver todos</span>
                    </div>

                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between items-center p-2 rounded-lg bg-slate-50">
                        <div>
                          <p className="font-bold text-slate-900">Supermercado El Sol</p>
                          <p className="text-[10px] text-slate-500">S/ 3,500.00</p>
                        </div>
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-800">Entregado</span>
                      </div>

                      <div className="flex justify-between items-center p-2 rounded-lg bg-slate-50">
                        <div>
                          <p className="font-bold text-slate-900">Distribuidora Norte</p>
                          <p className="text-[10px] text-slate-500">S/ 1,200.50</p>
                        </div>
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-200 text-slate-700">En tránsito</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Navigation */}
                <div className="bg-white border-t border-slate-200 p-2 flex justify-around items-center shrink-0">
                  <button onClick={() => setCurrentScreen('dashboard')} className="flex flex-col items-center text-blue-600 font-bold">
                    <Store className="w-5 h-5" />
                    <span className="text-[9px]">Inicio</span>
                  </button>
                  <button onClick={() => setCurrentScreen('orders')} className="flex flex-col items-center text-slate-400 hover:text-blue-600">
                    <ShoppingCart className="w-5 h-5" />
                    <span className="text-[9px]">Pedidos</span>
                  </button>
                  <button onClick={() => setCurrentScreen('clients')} className="flex flex-col items-center text-slate-400 hover:text-blue-600">
                    <Users className="w-5 h-5" />
                    <span className="text-[9px]">Clientes</span>
                  </button>
                  <button onClick={() => setCurrentScreen('loyalty')} className="flex flex-col items-center text-slate-400 hover:text-blue-600">
                    <Award className="w-5 h-5" />
                    <span className="text-[9px]">Puntos</span>
                  </button>
                </div>
              </div>
            )}

            {/* SCREEN 3: ORDER CREATION */}
            {currentScreen === 'orders' && (
              <div className="flex-1 flex flex-col justify-between bg-slate-50 p-4 space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <button onClick={() => setCurrentScreen('dashboard')} className="p-1 rounded bg-slate-200">
                      <ArrowLeft className="w-4 h-4 text-slate-700" />
                    </button>
                    <h3 className="font-bold text-sm text-slate-900">Tomar Pedido B2B</h3>
                  </div>

                  <div className="bg-white p-3 rounded-xl border border-slate-200 text-xs space-y-2">
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase">Cliente:</span>
                      <p className="font-bold text-slate-900">Supermercado El Sol (Mayorista)</p>
                    </div>

                    <div className="flex justify-between items-center pt-2 border-t border-slate-100">
                      <span className="text-[10px] font-bold text-slate-500">Lista de Precios:</span>
                      <div className="flex gap-1">
                        <button
                          onClick={() => setPriceList(1)}
                          className={`px-2 py-0.5 rounded text-[10px] font-bold ${priceList === 1 ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'}`}
                        >
                          L1 Std
                        </button>
                        <button
                          onClick={() => setPriceList(2)}
                          className={`px-2 py-0.5 rounded text-[10px] font-bold ${priceList === 2 ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'}`}
                        >
                          L2 May
                        </button>
                        <button
                          onClick={() => setPriceList(3)}
                          className={`px-2 py-0.5 rounded text-[10px] font-bold ${priceList === 3 ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'}`}
                        >
                          L3 Esp
                        </button>
                      </div>
                    </div>
                  </div>

                  <h4 className="font-bold text-xs text-slate-700">Catálogo de Productos</h4>
                  <div className="space-y-2">
                    {products.map(p => {
                      const price = priceList === 2 ? p.l2 : priceList === 3 ? p.l3 : p.l1;
                      return (
                        <div key={p.id} className="bg-white p-3 rounded-xl border border-slate-200 flex justify-between items-center text-xs">
                          <div>
                            <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-blue-50 text-blue-600">{p.brand}</span>
                            <p className="font-bold text-slate-900 mt-1">{p.name}</p>
                            <p className="text-[10px] font-bold text-blue-600">S/ {price.toFixed(2)} / {p.unit}</p>
                          </div>
                          <button
                            onClick={() => addToCart(p)}
                            className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Cart Footer */}
                {cartCount > 0 && (
                  <div className="bg-white p-3 rounded-2xl border border-slate-200 space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-slate-600 font-bold">{cartCount} ítems agregados</span>
                      <span className="text-base font-bold text-blue-600">Total: S/ {cartTotal.toFixed(2)}</span>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => alert('Pedido guardado como Borrador localmente')}
                        className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold py-2.5 rounded-xl"
                      >
                        Borrador Offline
                      </button>
                      <button
                        onClick={() => {
                          setOrderConfirmed(true);
                          setCartCount(0);
                          setCartTotal(0);
                        }}
                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold py-2.5 rounded-xl shadow-md"
                      >
                        Confirmar Pedido
                      </button>
                    </div>
                  </div>
                )}

                {orderConfirmed && (
                  <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-xl text-center space-y-1">
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 mx-auto" />
                    <p className="font-bold text-xs text-emerald-900">¡Pedido Confirmado con Éxito!</p>
                    <p className="text-[10px] text-emerald-700">El stock ha pasado a estado de Reserva en Firestore.</p>
                  </div>
                )}
              </div>
            )}

            {/* SCREEN 4: LOYALTY (Matching Mockup 3) */}
            {currentScreen === 'loyalty' && (
              <div className="flex-1 bg-slate-50 p-4 space-y-4">
                <div className="flex items-center gap-2 text-slate-500 text-xs cursor-pointer" onClick={() => setCurrentScreen('dashboard')}>
                  <ArrowLeft className="w-4 h-4" />
                  <span>Volver a Clientes</span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900 leading-snug">Ferretería Industrial Sur</h3>
                  <p className="text-xs text-slate-500">Programa de Lealtad y Beneficios</p>
                </div>

                {/* Balance Card */}
                <div className="bg-white p-4 rounded-2xl border border-sky-100 shadow-xs space-y-3">
                  <span className="text-xs font-bold text-slate-700">Balance Actual</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-bold text-sky-600">1,250</span>
                    <span className="text-xs font-bold text-sky-600">Puntos</span>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-sky-100 text-sky-700">
                    <Award className="w-3 h-3" /> Nivel Plata
                  </span>

                  <div className="space-y-1 pt-2 border-t border-slate-100">
                    <div className="flex justify-between text-[10px]">
                      <span className="font-bold text-slate-700">Progreso a Nivel Oro</span>
                      <span className="text-slate-500">2,000 pts req.</span>
                    </div>
                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                      <div className="bg-sky-600 h-full w-[62.5%]" />
                    </div>
                    <p className="text-[9px] text-right text-slate-500">Faltan 750 puntos</p>
                  </div>
                </div>

                {/* Historial de Puntos Table */}
                <div className="bg-white p-4 rounded-2xl border border-slate-200 space-y-2">
                  <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                    <span className="font-bold text-xs text-slate-900">Historial de Puntos</span>
                    <span className="text-[10px] font-bold text-sky-600">Ver todo</span>
                  </div>

                  <div className="space-y-2 text-[10px]">
                    <div className="flex justify-between">
                      <span>12 Oct 2026</span>
                      <span className="font-medium text-slate-800">Compra Materiales</span>
                      <span className="font-bold text-sky-600">+150</span>
                    </div>
                    <div className="flex justify-between">
                      <span>05 Oct 2026</span>
                      <span className="font-medium text-slate-800">Canje: Descuento 5%</span>
                      <span className="font-bold text-rose-600">-300</span>
                    </div>
                    <div className="flex justify-between">
                      <span>28 Sep 2026</span>
                      <span className="font-medium text-slate-800">Bono Aniversario</span>
                      <span className="font-bold text-sky-600">+500</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
