import 'dart:convert';
import 'package:shared_preferences/shared_preferences.dart';
import '../models/models.dart';

class OfflineService {
  static const String _draftOrdersKey = 'tuinies_draft_orders';

  Future<void> saveDraftOrder(OrderModel order) async {
    final prefs = await SharedPreferences.getInstance();
    List<String> drafts = prefs.getStringList(_draftOrdersKey) ?? [];
    
    final orderJson = jsonEncode({
      'id': order.id,
      'orderNumber': order.orderNumber,
      'clientId': order.clientId,
      'clientName': order.clientName,
      'sellerName': order.sellerName,
      'totalAmount': order.totalAmount,
      'status': order.status,
      'date': order.date,
      'items': order.items.map((i) => {
        'productId': i.productId,
        'name': i.name,
        'unitPrice': i.unitPrice,
        'quantity': i.quantity,
      }).toList(),
    });

    drafts.add(orderJson);
    await prefs.setStringList(_draftOrdersKey, drafts);
  }

  Future<List<Map<String, dynamic>>> getDraftOrders() async {
    final prefs = await SharedPreferences.getInstance();
    List<String> drafts = prefs.getStringList(_draftOrdersKey) ?? [];
    return drafts.map((d) => jsonDecode(d) as Map<String, dynamic>).toList();
  }

  Future<void> clearDraftOrders() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.remove(_draftOrdersKey);
  }
}
