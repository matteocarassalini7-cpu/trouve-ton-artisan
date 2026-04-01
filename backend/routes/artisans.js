// routes/artisans.js
const express = require('express');
const router = express.Router();
const { Op } = require('sequelize');
const { Artisan, Specialite, Categorie } = require('../models');

// Inclusion par défaut (spécialité + catégorie)
const includeSpecialite = {
  model: Specialite,
  as: 'specialite',
  attributes: ['id', 'nom'],
  include: [
    {
      model: Categorie,
      as: 'categorie',
      attributes: ['id', 'nom'],
    },
  ],
};

/**
 * GET /api/artisans
 * Récupère tous les artisans avec filtres optionnels :
 * - ?search=nom       → recherche par nom d'artisan
 * - ?categorie=id     → filtre par catégorie
 * - ?specialite=id    → filtre par spécialité
 */
router.get('/', async (req, res) => {
  try {
    const { search, categorie, specialite } = req.query;
    const whereArtisan = {};
    const whereSpecialite = {};

    // Filtre par nom (recherche)
    if (search) {
      whereArtisan[Op.or] = [
        { nom: { [Op.like]: `%${search}%` } },
        { entreprise: { [Op.like]: `%${search}%` } },
      ];
    }

    // Filtre par spécialité
    if (specialite) {
      whereArtisan.specialite_id = specialite;
    }

    // Filtre par catégorie (via la spécialité)
    if (categorie) {
      whereSpecialite.categorie_id = categorie;
    }

    const artisans = await Artisan.findAll({
      where: whereArtisan,
      include: [
        {
          ...includeSpecialite,
          where: Object.keys(whereSpecialite).length ? whereSpecialite : undefined,
          required: Object.keys(whereSpecialite).length > 0,
        },
      ],
      order: [['note', 'DESC']],
    });

    res.json({ success: true, data: artisans, total: artisans.length });
  } catch (error) {
    console.error('Erreur GET /artisans :', error);
    res.status(500).json({ success: false, message: 'Erreur serveur.' });
  }
});

/**
 * GET /api/artisans/mois
 * Récupère les 3 artisans du mois (artisan_du_mois = true)
 */
router.get('/mois', async (req, res) => {
  try {
    const artisans = await Artisan.findAll({
      where: { artisan_du_mois: true },
      include: [includeSpecialite],
      order: [['note', 'DESC']],
      limit: 3,
    });

    res.json({ success: true, data: artisans });
  } catch (error) {
    console.error('Erreur GET /artisans/mois :', error);
    res.status(500).json({ success: false, message: 'Erreur serveur.' });
  }
});

/**
 * GET /api/artisans/:id
 * Récupère un artisan par son ID (fiche complète)
 */
router.get('/:id', async (req, res) => {
  try {
    const artisan = await Artisan.findByPk(req.params.id, {
      include: [includeSpecialite],
    });

    if (!artisan) {
      return res.status(404).json({ success: false, message: 'Artisan introuvable.' });
    }

    res.json({ success: true, data: artisan });
  } catch (error) {
    console.error('Erreur GET /artisans/:id :', error);
    res.status(500).json({ success: false, message: 'Erreur serveur.' });
  }
});

module.exports = router;
