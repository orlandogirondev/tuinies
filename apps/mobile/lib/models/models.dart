class AppUser {
  final String uid;
  final String email;
  final String displayName;
  final String role; // 'admin' | 'supervisor' | 'vendedor' | 'cliente'

  AppUser({
    required this.uid,
    required this.email,
    required this.displayName,
    required this.role,
  });
}

class ClientModel {
  final String id;
  final String commercialName;
  final String businessName;
  final String ruc;
  final String? dni;
  final String category; // 'Bodega' | 'Mayorista'
  final String zone;
  final String address;
  final String phone;
  final String email;
  final int points;

  ClientModel({
    required this.id,
    required this.commercialName,
    required this.businessName,
    required this.ruc,
    this.dni,
    required this.category,
    required this.zone,
    required this.address,
    required this.phone,
    required this.email,
    required this.points,
  });
}

class ProductModel {
  final String id;
  final String code;
  final String sku;
  final String name;
  final String brand; // 'Tuinies' | 'Family Doctor'
  final String category;
  final double priceList1;
  final double priceList2;
  final double priceList3;
  final double? promoPrice;
  final int stock;
  final int reservedStock;
  final String unit;

  ProductModel({
    required this.id,
    required this.code,
    required this.sku,
    required this.name,
    required this.brand,
    required this.category,
    required this.priceList1,
    required this.priceList2,
    required this.priceList3,
    this.promoPrice,
    required this.stock,
    required this.reservedStock,
    required this.unit,
  });

  int get availableStock => stock - reservedStock;
}

class OrderItemModel {
  final String productId;
  final String name;
  final double unitPrice;
  final int quantity;

  OrderItemModel({
    required this.productId,
    required this.name,
    required this.unitPrice,
    required this.quantity,
  });

  double get subtotal => unitPrice * quantity;
}

class OrderModel {
  final String id;
  final String orderNumber;
  final String clientId;
  final String clientName;
  final String sellerName;
  final double totalAmount;
  final String status; // 'Borrador' | 'Confirmado (Reserva)' | 'Facturado' | 'Entregado'
  final String date;
  final List<OrderItemModel> items;

  OrderModel({
    required this.id,
    required this.orderNumber,
    required this.clientId,
    required this.clientName,
    required this.sellerName,
    required this.totalAmount,
    required this.status,
    required this.date,
    required this.items,
  });
}

class PointTransactionModel {
  final String date;
  final String concept;
  final String? refOrder;
  final int points;
  final bool isEarned;

  PointTransactionModel({
    required this.date,
    required this.concept,
    this.refOrder,
    required this.points,
    required this.isEarned,
  });
}
