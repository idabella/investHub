# Tunisia Invest — Backend API (Node.js + Express + TypeScript)

RESTful API backend for the **Tunisia Invest (InvestHub)** platform.

## 🚀 Démarrage Rapide

### 1. Installation des dépendances
```bash
cd backend
npm install
```

### 2. Démarrage en mode développement
```bash
npm run dev
```
Le serveur démarre sur `http://localhost:3000`.

### 3. Build & Démarrage en production
```bash
npm run build
npm start
```

---

## 🔑 Identifiants de Démonstration

| Profil | E-mail | Mot de passe | Rôle |
|---|---|---|---|
| **Expert** | `mehdi@mbs-counsel.tn` | `demo2026` | `EXPERT` |
| **Investisseur** | `investor@fund-europe.com` | `demo2026` | `INVESTOR` |
| **Partenaire Local** | `contact@sfax-agro.tn` | `demo2026` | `LOCAL_PARTNER` |
| **Société Internationale** | `director@nordic-green.se` | `demo2026` | `INTERNATIONAL_COMPANY` |

---

## 📡 Endpoints de l'API

### 1. Authentification (`/api/auth`)
- `POST /api/auth/login` : Connexion, génération et signature du JWT.
- `POST /api/auth/register` : Inscription adaptative par rôle (`ACTIVE` ou `PENDING`).
- `POST /api/auth/forgot-password` : Demande de réinitialisation de mot de passe.
- `GET  /api/auth/reset-token` : Validation du token de réinitialisation.
- `POST /api/auth/reset-password` : Mise à jour du mot de passe.
- `GET  /api/auth/me` : Profil de l'utilisateur connecté (Protégé par JWT).

### 2. Contenus Publics (`/api/*`)
- `GET  /api/landing/stats` : Statistiques clés de la plateforme.
- `GET  /api/opportunities` : Opportunités d'investissement vérifiées.
- `GET  /api/news` : Actualités économiques paginées et filtrables.
- `GET  /api/news/:id` : Détail d'un article.
- `GET  /api/sectors` : Les 6 fiches sectorielles stratégiques.
- `GET  /api/sectors/:slug` : Détail d'un secteur (graphique 5 ans, projets, fiscalité).
- `GET  /api/events` : Calendrier des événements et webinaires.
- `GET  /api/events/:id` : Détail d'un événement.
- `POST /api/events/:id/register` : Inscription à un événement (Protégé par JWT).
- `GET  /api/investir` : Guide d'investissement en Tunisie et FAQ.

### 3. Espace Expert (`/api/consultations`, `/api/expert`)
- `GET  /api/consultations` : Boîte de réception des consultations.
- `GET  /api/consultations/:id` : Détail d'une consultation et fil de discussion.
- `POST /api/consultations/:id/reply` : Réponse d'expertise.
- `GET  /api/expert/calendar` : Créneaux de disponibilité et RDV.
- `GET  /api/expert/revenue` : Bilan financier et chiffre d'affaires mensuel.

---

## 💾 Persistance & Base de données
Les données sont initialisées automatiquement depuis `src/data/seed.data.ts` et persistées localement dans `data/db.json`.
