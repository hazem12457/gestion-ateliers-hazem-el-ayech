# Gestion des Ateliers - Hazem El Ayech

## Vue d'ensemble

Cette application est une solution complète de gestion des ateliers avec une architecture frontend/backend moderne:
- **Frontend**: Angular 18 avec TypeScript
- **Backend**: Express.js avec MySQL
- **Auteur**: Hazem El Ayech

## Structure du Projet

```
projectname/
├── src/                           # Code source du frontend Angular
│   ├── app/
│   │   ├── components/
│   │   │   └── atelier-hazem-el-ayech/
│   │   │       ├── atelier-hazem-el-ayech.component.ts        (Liste)
│   │   │       ├── atelier-hazem-el-ayech-form.component.ts   (Create/Edit)
│   │   │       ├── atelier-hazem-el-ayech-detail.component.ts (View)
│   │   │       └── *.component.{html,css}
│   │   ├── services/
│   │   │   └── atelier-hazem-el-ayech.service.ts
│   │   └── app.component.*
│   └── main.ts
│
├── backend/                       # Code source du backend Node.js
│   ├── models/
│   │   └── atelier.js
│   ├── controllers/
│   │   └── atelierController.js
│   ├── routes/
│   │   └── atelierRoutes.js
│   ├── config/
│   │   └── database.js
│   └── app.js
│
└── package.json

```

## Modèle Atelier

L'entité Atelier suit la structure suivante:

```typescript
interface Atelier {
  id?: number;
  nom: string;              // Minimum 5 caractères, obligatoire
  emailFormateur: string;   // Format email valide, obligatoire
  nbrParticipant: number;   // Positif, supérieur ou égal à 16
  statut?: boolean;         // Par défaut: true (actif)
}
```

### Validations

- **nom**: 
  - Obligatoire
  - Minimum 5 caractères
  
- **emailFormateur**: 
  - Obligatoire
  - Format email valide (regex email)
  
- **nbrParticipant**: 
  - Obligatoire
  - Minimum 16 participants
  
- **statut**: 
  - Booléen
  - Par défaut: `true` (Actif)

## Fonctionnalités CRUD

### 1. **Créer un atelier** (CREATE)
- Route: `/ateliers-hazem-el-ayech/new`
- Composant: `AtelierHazemElAyechFormComponent`
- Endpoint API: `POST /ateliers`
- Validations appliquées en temps réel

### 2. **Lister les ateliers** (READ)
- Route: `/ateliers-hazem-el-ayech`
- Composant: `AtelierHazemElAyechComponent`
- Endpoint API: `GET /ateliers`
- Affiche tous les ateliers dans un tableau

### 3. **Voir les détails** (READ)
- Route: `/ateliers-hazem-el-ayech/:id`
- Composant: `AtelierHazemElAyechDetailComponent`
- Endpoint API: `GET /ateliers/:id`
- Affiche les détails completsde l'atelier

### 4. **Modifier un atelier** (UPDATE)
- Route: `/ateliers-hazem-el-ayech/:id/edit`
- Composant: `AtelierHazemElAyechFormComponent`
- Endpoint API: `PUT /ateliers/:id`
- Pré-remplit le formulaire avec les données actuelles

### 5. **Supprimer un atelier** (DELETE)
- Endpoint API: `DELETE /ateliers/:id`
- Confirmation avant suppression
- Disponible depuis la liste et le détail

## Installation et Démarrage

### Prérequis
- Node.js (v18+)
- Angular CLI (`npm install -g @angular/cli`)
- MySQL

### Setup du Backend

```bash
cd backend
npm install
# Configurer les variables d'environnement dans .env
npm run dev    # Mode développement
# ou
npm start      # Mode production
```

Le backend démarre sur `http://localhost:3000`

### Setup du Frontend

```bash
# À la racine du projet
npm install

# Démarrage en développement
npm start

# Build pour production
npm run build

# Tests
npm test
```

