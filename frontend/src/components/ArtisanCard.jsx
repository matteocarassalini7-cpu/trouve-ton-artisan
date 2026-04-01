// components/ArtisanCard.jsx — Card réutilisable pour un artisan
import { Link } from 'react-router-dom';
import StarRating from './StarRating';

function ArtisanCard({ artisan }) {
  const { id, nom, entreprise, photo, note, specialite, localisation } = artisan;
  const displayName = entreprise || nom;

  return (
    <Link to={`/artisans/${id}`} style={{ textDecoration: 'none' }}>
      <article className="card artisan-card" aria-label={`Fiche de ${displayName}`}>
        {/* Photo ou avatar */}
        {photo ? (
          <img
            src={photo}
            alt={`Photo de ${displayName}`}
            className="card-img-top"
            loading="lazy"
          />
        ) : (
          <div className="artisan-avatar" aria-hidden="true">🔨</div>
        )}

        <div className="card-body">
          {/* Badge spécialité */}
          {specialite && (
            <span className="badge-specialite d-inline-block mb-2">
              {specialite.nom}
            </span>
          )}

          {/* Nom */}
          <h2 className="card-title h6 fw-bold text-dark mb-1">{displayName}</h2>
          {entreprise && nom !== entreprise && (
            <p className="text-muted small mb-1">{nom}</p>
          )}

          {/* Note */}
          <StarRating note={parseFloat(note)} />

          {/* Localisation */}
          <p className="localisation mt-2 mb-0">{localisation}</p>
        </div>
      </article>
    </Link>
  );
}

export default ArtisanCard;
