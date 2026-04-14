# 🚀 Portfolio Ingénieur Informatique — Full Stack

Stack : **React 18** · **NestJS** · **MongoDB** · **JWT Auth**

---

## 📁 Structure

```
portfolio/
├── frontend/        → React 18 + Vite + TailwindCSS
└── backend/         → NestJS + MongoDB + JWT
```

---

## ⚡ Démarrage rapide

### Backend (NestJS)
```bash
cd backend
npm install
cp .env.example .env   # Remplir les variables
npm run start:dev
```

### Frontend (React)
```bash
cd frontend
npm install
npm run dev
```

---

## 🌐 URLs

| Service  | URL                         |
|----------|-----------------------------|
| Frontend | http://localhost:5173       |
| Backend  | http://localhost:3000       |
| API Docs | http://localhost:3000/api   |

---

## 🔐 Authentification

- Route `/admin/login` → Login avec email + mot de passe
- JWT stocké en localStorage
- Routes admin protégées par guard JWT

---

## 📦 Fonctionnalités

### Public
- Page d'accueil avec hero animé
- Section compétences (skills)
- Section projets avec filtres
- Formulaire de contact

### Admin (après login)
- Dashboard avec statistiques
- CRUD Projets (titre, description, image, tags, lien GitHub)
- CRUD Skills (nom, niveau, catégorie, icône)
- Gestion des messages de contact
- Édition des infos du profil
