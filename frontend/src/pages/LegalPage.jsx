// pages/LegalPage.jsx — Pages légales (mentions, données, accessibilité, cookies)
import { Link } from 'react-router-dom';
import { useEffect } from 'react';

function LegalPage({ title }) {
  // Mettre à jour le titre de la page dans l'onglet
  useEffect(() => {
    document.title = `${title} — Trouve ton artisan !`;
    return () => {
      document.title = "Trouve ton artisan ! — Région Auvergne-Rhône-Alpes";
    };
  }, [title]);

  return (
    <div className="container py-5">
      <nav aria-label="Fil d'Ariane" className="mb-4">
        <ol className="breadcrumb">
          <li className="breadcrumb-item"><Link to="/">Accueil</Link></li>
          <li className="breadcrumb-item active" aria-current="page">{title}</li>
        </ol>
      </nav>

      <h1 className="section-title mb-4">{title}</h1>

      <div
        className="p-4 bg-light rounded text-center"
        style={{ minHeight: '200px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}
        role="status"
        aria-live="polite"
      >
        <p className="text-muted fs-5 mb-3">🚧 Page en cours de construction</p>
        <p className="text-muted">
          Cette page sera disponible prochainement. Merci de votre compréhension.
        </p>
        <Link to="/" className="btn btn-primary-tta mt-3">
          Retour à l'accueil
        </Link>
      </div>
    </div>
  );
}

export default LegalPage;
