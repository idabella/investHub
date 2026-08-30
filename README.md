# 🇹🇳 Tunisia Invest (InvestHub v2)

[![Angular](https://img.shields.io/badge/Angular-19.0.0-DD0031?style=for-the-badge&logo=angular&logoColor=white)](https://angular.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-20.x-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-4.21-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![Google Gemini](https://img.shields.io/badge/Google%20Gemini-AI%20Chatbot-8E75B2?style=for-the-badge&logo=google&logoColor=white)](https://aistudio.google.com/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)](LICENSE)

> **Plateforme Intelligente d'Investissement, de Conseil Stratégique et de Partenariats d'Affaires en Tunisie.**  
> *Conçu et développé par **Mustapha Idabella** (Juillet — Août 2026).*

---

## 🌟 Présentation du Projet

**Tunisia Invest** est une plateforme web moderne et hautement réactive qui centralise les opportunités économiques de la Tunisie et connecte directement les **investisseurs internationaux** avec des **experts conseils agréés** (juristes, fiscalistes, consultants stratégiques), des **partenaires locaux** et des **sociétés multinationales**.

---

## 🚀 Fonctionnalités Clés

### 💼 1. Espace Privé de l'Expert (Mois 1)
* **Tableau de Bord Analytique (Dashboard)** : KPIs en temps réel (consultations mensuelles, taux de complétion, chiffre d'affaires net, note moyenne) et liste des prochains rendez-vous en visioconférence.
* **Gestion des Consultations** : Traitement des demandes d'audit, consultation des dossiers d'investissement et transmission des recommandations techniques.
* **Calendrier & Disponibilités** : Grille d'agenda interactive et configuration des plages horaires hebdomadaires.
* **Finances & Revenus** : Suivi des soldes disponibles, historique des transactions et module de demande de virement bancaire.
* **Mon Profil & Aperçu Public** : Édition de la fiche professionnelle (spécialité, biographie, grille tarifaire horaire/mensuelle) et prévisualisation instantanée de la carte publique.
* **Paramètres & Sécurité** : Choix de la langue, fuseau horaire, devise, gestion fine des notifications, mise à jour sécurisée du mot de passe et **système d'enregistrement explicite avec indicateurs d'état**.

---

### 🌐 2. Portail Public & Vitrine d'Investissement (Mois 2)
* **Page d'Accueil Immersive** : Hero banner animé, statistiques clés vérifiées, sélecteur de parcours par profil et opportunités d'affaires filtrables.
* **Secteurs Stratégiques** : Fiches détaillées (Technologies IT, Agritech, Aéronautique, Énergies Renouvelables, Textile Technique, Logistique).
* **Actualités & Événements** : Flux d'articles économiques avec filtres et calendrier des webinaires avec inscription en ligne.
* **Guide d'Investissement en 5 Étapes** : Parcours pas à pas pour implanter une entreprise, tableau des dégrèvements fiscaux et fiches des zones franches (Bizerte, Zarzis, Sousse).

---

### 🔐 3. Authentification Multi-Rôles Sécurisée
* **Connexion par rôle** : Redirection automatique vers l'espace de travail correspondant (Investisseur, Expert, Partenaire, Société).
* **Inscription guidée en 2 étapes** : Sélection graphique du profil et formulaire contextuel avec jauge dynamique de force du mot de passe.
* **Récupération de mot de passe** : Génération de jeton temporaire unique et réinitialisation sécurisée.
* **Isolation des données** : Le compte de démonstration expert dispose de données d'exemples, tandis que tout nouvel expert inscrit démarre dans un espace de travail vierge (*0-state*).

---

### 🤖 4. Assistant Conversationnel Intelligent (Chatbot IA)
* Connecté au modèle **Google Gemini** via une passerelle backend sécurisée.
* Entraîné sur le cadre réglementaire et les incitations d'investissement en Tunisie.
* Rendu typographique riche avec formatage Markdown en direct.

---

### 🌍 5. Internationalisation Trilingue & Support RTL
* Support complet de 3 langues : **Français (`fr`)**, **Anglais (`en`)**, et **Arabe (`ar`)**.
* Basculement automatique de l'orientation de l'interface en mode **RTL (Right-to-Left)** pour la langue arabe.

---

## 🏗️ Architecture du Projet

```
investHub_v2/
├── frontend/                   # Application Client Angular 19 SPA
│   ├── src/
│   │   ├── app/
│   │   │   ├── core/           # Services (Auth, I18n, Toast), Dictionnaires, Guards
│   │   │   ├── features/       # Modules métiers (Public, Auth, Dashboard, Consultations, etc.)
│   │   │   ├── layout/         # Sidebar, Topbar, AppLayout
│   │   │   └── shared/         # Composants UI réutilisables (Icon, FieldWrapper, StatCard)
│   │   └── styles/             # Design System SCSS (Tokens OKLCH, Themes, RTL)
│   └── package.json
│
├── backend/                    # API REST Node.js & Express (TypeScript)
│   ├── src/
│   │   ├── controllers/        # AuthController, ExpertController, ContentController, AiController
│   │   ├── routes/             # Définition des routes de l'API
│   │   ├── services/           # Services métier, token JWT, persistance
│   │   └── server.ts           # Point d'entrée du serveur
│   ├── .env.example            # Exemple de variables d'environnement
│   └── package.json
│
├── rapport/                    # Rapports de Projet complets en LaTeX
│   ├── rapport.tex             # Rapport détaillé de 2 mois (Mustapha Idabella)
│   ├── architecture_projet.tex # Guide technique synthétique de l'architecture (5 pages)
│   └── images/                 # Dossier pour les captures d'écran
│
├── .gitignore                  # Exclusion des node_modules, builds et secrets
├── LICENSE                     # Licence MIT
└── README.md                   # Documentation du projet
```

---

## ⚡ Guide d'Installation & Démarrage

### Prérequis
* **Node.js** (v18.x ou v20.x recommandé)
* **npm** (v9.x ou v10.x)
* **Angular CLI** (`npm install -g @angular/cli`)

---

### 1. Démarrer le Backend

```bash
# 1. Naviguer dans le dossier backend
cd backend

# 2. Installer les dépendances
npm install

# 3. (Optionnel) Créer le fichier .env
cp .env.example .env

# 4. Lancer le serveur en mode développement
npm run dev
```
> Le serveur backend démarre sur `http://localhost:3000`.

---

### 2. Démarrer le Frontend

```bash
# 1. Naviguer dans le dossier frontend
cd frontend

# 2. Installer les dépendances
npm install

# 3. Lancer l'application Angular
npm start
# ou
ng serve
```
> L'application frontend est accessible sur `http://localhost:4200`.

---

## 🔑 Compte de Démonstration (Expert)

Pour tester immédiatement l'espace expert avec des données pré-remplies :
* **Email** : `mehdi@mbs-counsel.tn`
* **Mot de passe** : `Password123!`

*(Les nouveaux comptes créés via la page d'inscription démarrent avec un espace de travail vierge à personnaliser).*

---

## 📄 Compilation des Rapports LaTeX

Les codes sources des rapports sont disponibles dans le dossier `rapport/` :
* **`rapport.tex`** : Rapport complet du projet sur les 2 mois.
* **`architecture_projet.tex`** : Guide synthétique d'architecture logicielle (5 pages).

Pour les compiler en PDF :
```bash
cd rapport
pdflatex rapport.tex
pdflatex architecture_projet.tex
```

---

## 👤 Auteur

* **Mustapha Idabella** — *Développeur Full-Stack & Élève Ingénieur*
* Projet réalisé dans le cadre de la session professionnelle 2026.

---

## 📜 Licence

Ce projet est sous licence MIT — voir le fichier [LICENSE](LICENSE) pour plus de détails.
