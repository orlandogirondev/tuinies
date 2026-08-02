import 'package:flutter/material.dart';

class ClientManagementScreen extends StatelessWidget {
  const ClientManagementScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final mockClients = [
      {'name': 'Supermercado El Sol', 'ruc': '20601234567', 'category': 'Mayorista', 'zone': 'Zona Norte - Chiclayo', 'pts': '1,250'},
      {'name': 'Bodega La Esquina', 'ruc': '10456789012', 'category': 'Bodega', 'zone': 'Zona Centro - Lima', 'pts': '480'},
      {'name': 'Ferretería Industrial Sur', 'ruc': '20554433221', 'category': 'Mayorista', 'zone': 'Zona Sur - Arequipa', 'pts': '2,150'},
    ];

    return Scaffold(
      backgroundColor: const Color(0xFFF8FAFC),
      appBar: AppBar(
        title: const Text('Gestión de Clientes', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
        backgroundColor: Colors.white,
        elevation: 0.5,
        actions: [
          IconButton(
            icon: const Icon(Icons.person_add_alt_1_rounded, color: Color(0xFF2563EB)),
            onPressed: () {
              ScaffoldMessenger.of(context).showSnackBar(
                const SnackBar(content: Text('Formulario de Registro de Nuevo Cliente')),
              );
            },
          ),
        ],
      ),
      body: ListView.builder(
        padding: const EdgeInsets.all(16),
        itemCount: mockClients.length,
        itemBuilder: (context, idx) {
          final c = mockClients[idx];
          return Card(
            margin: const EdgeInsets.only(bottom: 12),
            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
            elevation: 0.5,
            child: ListTile(
              contentPadding: const EdgeInsets.all(14),
              leading: Container(
                padding: const EdgeInsets.all(10),
                decoration: BoxDecoration(
                  color: const Color(0xFFEFF6FF),
                  borderRadius: BorderRadius.circular(12),
                ),
                child: const Icon(Icons.store_rounded, color: Color(0xFF2563EB)),
              ),
              title: Text(c['name']!, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 14)),
              subtitle: Padding(
                padding: const EdgeInsets.only(top: 4.0),
                child: Text('RUC: ${c['ruc']} • ${c['zone']}', style: const TextStyle(fontSize: 11, color: Color(0xFF64748B))),
              ),
              trailing: Column(
                mainAxisAlignment: MainAxisAlignment.center,
                crossAxisAlignment: CrossAlignment.end,
                children: [
                  Text('${c['pts']} pts', style: const TextStyle(fontWeight: FontWeight.bold, color: Color(0xFF0284C7), fontSize: 12)),
                  const SizedBox(height: 4),
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                    decoration: BoxDecoration(
                      color: const Color(0xFFE0F2FE),
                      borderRadius: BorderRadius.circular(6),
                    ),
                    child: Text(c['category']!, style: const TextStyle(fontSize: 10, fontWeight: FontWeight.bold, color: Color(0xFF0284C7))),
                  ),
                ],
              ),
            ),
          );
        },
      ),
    );
  }
}
