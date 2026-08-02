import 'package:flutter/material.dart';
import '../models/models.dart';
import '../services/offline_service.dart';

class OrderCreationScreen extends StatefulWidget {
  const OrderCreationScreen({super.key});

  @override
  State<OrderCreationScreen> createState() => _OrderCreationScreenState();
}

class _OrderCreationScreenState extends State<OrderCreationScreen> {
  final OfflineService _offlineService = OfflineService();
  String _selectedClient = 'Supermercado El Sol';
  int _selectedPriceList = 1; // Lista 1 (Estándar), 2 (Mayorista), 3 (Especial)
  final List<OrderItemModel> _cart = [];

  final List<ProductModel> _products = [
    ProductModel(
      id: 'P-1',
      code: 'TUIN-001',
      sku: 'SKU-TUIN-PAN-M',
      name: 'Pañales Tuinies Premium Talla M (x40)',
      brand: 'Tuinies',
      category: 'Cuidado Bebé',
      priceList1: 45.00,
      priceList2: 39.50,
      priceList3: 36.00,
      promoPrice: 42.00,
      stock: 480,
      reservedStock: 30,
      unit: 'Paquete',
    ),
    ProductModel(
      id: 'P-2',
      code: 'TUIN-002',
      sku: 'SKU-TUIN-TOA-80',
      name: 'Toallitas Húmedas Tuinies Aloe Vera (x80)',
      brand: 'Tuinies',
      category: 'Higiene Infantil',
      priceList1: 12.50,
      priceList2: 10.20,
      priceList3: 9.00,
      stock: 1350,
      reservedStock: 150,
      unit: 'Pack',
    ),
    ProductModel(
      id: 'P-3',
      code: 'FDOC-002',
      sku: 'SKU-FDOC-MAS-50',
      name: 'Mascarillas Quirúrgicas Family Doctor (x50)',
      brand: 'Family Doctor',
      category: 'Protección Médica',
      priceList1: 25.00,
      priceList2: 21.00,
      priceList3: 19.50,
      stock: 840,
      reservedStock: 40,
      unit: 'Caja',
    ),
  ];

  double getPrice(ProductModel p) {
    if (_selectedPriceList == 2) return p.priceList2;
    if (_selectedPriceList == 3) return p.priceList3;
    return p.priceList1;
  }

  void _addToCart(ProductModel p) {
    setState(() {
      final existingIndex = _cart.indexWhere((item) => item.productId == p.id);
      if (existingIndex >= 0) {
        final existing = _cart[existingIndex];
        _cart[existingIndex] = OrderItemModel(
          productId: p.id,
          name: p.name,
          unitPrice: getPrice(p),
          quantity: existing.quantity + 1,
        );
      } else {
        _cart.add(OrderItemModel(
          productId: p.id,
          name: p.name,
          unitPrice: getPrice(p),
          quantity: 1,
        ));
      }
    });
  }

  double get totalCart => _cart.fold(0, (sum, i) => sum + i.subtotal);

