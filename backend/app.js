// app.js — Point d'entrée du serveur Express
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const { sequelize } = require('./models');
const apiKeyAuth = require('./middleware/auth');

// Import des routes
const categoriesRouter = require('./routes/categories');
const artisansRouter = require('./routes/artisans');
const contactRouter = require('./routes/contact');

const app = express();
const PORT = process.env.PORT || 3001;

// -------------------------------------------------------
// Middlewares globaux
// -------------------------------------------------------

// Sécurité HTTP headers
app.use(helmet());

// CORS — autorise uniquement le frontend
app.use(
  cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type', 'x-api-key'],
  })
);

// Parsing JSON
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// -------------------------------------------------------
// Routes
// -------------------------------------------------------

// Route de santé (sans auth pour les checks de disponibilité)
app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'Serveur Trouve ton artisan — OK', timestamp: new Date() });
});

// Protection par clé API pour toutes les routes /api/*
app.use('/api', apiKeyAuth);

// Routes principales
app.use('/api/categories', categoriesRouter);
app.use('/api/artisans', artisansRouter);
app.use('/api/contact', contactRouter);

// -------------------------------------------------------
// Gestion des erreurs
// -------------------------------------------------------

// Route non trouvée
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.method} ${req.path} introuvable.` });
});

// Gestionnaire d'erreurs global
app.use((err, req, res, next) => {
  console.error('Erreur non gérée :', err.stack);
  res.status(500).json({ success: false, message: 'Erreur interne du serveur.' });
});

// -------------------------------------------------------
// Connexion BDD et démarrage du serveur
// -------------------------------------------------------
const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Connexion MySQL établie avec succès.');

    app.listen(PORT, () => {
      console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
      console.log(`   Environnement : ${process.env.NODE_ENV || 'development'}`);
    });
  } catch (error) {
    console.error('❌ Impossible de se connecter à la base de données :', error);
    process.exit(1);
  }
};

startServer();
