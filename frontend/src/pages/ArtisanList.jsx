// pages/ArtisanList.jsx — Liste filtrée des artisans
import { useEffect, useState, useCallback } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { getArtisans, getCategories } from '../services/api';
import ArtisanCard from '../components/ArtisanCard';

function ArtisanList() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [artisans, setArtisans] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const categorieParam = searchParams.get('categorie') || '';
  const searchParam = searchParams.get('search') || '';

  // Chargement des catégories pour les filtres
  useEffect(() => {
    getCategories()
      .then((res) => setCategories(res.data || []))
      .catch(() => {}); // silencieux, filtre reste vide
  }, []);

  // Chargement des artisans selon les filtres
  const loadArtisans = useCallback(() => {
    setLoading(true);
    setError(null);
    const params = {};
    if (categorieParam) params.categorie = categorieParam;
    if (searchParam) params.search = searchParam;

    getArtisans(params)
      .then((res) => setArtisans(res.data || []))
      .catch(() => setError('Impossible de charger la liste des artisans.'))
      .finally(() => setLoading(false));
  }, [categorieParam, searchParam]);

  useEffect(() => {
    loadArtisans();
  }, [loadArtisans]);

  // Titre dynamique
  const titre = searchParam
    ? `Résultats pour « ${searchParam} »`
    : categorieParam && categories.find((c) => String(c.id) === categorieParam)
    ? categories.find((c) => String(c.id) === categorieParam).nom
    : 'Tous les artisans';

  // Appliquer un filtre de catégorie
  const handleCategorieClick = (id) => {
    const next = new URLSearchParams();
    if (id) next.set('categorie', id);
    setSearchParams(next);
  };

  // Effacer tous les filtres
  const handleReset = () => setSearchParams({});

  return (
    <div className="container py-5">
      {/* Titre */}
      <h1 className="section-title mb-4">{titre}</h1>

      {/* ── FILTRES ─────────────────────────────────────────── */}
      <nav className="filters-bar mb-4" aria-label="Filtrer par catégorie">
        <button
          className={`filter-chip ${!categorieParam && !searchParam ? 'active' : ''}`}
          onClick={handleReset}
          aria-pressed={!categorieParam && !searchParam}
        >
          Tous
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            className={`filter-chip ${categorieParam === String(cat.id) ? 'active' : ''}`}
            onClick={() => handleCategorieClick(String(cat.id))}
            aria-pressed={categorieParam === String(cat.id)}
          >
            {cat.nom}
          </button>
        ))}
      </nav>

      {/* ── RÉSULTATS ───────────────────────────────────────── */}
      {loading && (
        <div className="text-center py-5" role="status" aria-live="polite">
          <div className="loading-spinner" aria-label="Chargement en cours"></div>
          <p className="mt-3 text-muted">Chargement des artisans…</p>
        </div>
      )}

      {error && (
        <div className="alert-error-tta text-center my-4" role="alert">
          {error}
          <button className="btn btn-sm btn-outline-secondary ms-3" onClick={loadArtisans}>
            Réessayer
          </button>
        </div>
      )}

      {!loading && !error && artisans.length === 0 && (
        <div className="text-center py-5">
          <p className="text-muted fs-5 mb-4">
            Aucun artisan trouvé{searchParam ? ` pour « ${searchParam} »` : ''}.
          </p>
          <Link to="/artisans" className="btn btn-primary-tta" onClick={handleReset}>
            Voir tous les artisans
          </Link>
        </div>
      )}

      {!loading && !error && artisans.length > 0 && (
        <>
          <p className="text-muted mb-4" aria-live="polite">
            {artisans.length} artisan{artisans.length > 1 ? 's' : ''} trouvé{artisans.length > 1 ? 's' : ''}
          </p>
          <div className="row g-4">
            {artisans.map((artisan) => (
              <div key={artisan.id} className="col-sm-6 col-lg-4 col-xl-3">
                <ArtisanCard artisan={artisan} />
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default ArtisanList;
