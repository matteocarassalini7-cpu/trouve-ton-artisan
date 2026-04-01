# Trouve ton artisan !

Plateforme web de la **Région Auvergne-Rhône-Alpes** permettant de trouver des artisans locaux par spécialité, catégorie ou recherche libre.

> Projet réalisé dans le cadre du devoir bilan CEF — Formation Développeur Web.

---

## Stack technique

| Couche | Technologies |
|---|---|
| Frontend | React 18, Vite, React Router v6, Bootstrap 5, Sass |
| Backend | Node.js, Express, Sequelize ORM |
| Base de données | MySQL / MariaDB |
| Sécurité | API Key (header `x-api-key`), Helmet.js, CORS |
| Mails | Nodemailer |

---

## Prérequis

- **Node.js** ≥ 18 et **npm** ≥ 9
- **MySQL** ou **MariaDB** ≥ 10.4

---

## Installation

### 1. Cloner le projet

```bash
git clone <url-du-repo>
cd trouve-ton-artisan
```

### 2. Base de données

Connectez-vous à MySQL et exécutez les scripts dans l'ordre :

```bash
mysql -u root -p < backend/scripts/create_db.sql
mysql -u root -p < backend/scripts/seed_db.sql
```

### 3. Backend

```bash
cd backend
npm install
cp .env.example .env
```

Éditez le fichier `.env` avec vos paramètres :

```
DB_HOST=localhost
DB_PORT=3306
DB_NAME=trouve_ton_artisan
DB_USER=root
DB_PASSWORD=votre_mot_de_passe

PORT=3001
NODE_ENV=development

API_KEY=une-cle-secrete-a-choisir

MAIL_HOST=smtp.example.com
MAIL_PORT=587
MAIL_USER=no-reply@example.com
MAIL_PASS=votre_mot_de_passe_smtp

FRONTEND_URL=http://localhost:5173
```

Lancez le serveur :

```bash
npm run dev        # développement (nodemon)
# ou
npm start          # production
```

Le backend est disponible sur **http://localhost:3001**

> Vérifier que l'API fonctionne : `GET http://localhost:3001/api/health`

### 4. Frontend

```bash
cd frontend
npm install
cp .env.example .env   # si nécessaire
```

Créez un fichier `frontend/.env` :

```
VITE_API_KEY=une-cle-secrete-a-choisir   # identique à celle du backend
```

Lancez le frontend :

```bash
npm run dev
```

Le frontend est disponible sur **http://localhost:5173**

---

## Structure du projet

```
trouve-ton-artisan/
├── backend/
│   ├── config/
│   │   └── database.js          # Connexion Sequelize
│   ├── middleware/
│   │   └── auth.js              # Vérification API Key
│   ├── models/
│   │   ├── index.js             # Associations
│   │   ├── Artisan.js
│   │   ├── Categorie.js
│   │   └── Specialite.js
│   ├── routes/
│   │   ├── artisans.js
│   │   ├── categories.js
│   │   └── contact.js
│   ├── scripts/
│   │   ├── create_db.sql        # Création des tables
│   │   └── seed_db.sql          # Données initiales
│   ├── app.js                   # Point d'entrée Express
│   ├── package.json
│   └── .env.example
│
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/
    │   │   ├── ArtisanCard.jsx
    │   │   ├── Header.jsx
    │   │   ├── Footer.jsx
    │   │   └── StarRating.jsx
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── ArtisanList.jsx
    │   │   ├── ArtisanDetail.jsx
    │   │   ├── LegalPage.jsx
    │   │   └── NotFound.jsx
    │   ├── services/
    │   │   └── api.js           # Appels API centralisés
    │   ├── styles/
    │   │   └── main.scss        # Styles globaux + Bootstrap override
    │   ├── App.jsx              # Routeur principal
    │   └── main.jsx
    ├── index.html
    ├── vite.config.js
    └── package.json
```

---

## Endpoints API

Tous les endpoints (sauf `/api/health`) nécessitent le header :
```
x-api-key: <votre-API_KEY>
```

| Méthode | Route | Description |
|---|---|---|
| GET | `/api/health` | Statut du serveur (pas d'auth) |
| GET | `/api/categories` | Liste toutes les catégories avec leurs spécialités |
| GET | `/api/categories/:id` | Détail d'une catégorie |
| GET | `/api/artisans` | Liste des artisans (filtres : `?search=`, `?categorie=`, `?specialite=`) |
| GET | `/api/artisans/mois` | 3 artisans du mois |
| GET | `/api/artisans/:id` | Fiche complète d'un artisan |
| POST | `/api/contact/:id` | Envoyer un message à un artisan |

---

## Accessibilité

Ce projet suit les recommandations **WCAG 2.1** :
- Navigation clavier complète
- Attributs `aria-label`, `aria-live`, `aria-current` présents
- Contrastes de couleur conformes (ratio ≥ 4.5:1)
- Textes alternatifs sur toutes les images

---

## Auteur

Projet réalisé dans le cadre de la formation **Développeur Web** du Centre Européen de Formation.
