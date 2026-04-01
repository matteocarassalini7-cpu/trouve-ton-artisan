// models/Categorie.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

/**
 * Modèle Categorie
 * Représente une catégorie d'artisanat (Bâtiment, Services, Fabrication, Alimentation)
 */
const Categorie = sequelize.define(
  'Categorie',
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    nom: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
      validate: {
        notEmpty: true,
        len: [2, 100],
      },
    },
  },
  {
    tableName: 'categories',
    timestamps: true,
    underscored: true,
  }
);

module.exports = Categorie;
