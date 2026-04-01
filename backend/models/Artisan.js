// models/Artisan.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

/**
 * Modèle Artisan
 * Un artisan appartient à une seule spécialité (relation N-1)
 */
const Artisan = sequelize.define(
  'Artisan',
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    nom: {
      type: DataTypes.STRING(200),
      allowNull: false,
      validate: {
        notEmpty: true,
        len: [2, 200],
      },
    },
    entreprise: {
      type: DataTypes.STRING(200),
      allowNull: true,
    },
    photo: {
      type: DataTypes.STRING(500),
      allowNull: true,
    },
    note: {
      type: DataTypes.DECIMAL(2, 1),
      defaultValue: 0.0,
      validate: {
        min: 0,
        max: 5,
      },
    },
    specialite_id: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
    },
    localisation: {
      type: DataTypes.STRING(200),
      allowNull: false,
      validate: {
        notEmpty: true,
      },
    },
    a_propos: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    email: {
      type: DataTypes.STRING(255),
      allowNull: false,
      validate: {
        isEmail: true,
      },
    },
    site_web: {
      type: DataTypes.STRING(500),
      allowNull: true,
      validate: {
        isUrl: true,
      },
    },
    artisan_du_mois: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
  },
  {
    tableName: 'artisans',
    timestamps: true,
    underscored: true,
  }
);

module.exports = Artisan;
