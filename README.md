# Tuinies - Ecosystem

Ecosistema multiplataforma para **Tuinies**, compuesto por la aplicación móvil (Flutter), panel administrativo web (React / Flutter Web) e infraestructura de servicios Firebase (Authentication, Firestore, Storage, Cloud Messaging y Hosting).

---

## 📐 Estructura del Proyecto (Monorepo)

```text
Tuinies/
├── apps/
│   ├── mobile/                  # Aplicación Móvil en Flutter (iOS / Android)
│   └── admin/                   # Panel Administrativo Web (React + Tailwind CSS / Flutter Web)
├── firebase/                    # Configuración de Firebase (Firestore Rules, Storage Rules, FCM, Hosting)
└── README.md
```

---

## 🛠️ Requisitos e Instalación

- **Node.js**: v18+ o v24+
- **Flutter SDK**: v3.x+
- **Firebase CLI**: `npm install -g firebase-tools`

---

## 🚀 Inicio Rápido

### Admin Web (React)
```bash
cd apps/admin
npm install
npm run dev
```

### Mobile (Flutter)
```bash
cd apps/mobile
flutter pub get
flutter run
```

---

## 🔒 Reglas de Firestore y Storage
Las reglas de seguridad se gestionan desde el directorio `firebase/`:
- `firebase/firestore.rules`
- `firebase/storage.rules`

---

## 📄 Licencia
Todos los derechos reservados.
