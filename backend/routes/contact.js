// routes/contact.js
const express = require('express');
const router = express.Router();
const nodemailer = require('nodemailer');
const { Artisan } = require('../models');

/**
 * POST /api/contact/:id
 * Envoie un email à l'artisan via le formulaire de contact
 * Body : { nom, email, objet, message }
 */
router.post('/:id', async (req, res) => {
  try {
    const { nom, email, objet, message } = req.body;

    // --- Validation des champs ---
    if (!nom || !email || !objet || !message) {
      return res.status(400).json({
        success: false,
        message: 'Tous les champs sont obligatoires (nom, email, objet, message).',
      });
    }

    // Validation email simple
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ success: false, message: 'Adresse email invalide.' });
    }

    // --- Récupération de l'artisan ---
    const artisan = await Artisan.findByPk(req.params.id, {
      attributes: ['id', 'nom', 'email'],
    });

    if (!artisan) {
      return res.status(404).json({ success: false, message: 'Artisan introuvable.' });
    }

    // --- Envoi de l'email ---
    const transporter = nodemailer.createTransport({
      host: process.env.MAIL_HOST,
      port: process.env.MAIL_PORT,
      secure: false,
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
    });

    const mailOptions = {
      from: `"Trouve ton artisan" <${process.env.MAIL_USER}>`,
      to: artisan.email,
      replyTo: email,
      subject: `[Trouve ton artisan] ${objet}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #0074c7;">Nouveau message de Trouve ton artisan</h2>
          <p>Bonjour <strong>${artisan.nom}</strong>,</p>
          <p>Vous avez reçu un message via la plateforme Trouve ton artisan :</p>
          <hr style="border-color: #0074c7;">
          <p><strong>De :</strong> ${nom} (${email})</p>
          <p><strong>Objet :</strong> ${objet}</p>
          <p><strong>Message :</strong></p>
          <blockquote style="border-left: 4px solid #0074c7; padding-left: 16px; color: #384050;">
            ${message.replace(/\n/g, '<br>')}
          </blockquote>
          <hr style="border-color: #0074c7;">
          <p style="color: #82b864; font-size: 12px;">
            Ce message vous a été transmis via la plateforme Trouve ton artisan — Région Auvergne-Rhône-Alpes
          </p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);

    res.json({
      success: true,
      message: `Votre message a bien été envoyé à ${artisan.nom}. Une réponse vous sera apportée sous 48h.`,
    });
  } catch (error) {
    console.error('Erreur POST /contact/:id :', error);
    res.status(500).json({ success: false, message: 'Erreur lors de l\'envoi de l\'email.' });
  }
});

module.exports = router;
