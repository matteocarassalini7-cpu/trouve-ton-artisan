// models/Specialite.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

/**
 * Modèle Specialite
 * Une spécialité est rattachée à une seule catégorie (relation N-1)
 */
const Specialite = sequelize.define(
  'Specialite',
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    nom: {
      type: DataTypes.STRING(150),
      allowNull: false,
      validate: {
        notEmpty: true,
        len: [2, 150],
      },
    },
    categorie_id: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
    },
  },
  {
    tableName: 'specialites',
    timestamps: true,
    underscored: true,
  }
);

module.exports = Specialite;
