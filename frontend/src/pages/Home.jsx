// pages/Home.jsx — Page d'accueil : hero + "Comment ça marche" + artisans du mois
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getArtisansDuMois } from '../services/api';
import ArtisanCard from '../components/ArtisanCard';

function Home() {
  const [artisansDuMois, setArtisansDuMois] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    getArtisansDuMois()
      .then((res) => setArtisansDuMois(res.data || []))
      .catch(() => setError('Impossible de charger les artisans du mois.'))
      .finally(() => setLoading(false));
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/artisans?search=${encodeURIComponent(searchTerm.trim())}`);
    }
  };

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="hero-section" aria-labelledby="hero-title">
        <div className="container">
          <h1 id="hero-title">Trouve ton artisan !</h1>
          <p className="hero-subtitle">
            La plateforme de la Région Auvergne-Rhône-Alpes pour trouver
            l'artisan local qui correspond à vos besoins.
          </p>

          {/* Barre de recherche hero */}
          <form
            className="d-flex search-bar justify-content-center"
            onSubmit={handleSearch}
            role="search"
            aria-label="Recherche d'artisan"
          >
            <input
              type="search"
              className="form-control"
              placeholder="Plombier, électricien, charpentier…"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              aria-label="Rechercher un artisan par métier ou nom"
            />
            <button
              type="submit"
              className="btn btn-search"
              aria-label="Lancer la recherche"
            >
              🔍
            </button>
          </form>

          <Link to="/artisans" className="btn btn-primary-tta mt-3">
            Voir tous les artisans
          </Link>
        </div>
      </section>

      {/* ── COMMENT ÇA MARCHE ────────────────────────────────── */}
      <section className="how-it-works py-5" aria-labelledby="how-title">
        <div className="container">
          <h2 id="how-title" className="section-title text-center mb-5">
            Comment trouver mon artisan ?
          </h2>
          <div className="row g-4">
            {[
              {
                num: '1',
                icon: '🔍',
                title: 'Recherchez',
                desc: "Utilisez la barre de recherche ou parcourez les catégories pour trouver l'artisan qu'il vous faut.",
              },
              {
                num: '2',
                icon: '📋',
                title: 'Comparez',
                desc: "Consultez les fiches détaillées : spécialité, note, localisation et informations de l'artisan.",
              },
              {
                num: '3',
                icon: '✉️',
                title: 'Contactez',
                desc: "Envoyez directement un message à l'artisan via le formulaire de contact intégré à sa fiche.",
              },
            ].map(({ num, icon, title, desc }) => (
              <div key={num} className="col-md-4">
                <div className="step-card text-center">
                  <div className="step-number" aria-hidden="true">{num}</div>
                  <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }} aria-hidden="true">
                    {icon}
                  </div>
                  <h3 className="h5 fw-bold mb-2">{title}</h3>
                  <p className="text-muted mb-0">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ARTISANS DU MOIS ─────────────────────────────────── */}
      <section
        className="py-5 bg-light"
        aria-labelledby="artisans-mois-title"
      >
        <div className="container">
          <h2 id="artisans-mois-title" className="section-title text-center mb-5">
            Artisans du mois
          </h2>

          {loading && (
            <div className="text-center py-4" role="status" aria-live="polite">
              <div className="loading-spinner" aria-label="Chargement en cours"></div>
            </div>
          )}

          {error && (
            <div className="alert-error-tta text-center" role="alert">
              {error}
            </div>
          )}

          {!loading && !error && (
            <div className="row g-4 justify-content-center">
              {artisansDuMois.map((artisan) => (
                <div key={artisan.id} className="col-sm-6 col-lg-4">
                  <ArtisanCard artisan={artisan} />
                </div>
              ))}
            </div>
          )}

          <div className="text-center mt-5">
            <Link to="/artisans" className="btn btn-primary-tta">
              Découvrir tous les artisans
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
