# 🚀 Quick Start - Lancer l'Application

## 1️⃣ Démarrer le Backend

```bash
cd backend
npm install
npm run dev
```

Vous verrez:
```
✓ Server running on http://localhost:3000
✓ Database connected
```

## 2️⃣ Démarrer le Frontend (nouveau terminal)

```bash
npm install
npm start
```

Vous verrez:
```
✓ Now serving at localhost:4200
```

## 3️⃣ Accéder à l'Application

Ouvrez dans votre navigateur:
```
http://localhost:4200
```

## 4️⃣ Tester le CRUD

### ➕ Créer un atelier
1. Cliquer sur "Créer un nouvel atelier"
2. Remplir le formulaire:
   - **Nom**: "Atelier Web Design" (min 5 chars)
   - **Email**: "formateur@email.com" (format valide)
   - **Participants**: "20" (minimum 16)
   - **Statut**: Coché = Actif
3. Cliquer "Créer"

### 📄 Voir la liste
- La page d'accueil affiche tous les ateliers
- Tableau avec colonnes: ID, Nom, Email, Participants, Statut
- Actions sur chaque ligne

### 👁️ Voir les détails
- Cliquer sur l'oeil (👁️) dans le tableau
- Affiche tous les détails de l'atelier

### ✏️ Modifier
- Cliquer sur le crayon (✏️)
- Modifier les données
- Valider les changements

### 🗑️ Supprimer
- Cliquer sur la poubelle (🗑️)
- Confirmer la suppression

## ✅ Validations à Tester

### ❌ Invalides (seront rejetés)
- Nom: "Test" (trop court)
- Email: "invalid-email" (pas de @)
- Participants: "10" (moins de 16)

### ✅ Valides
- Nom: "Atelier TypeScript" (5+ caractères)
- Email: "prof@school.edu" (format correct)
- Participants: "25" (>= 16)

## 🎯 URLs Clés

| URL | Description |
|-----|------------|
| `http://localhost:4200` | Page d'accueil (Liste) |
| `http://localhost:4200/ateliers-hazem-el-ayech` | Liste complète |
| `http://localhost:4200/ateliers-hazem-el-ayech/new` | Créer |
| `http://localhost:4200/ateliers-hazem-el-ayech/1` | Détails atelier #1 |
| `http://localhost:4200/ateliers-hazem-el-ayech/1/edit` | Modifier atelier #1 |

## 🔧 Troubleshooting

### "Cannot connect to backend"
```bash
✓ Vérifier: Backend est démarré sur port 3000
✓ Vérifier: MySQL est en cours d'exécution
✓ Vérifier: CORS est activé dans backend
```

### "Module not found"
```bash
✓ Vérifier: npm install a été exécuté
✓ Effacer: node_modules et package-lock.json
✓ Réinstaller: npm install
```

### "Port 4200 déjà utilisé"
```bash
ng serve --port 4201
```

## 📚 Documentation

Pour plus de détails, consultez:
- [DOCUMENTATION.md](./DOCUMENTATION.md) - Documentatio complète
- [IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md) - Résumé technique
- [GITHUB_DEPLOYMENT.md](./GITHUB_DEPLOYMENT.md) - Guide GitHub

## 💡 Tips

- Utilisez `Ctrl+Shift+I` pour ouvrir DevTools
- Vérifiez la console pour les erreurs HTTP
- Vérifiez l'onglet Network pour les requêtes API

---

**C'est tout!** Votre application est prête à être testée! 🎉

