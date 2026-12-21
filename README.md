# Trouve ton artisan

Plateforme de la **Région Auvergne-Rhône-Alpes** qui permet aux particuliers de trouver un artisan de la région et de le contacter via un formulaire.

**Site en ligne : https://trouvetonartisancef.alwaysdata.net**

- **Front-end** : React 19, Bootstrap 5, Sass (Vite), conçu *mobile first* et conforme WCAG 2.1 AA
- **API** : Node.js, Express 5, Sequelize, MySQL
- **Hébergement** : Alwaysdata (site, API, base MariaDB et e-mails)

## Sommaire

1. [Prérequis](#prérequis)
2. [Structure du projet](#structure-du-projet)
3. [Installation en local](#installation-en-local)
4. [Lancement](#lancement)
5. [API](#api)
6. [Mise en ligne](#mise-en-ligne-alwaysdata)
7. [Sécurité](#sécurité)

## Prérequis

| Outil | Version |
|---|---|
| [Node.js](https://nodejs.org/) | 20 ou plus récent (testé avec 22) |
| npm | fourni avec Node.js |
| [MySQL](https://dev.mysql.com/downloads/) | 8.0 ou plus récent (ou MariaDB 10.6+) |
| Git | toute version récente |

## Structure du projet

```
├── database/
│   ├── 00_utilisateur_api.sql      Utilisateur MySQL en lecture seule (facultatif, local)
│   ├── 01_creation_base.sql        Script de création de la base de données
│   └── 02_alimentation_base.sql    Script d'alimentation (jeu d'essai)
├── backend/                        API REST Express + Sequelize
│   ├── .env.example                Modèle de configuration
│   └── src/
│       ├── config/                 Connexion à la base
│       ├── models/                 Modèles Sequelize (categorie, specialite, artisan)
│       ├── controllers/            Logique des routes
│       ├── routes/                 Déclaration des routes /api
│       ├── middlewares/            Clé d'API, validation, gestion des erreurs
│       └── services/               Envoi des e-mails
├── frontend/                       Site React
│   ├── public/                     Logo, favicon, police Graphik, illustrations
│   └── src/
│       ├── api/                    Appels à l'API
│       ├── components/             Header, Footer, cartes, étoiles, formulaire…
│       ├── pages/                  Accueil, liste, fiche, pages légales, 404
│       └── styles/                 Sass (charte graphique + Bootstrap)
├── docs/                           Conception de la base, sécurité, veille
└── deploy.sh                       Script de mise en ligne
```

## Installation en local

### 1. Récupérer le projet

```bash
git clone https://github.com/ronantriquet/Projet_TrouveTonArtisan_TRIQUET.git
cd Projet_TrouveTonArtisan_TRIQUET
```

### 2. Créer et alimenter la base de données

```bash
mysql -u root -p < database/01_creation_base.sql
mysql -u root -p trouve_ton_artisan < database/02_alimentation_base.sql
# Facultatif mais recommandé : utilisateur dédié en lecture seule
mysql -u root -p < database/00_utilisateur_api.sql
```

> Avec MySQL Workbench : ouvrez chaque script (*File → Open SQL Script*) et exécutez-le (éclair ⚡), dans cet ordre.

### 3. Configurer l'API

```bash
cd backend
cp .env.example .env
npm install
```

Ouvrez `backend/.env` et renseignez au minimum :

| Variable | Valeur |
|---|---|
| `API_KEY` | une clé secrète (générer : `node -e "console.log(require('crypto').randomBytes(24).toString('hex'))"`) |
| `DB_USER` / `DB_PASSWORD` | l'utilisateur MySQL (ex. `tta_api` créé par `00_utilisateur_api.sql`) |
| `DB_LOCAL_AUTH` | `true` si vous obtenez l'erreur « caching_sha2_password » avec MySQL 8 en local |

Sans `SMTP_HOST`, les e-mails du formulaire ne sont pas envoyés mais affichés dans la console : pratique pour développer.

### 4. Configurer le site React

```bash
cd ../frontend
cp .env.example .env      # mettre dans VITE_API_KEY la même valeur que API_KEY
npm install
```

## Lancement

Ouvrez **deux terminaux** :

```bash
# Terminal 1 : l'API (http://localhost:3000)
cd backend
npm run dev
```

```bash
# Terminal 2 : le site (http://localhost:5173)
cd frontend
npm run dev
```

Ouvrez **http://localhost:5173**. En développement, Vite transmet les appels `/api` à l'API.

**Version de production en local** : `cd frontend && npm run build`, puis `cd ../backend && npm start` → tout est servi sur **http://localhost:3000**.

## API

Toutes les routes exigent l'en-tête `x-api-key`.

| Méthode | Route | Rôle |
|---|---|---|
| GET | `/api/categories` | Catégories (menu du header) |
| GET | `/api/categories/:id` | Une catégorie |
| GET | `/api/artisans?categorie=:id` | Artisans d'une catégorie |
| GET | `/api/artisans?recherche=:texte` | Recherche sur le nom des artisans |
| GET | `/api/artisans/top` | Les 3 artisans du mois |
| GET | `/api/artisans/:id` | Fiche complète d'un artisan (sans son e-mail) |
| POST | `/api/artisans/:id/contact` | Envoi du formulaire de contact (`nom`, `email`, `objet`, `message`) |

Exemple :

```bash
curl -H "x-api-key: VOTRE_CLE" http://localhost:3000/api/artisans/top
```

## Mise en ligne (Alwaysdata)

1. **Base de données** : créer une base MySQL dans l'administration, puis exécuter `01_creation_base.sql` (sans les lignes `DROP/CREATE DATABASE` et `USE`) et `02_alimentation_base.sql` dans phpMyAdmin.
2. **Code** : en SSH, `git clone` du dépôt dans le dossier du site.
3. **Configuration** : créer `backend/.env` sur le serveur (identifiants MySQL et SMTP fournis par Alwaysdata, `CORS_ORIGIN` = adresse du site).
4. **Installation** : `sh deploy.sh` (compile le site React puis installe l'API).
5. **Site** : type *Node.js*, commande `node backend/src/server.js`, répertoire de travail = racine du projet.

Mise à jour ultérieure : `git pull && sh deploy.sh`, puis redémarrer le site.

## Sécurité

Résumé des mesures (détail dans [`docs/securite.md`](docs/securite.md)) :

- accès à l'API limité à l'application (clé d'API + CORS restreint) ;
- requêtes préparées via Sequelize (pas d'injection SQL) ;
- validation et nettoyage de toutes les entrées (express-validator) ;
- en-têtes HTTP de sécurité avec Helmet (CSP stricte, HSTS, anti-clickjacking) ;
- limitation du nombre de requêtes et du nombre de messages par IP ;
- piège anti-robot sur le formulaire ;
- secrets dans `.env` (jamais sur GitHub), utilisateur MySQL en lecture seule ;
- e-mails en texte brut, en-têtes protégés, adresse des artisans jamais exposée ;
- dépendances auditées (`npm audit` : 0 vulnérabilité).

## Licence de la police

La police **Graphik** est utilisée dans sa version d'essai, sous licence d'usage personnel (voir `frontend/public/fonts/LICENCE-Graphik.txt`). Une mise en production réelle par la Région nécessite sa licence commerciale.
