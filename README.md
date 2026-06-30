# Tunisia Invest — Espace Expert (Angular)

Application frontend Angular 19 pour la plateforme **Tunisia Invest Espace Expert**, reconstruite à partir de la spécification d'architecture LaTeX.

## Démarrage

```bash
cd frontend
npm install
npm start
```

Ouvrir `http://localhost:4200`

## Identifiants de démonstration

- **E-mail :** `mehdi@mbs-counsel.tn`
- **Mot de passe :** `demo2026`

## Structure du projet

```
src/app/
├── core/           # Services singleton, guards, données mockées
├── shared/         # Composants réutilisables, pipes
├── layout/         # Sidebar, barre supérieure, shell authentifié
└── features/       # auth, dashboard, consultations, calendar, revenue, profile, premium, settings
```

## Routes

| Route | Page |
|-------|------|
| `/auth` | Connexion |
| `/forgot-password` | Réinitialisation du mot de passe |
| `/dashboard` | Tableau de bord |
| `/consultations` | Liste des consultations |
| `/consultations/:id` | Détail et réponse |
| `/calendar` | Calendrier de disponibilités |
| `/revenue` | Revenus |
| `/profile` | Mon profil |
| `/premium` | Services Premium |
| `/settings` | Paramètres |

## Build production

```bash
npm run build
```

Les artefacts sont générés dans `dist/frontend/`.

## Icônes

L'application utilise **[@lucide/angular](https://lucide.dev/guide/packages/lucide-angular)** (Lucide Angular) pour une iconographie cohérente et professionnelle.


L'interface est entièrement en **français**. Les services mockés sont prêts à être remplacés par des appels HTTP vers un backend Spring Boot.
