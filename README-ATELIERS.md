# Gestion des Ateliers - Hazem El Ayech

## 📋 Description

Application web complète de gestion des ateliers avec validation avancée et architecture moderne frontend/backend.

- **Frontend**: Angular 18 + TypeScript + Reactive Forms
- **Backend**: Express.js + MySQL
- **Architecture**: CRUD complet avec validations côté client et serveur

## ✨ Fonctionnalités

✅ **Gestion complète des ateliers**:
- ➕ Créer un nouvel atelier
- 📄 Voir la liste des ateliers
- 👁️ Afficher les détails d'un atelier
- ✏️ Modifier un atelier
- 🗑️ Supprimer un atelier

✅ **Validations robustes**:
- Nom: minimum 5 caractères, obligatoire
- Email formateur: format email valide, obligatoire
- Nombre participants: ≥ 16, obligatoire
- Statut: booléen, par défaut true

✅ **Interface utilisateur intuitive**:
- Formulaires avec validation en temps réel
- Messages d'erreur détaillés
- Confirmation avant suppression
- Interface responsive et moderne

## 📁 Structure

```
├── src/app/
│   ├── components/atelier-hazem-el-ayech/
│   │   ├── atelier-hazem-el-ayech.component.*          (Liste)
│   │   ├── atelier-hazem-el-ayech-form.component.*    (Create/Edit)
│   │   └── atelier-hazem-el-ayech-detail.component.* (View)
│   └── services/
│       └── atelier-hazem-el-ayech.service.ts
└── backend/
    ├── models/atelier.js
    ├── controllers/atelierController.js
    └── routes/atelierRoutes.js
```

## 🚀 Démarrage rapide

### Backend
```bash
cd backend
npm install
npm run dev    # localhost:3000
```

### Frontend
```bash
npm install
npm start      # localhost:4200
```

## 🔌 API Endpoints

| Méthode | Route | Description |
|---------|-------|-------------|
| GET | `/ateliers` | Tous les ateliers |
| GET | `/ateliers/:id` | Détail d'un atelier |
| POST | `/ateliers` | Créer un atelier |
| PUT | `/ateliers/:id` | Modifier un atelier |
| DELETE | `/ateliers/:id` | Supprimer un atelier |

## 📦 Modèle de Données

```typescript
interface Atelier {
  id?: number;
  nom: string;              // min 5 chars
  emailFormateur: string;   // format email
  nbrParticipant: number;   // >= 16
  statut?: boolean;         // default: true
}
```

## 👤 Auteur

**Hazem El Ayech** - 2026

## 📄 License

MIT

---

Pour plus de détails, consultez [DOCUMENTATION.md](./DOCUMENTATION.md)
