// pages/NotFound.jsx — Page 404
import { Link, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

function NotFound() {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "404 — Page introuvable | Trouve ton artisan !";
    return () => {
      document.title = "Trouve ton artisan ! — Région Auvergne-Rhône-Alpes";
    };
  }, []);

  return (
    <div className="page-404 container py-5 text-center" aria-labelledby="notfound-title">
      <div className="notfound-illustration" aria-hidden="true">🔨</div>

      <h1 id="notfound-title" className="display-1 fw-bold" style={{ color: 'var(--color-primary)' }}>
        404
      </h1>

      <h2 className="h3 fw-bold mb-3">Page introuvable</h2>

      <p className="text-muted mb-5 fs-5">
        Oups ! La page que vous cherchez n'existe pas ou a été déplacée.
        <br />
        Pas de panique, nos artisans sont toujours là pour vous aider !
      </p>

      <div className="d-flex gap-3 justify-content-center flex-wrap">
        <Link to="/" className="btn btn-primary-tta">
          Retour à l'accueil
        </Link>
        <button
          className="btn btn-outline-secondary"
          onClick={() => navigate(-1)}
        >
          Page précédente
        </button>
        <Link to="/artisans" className="btn btn-outline-secondary">
          Voir les artisans
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
