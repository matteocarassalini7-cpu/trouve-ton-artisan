// middleware/auth.js — Protection de l'API par clé secrète
/**
 * Middleware d'authentification par API Key
 * L'accès à l'API est limité à l'application (conformément au cahier des charges)
 * La clé doit être envoyée dans le header : x-api-key
 */
const apiKeyAuth = (req, res, next) => {
  const apiKey = req.headers['x-api-key'];

  if (!apiKey || apiKey !== process.env.API_KEY) {
    return res.status(401).json({
      success: false,
      message: 'Accès non autorisé. Clé API manquante ou invalide.',
    });
  }

  next();
};

module.exports = apiKeyAuth;
