// models/index.js — Associations entre les modèles
const sequelize = require('../config/database');
const Categorie = require('./Categorie');
const Specialite = require('./Specialite');
const Artisan = require('./Artisan');

// --- Associations ---
// Une catégorie a plusieurs spécialités
Categorie.hasMany(Specialite, { foreignKey: 'categorie_id', as: 'specialites' });
Specialite.belongsTo(Categorie, { foreignKey: 'categorie_id', as: 'categorie' });

// Une spécialité a plusieurs artisans
Specialite.hasMany(Artisan, { foreignKey: 'specialite_id', as: 'artisans' });
Artisan.belongsTo(Specialite, { foreignKey: 'specialite_id', as: 'specialite' });

module.exports = { sequelize, Categorie, Specialite, Artisan };