  void _saveDraft() async {
    final newOrder = OrderModel(
      id: 'ORD-${DateTime.now().millisecondsSinceEpoch}',
      orderNumber: 'PED-BORRADOR-${DateTime.now().second}',
      clientId: 'CL-001',
      clientName: _selectedClient,
      sellerName: 'Marcos Ruiz',
      totalAmount: totalCart,
      status: 'Borrador',
      date: 'Hoy',
      items: _cart,
    );
    await _offlineService.saveDraftOrder(newOrder);

    if (mounted) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Pedido guardado como Borrador localmente (Offline)')),
      );
    }
  }

  void _confirmOrder() {
    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(
        content: Text('¡Pedido Confirmado! El inventario ha pasado a estado de Reserva.'),
        backgroundColor: Colors.green,
      ),
    );
    setState(() => _cart.clear());
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFFF8FAFC),
      appBar: AppBar(
        title: const Text('Nuevo Pedido B2B', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
        backgroundColor: Colors.white,
        elevation: 0.5,
      ),
      body: Column(
        children: [
          // Select Client & Price List Header
          Container(
            color: Colors.white,
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAlignment.start,
              children: [
                const Text('Cliente Seleccionado:', style: TextStyle(fontSize: 11, color: Color(0xFF64748B), fontWeight: FontWeight.bold)),
                DropdownButton<String>(
                  value: _selectedClient,
                  isExpanded: true,
                  items: ['Supermercado El Sol', 'Bodega La Esquina', 'Ferretería Industrial Sur']
                      .map((c) => DropdownMenuItem(value: c, child: Text(c, style: const TextStyle(fontWeight: FontWeight.bold))))
                      .toList(),
                  onChanged: (v) => setState(() => _selectedClient = v!),
                ),
                const SizedBox(height: 8),
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    const Text('Lista de Precios:', style: TextStyle(fontSize: 11, color: Color(0xFF64748B), fontWeight: FontWeight.bold)),
                    SegmentedButton<int>(
                      segments: const [
                        ButtonSegment(value: 1, label: Text('L1 Std')),
                        ButtonSegment(value: 2, label: Text('L2 May')),
                        ButtonSegment(value: 3, label: Text('L3 Esp')),
                      ],
                      selected: {_selectedPriceList},
                      onSelectionChanged: (set) => setState(() => _selectedPriceList = set.first),
                    ),
                  ],
                ),
              ],
            ),
          ),
          const Divider(height: 1),

          // Product List Catalog
          Expanded(
            child: ListView.builder(
              padding: const EdgeInsets.all(16),
              itemCount: _products.length,
              itemBuilder: (context, idx) {
                final p = _products[idx];
                final price = getPrice(p);
                final available = p.availableStock;

                return Card(
                  margin: const EdgeInsets.only(bottom: 12),
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
                  elevation: 0.5,
                  child: Padding(
                    padding: const EdgeInsets.all(14),
                    child: Row(
                      crossAxisAlignment: CrossAlignment.start,
                      children: [
                        Container(
                          width: 48,
                          height: 48,
                          decoration: BoxDecoration(
                            color: const Color(0xFFEFF6FF),
                            borderRadius: BorderRadius.circular(12),
                          ),
                          child: Icon(
                            p.brand == 'Tuinies' ? Icons.child_care_rounded : Icons.medical_services_outlined,
                            color: const Color(0xFF2563EB),
                          ),
                        ),
                        const SizedBox(width: 12),
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAlignment.start,
                            children: [
                              Text(p.name, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 13)),
                              const SizedBox(height: 4),
                              Text('Marca: ${p.brand} • Stock: $available ${p.unit}s', style: const TextStyle(fontSize: 11, color: Color(0xFF64748B))),
                              const SizedBox(height: 6),
                              Text('S/ ${price.toFixed(2)}', style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 16, color: Color(0xFF2563EB))),
                            ],
                          ),
                        ),
                        IconButton(
                          icon: const Icon(Icons.add_shopping_cart_rounded, color: Color(0xFF2563EB)),
                          onPressed: () => _addToCart(p),
                        ),
                      ],
                    ),
                  ),
                );
              },
            ),
          ),

          // Cart Summary Footer
          if (_cart.isNotEmpty)
            Container(
              padding: const EdgeInsets.all(16),
              decoration: const BoxDecoration(
                color: Colors.white,
                borderRadius: BorderRadius.vertical(top: Radius.circular(20)),
                boxShadow: [BoxShadow(color: Colors.black12, blurRadius: 10)],
              ),
              child: Column(
                children: [
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Text('${_cart.length} productos en carrito', style: const TextStyle(color: Color(0xFF64748B), fontWeight: FontWeight.bold)),
                      Text('Total: S/ ${totalCart.toFixed(2)}', style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold, color: Color(0xFF2563EB))),
                    ],
                  ),
                  const SizedBox(height: 12),
                  Row(
                    children: [
                      Expanded(
                        child: OutlinedButton(
                          onPressed: _saveDraft,
                          style: OutlinedButton.styleFrom(padding: const EdgeInsets.symmetric(vertical: 12)),
                          child: const Text('Borrador (Offline)'),
                        ),
                      ),
                      const SizedBox(width: 8),
                      Expanded(
                        child: ElevatedButton(
                          onPressed: _confirmOrder,
                          style: ElevatedButton.styleFrom(
                            backgroundColor: const Color(0xFF2563EB),
                            foregroundColor: Colors.white,
                            padding: const EdgeInsets.symmetric(vertical: 12),
                          ),
                          child: const Text('Confirmar Pedido'),
                        ),
                      ),
                    ],
                  ),
                ],
              ),
            ),
        ],
      ),
    );
  }
}