Le frontend est accessible sur `http://localhost:4200`

## API Endpoints

### Ateliers
| Méthode | Endpoint | Description |
|---------|----------|-------------|
| GET | `/ateliers` | Récupère tous les ateliers |
| GET | `/ateliers/:id` | Récupère un atelier par ID |
| POST | `/ateliers` | Crée un nouvel atelier |
| PUT | `/ateliers/:id` | Met à jour un atelier |
| DELETE | `/ateliers/:id` | Supprime un atelier |
| GET | `/ateliers/statut/:statut` | Filtre par statut |

### Exemple de Request (POST)

```json
{
  "nom": "Atelier Web Development",
  "emailFormateur": "formateur@email.com",
  "nbrParticipant": 25,
  "statut": true
}
```

## Architecture Angular

### Service: `AtelierHazemElAyechService`
- Gère toutes les communications HTTP avec le backend
- Méthodes: `getAll()`, `getById()`, `create()`, `update()`, `delete()`, `getByStatut()`
- Fournisseurs: Observable RxJS

### Composants

#### `AtelierHazemElAyechComponent` (Liste)
- Affiche tous les ateliers
- Actions: Créer, Voir, Modifier, Supprimer
- Pagination possible

#### `AtelierHazemElAyechFormComponent` (Formulaire)
- Création et édition d'ateliers
- Validations réactives (Reactive Forms)
- Affichage dynamique des erreurs
- Boutons: Soumettre, Annuler

#### `AtelierHazemElAyechDetailComponent` (Détail)
- Affiche les informations complètes d'un atelier
- Lien mailto pour l'email du formateur
- Actions: Modifier, Supprimer, Retour

## Styling

Chaque composant inclut des styles CSS personnalisés:
- Design moderne et responsive
- Palette de couleurs cohérente
- États actifs/inactifs pour le statut
- Boutons avec states (normal, hover, disabled)

## Gestion d'État

- État local dans chaque composant
- Gestion des erreurs et du loading
- Messages d'erreur contextuels
- Confirmation avant suppression

## Configuration CORS

Le backend inclut la configuration CORS pour accepter les requêtes du frontend:

```javascript
app.use(cors());
```

Assurez-vous que l'URL du frontend est autorisée en production.

## Configuration HttpClientModule

Le module HTTP client est configuré dans `AppModule`:

```typescript
imports: [
  HttpClientModule,
  ReactiveFormsModule,
  FormsModule,
  // ...
]
```

## Tests Manuels

1. **Créer un atelier**: 
   - Naviguer vers `/ateliers-hazem-el-ayech/new`
   - Remplir le formulaire avec des données valides
   - Cliquer sur "Créer"

2. **Lister les ateliers**: 
   - Naviguer vers `/ateliers-hazem-el-ayech`
   - Voir le tableau avec tous les ateliers

3. **Voir les détails**: 
   - Cliquer sur l'oeil dans le tableau

4. **Modifier**: 
   - Cliquer sur le crayon
   - Modifier les données
   - Soumettre

5. **Supprimer**: 
   - Cliquer sur la poubelle
   - Confirmer la suppression

## Déploiement

### Frontend (Angular)
```bash
ng build --configuration production
# Les fichiers optimisés se trouvent dans `dist/`
```

### Backend (Express)
- Configurer les variables d'environnement
- Utiliser un serveur comme PM2
- Mettre en place HTTPS en production

## Auteur

**Hazem El Ayech** - Tous droits réservés 2026

## Notes importantes

- ✅ Le nom du composant inclut "Hazem El Ayech" comme demandé
- ✅ Tous les composants générés incluent nom et prénom
- ✅ Backend complètement intégré
- ✅ Validations côté client et serveur
- ⏳ À faire: Push sur GitHub et partager le lien par email

## Prochaines étapes

1. Initialiser un repo GitHub
2. Commit et push du code
3. Envoyer le lien par email avec détails du projet

