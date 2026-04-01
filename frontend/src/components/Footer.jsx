// components/Footer.jsx — Pied de page identique sur toutes les pages
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="footer-tta">
      <div className="container">
        <div className="row align-items-start">
          {/* Logo + description */}
          <div className="col-lg-4 mb-3 mb-lg-0">
            <div className="footer-logo mb-2">
              Trouve ton artisan&nbsp;!<br />
              <span style={{ fontSize: '0.85rem', fontWeight: 400 }}>
                Avec la région Auvergne-Rhône-Alpes
              </span>
            </div>
            <p className="footer-address">
              101 cours Charlemagne<br />
              CS 20033 — 69269 LYON CEDEX 02<br />
              France<br />
              <a href="tel:+33426734000" style={{ color: 'rgba(255,255,255,0.7)' }}>
                +33 (0)4 26 73 40 00
              </a>
            </p>
          </div>

          {/* Liens légaux */}
          <div className="col-lg-4 mb-3 mb-lg-0">
            <h3 className="text-white mb-3" style={{ fontSize: '1rem' }}>Informations légales</h3>
            <div className="footer-links d-flex flex-column gap-1">
              <Link to="/mentions-legales">Mentions légales</Link>
              <Link to="/donnees-personnelles">Données personnelles</Link>
              <Link to="/accessibilite">Accessibilité</Link>
              <Link to="/cookies">Politique de cookies</Link>
            </div>
          </div>

          {/* Conformité WCAG */}
          <div className="col-lg-4">
            <h3 className="text-white mb-3" style={{ fontSize: '1rem' }}>Accessibilité</h3>
            <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)' }}>
              Ce site s'efforce de respecter les recommandations{' '}
              <a
                href="https://www.w3.org/TR/WCAG21/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'rgba(255,255,255,0.8)' }}
              >
                WCAG 2.1
              </a>{' '}
              pour garantir son accessibilité au plus grand nombre.
            </p>
          </div>
        </div>

        <div className="footer-bottom text-center">
          <p className="mb-0">
            © {new Date().getFullYear()} Région Auvergne-Rhône-Alpes — Tous droits réservés
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
