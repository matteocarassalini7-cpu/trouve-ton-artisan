// routes/categories.js
const express = require('express');
const router = express.Router();
const { Categorie, Specialite } = require('../models');

/**
 * GET /api/categories
 * Récupère toutes les catégories avec leurs spécialités
 */
router.get('/', async (req, res) => {
  try {
    const categories = await Categorie.findAll({
      include: [
        {
          model: Specialite,
          as: 'specialites',
          attributes: ['id', 'nom'],
        },
      ],
      order: [['nom', 'ASC']],
    });

    res.json({ success: true, data: categories });
  } catch (error) {
    console.error('Erreur GET /categories :', error);
    res.status(500).json({ success: false, message: 'Erreur serveur.' });
  }
});

/**
 * GET /api/categories/:id
 * Récupère une catégorie par son ID avec ses spécialités
 */
router.get('/:id', async (req, res) => {
  try {
    const categorie = await Categorie.findByPk(req.params.id, {
      include: [{ model: Specialite, as: 'specialites' }],
    });

    if (!categorie) {
      return res.status(404).json({ success: false, message: 'Catégorie introuvable.' });
    }

    res.json({ success: true, data: categorie });
  } catch (error) {
    console.error('Erreur GET /categories/:id :', error);
    res.status(500).json({ success: false, message: 'Erreur serveur.' });
  }
});

module.exports = router;
