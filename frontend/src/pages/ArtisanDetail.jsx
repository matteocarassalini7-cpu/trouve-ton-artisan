// pages/ArtisanDetail.jsx — Fiche complète d'un artisan + formulaire de contact
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getArtisanById, envoyerContact } from '../services/api';
import StarRating from '../components/StarRating';

const INITIAL_FORM = { nom: '', email: '', message: '' };

function ArtisanDetail() {
  const { id } = useParams();
  const [artisan, setArtisan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [form, setForm] = useState(INITIAL_FORM);
  const [formErrors, setFormErrors] = useState({});
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null
  const [sending, setSending] = useState(false);

  useEffect(() => {
    setLoading(true);
    setNotFound(false);
    getArtisanById(id)
      .then((res) => {
        if (!res.data) { setNotFound(true); return; }
        setArtisan(res.data);
      })
      .catch((err) => {
        if (err.response?.status === 404) setNotFound(true);
      })
      .finally(() => setLoading(false));
  }, [id]);

  // ── Validation du formulaire ───────────────────────────────
  const validate = () => {
    const errors = {};
    if (!form.nom.trim()) errors.nom = 'Le nom est requis.';
    if (!form.email.trim()) {
      errors.email = "L'e-mail est requis.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errors.email = "L'adresse e-mail n'est pas valide.";
    }
    if (!form.message.trim()) errors.message = 'Le message est requis.';
    else if (form.message.trim().length < 10) errors.message = 'Le message est trop court (10 caractères minimum).';
    return errors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) setFormErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validate();
    if (Object.keys(errors).length > 0) { setFormErrors(errors); return; }

    setSending(true);
    setSubmitStatus(null);
    try {
      await envoyerContact(id, form);
      setSubmitStatus('success');
      setForm(INITIAL_FORM);
      setFormErrors({});
    } catch {
      setSubmitStatus('error');
    } finally {
      setSending(false);
    }
  };

  // ── États de chargement ────────────────────────────────────
  if (loading) {
    return (
      <div className="container py-5 text-center" role="status" aria-live="polite">
        <div className="loading-spinner" aria-label="Chargement en cours"></div>
        <p className="mt-3 text-muted">Chargement de la fiche artisan…</p>
      </div>
    );
  }

  if (notFound || !artisan) {
    return (
      <div className="container py-5 text-center">
        <h1 className="h3 mb-3">Artisan introuvable</h1>
        <p className="text-muted mb-4">Cette fiche n'existe pas ou a été supprimée.</p>
        <Link to="/artisans" className="btn btn-primary-tta">
          Retour à la liste
        </Link>
      </div>
    );
  }

  const { nom, entreprise, photo, note, specialite, localisation, a_propos, site_web } = artisan;
  const displayName = entreprise || nom;

  return (
    <div className="artisan-detail container py-5">
      {/* Fil d'Ariane */}
      <nav aria-label="Fil d'Ariane" className="mb-4">
        <ol className="breadcrumb">
          <li className="breadcrumb-item"><Link to="/">Accueil</Link></li>
          <li className="breadcrumb-item"><Link to="/artisans">Artisans</Link></li>
          <li className="breadcrumb-item active" aria-current="page">{displayName}</li>
        </ol>
      </nav>

      <div className="row g-5">
        {/* ── Colonne gauche : fiche ─────────────────────────── */}
        <div className="col-lg-5">
          <div className="artisan-detail-card">
            {photo ? (
              <img
                src={photo}
                alt={`Photo de ${displayName}`}
                className="artisan-detail-photo"
              />
            ) : (
              <div className="artisan-avatar-large" aria-hidden="true">🔨</div>
            )}

            <div className="p-4">
              {specialite && (
                <span className="badge-specialite d-inline-block mb-3">
                  {specialite.categorie?.nom && (
                    <>{specialite.categorie.nom} — </>
                  )}
                  {specialite.nom}
                </span>
              )}

              <h1 className="h3 fw-bold text-dark mb-1">{displayName}</h1>
              {entreprise && nom !== entreprise && (
                <p className="text-muted mb-2">{nom}</p>
              )}

              <StarRating note={parseFloat(note)} />

              <p className="localisation mt-3">
                <strong>Localisation :</strong> {localisation}
              </p>

              {site_web && (
                <p className="mt-2">
                  <strong>Site web :</strong>{' '}
                  <a
                    href={site_web}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary"
                  >
                    {site_web.replace(/^https?:\/\//, '')}
                  </a>
                </p>
              )}

              {a_propos && (
                <div className="mt-4">
                  <h2 className="h5 fw-bold mb-2">À propos</h2>
                  <p className="text-muted">{a_propos}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ── Colonne droite : formulaire de contact ─────────── */}
        <div className="col-lg-7">
          <div className="contact-form">
            <h2 className="h4 fw-bold mb-4">Contacter {displayName}</h2>

            {submitStatus === 'success' && (
              <div className="alert-success-tta mb-4" role="alert" aria-live="polite">
                ✅ Votre message a bien été envoyé ! {displayName} vous répondra dès que possible.
              </div>
            )}

            {submitStatus === 'error' && (
              <div className="alert-error-tta mb-4" role="alert" aria-live="polite">
                ❌ Une erreur est survenue. Veuillez réessayer ultérieurement.
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate aria-label={`Formulaire de contact pour ${displayName}`}>
              {/* Nom */}
              <div className="mb-3">
                <label htmlFor="contact-nom" className="form-label fw-semibold">
                  Votre nom <span aria-hidden="true">*</span>
                </label>
                <input
                  type="text"
                  id="contact-nom"
                  name="nom"
                  className={`form-control ${formErrors.nom ? 'is-invalid' : ''}`}
                  value={form.nom}
                  onChange={handleChange}
                  autoComplete="name"
                  aria-required="true"
                  aria-describedby={formErrors.nom ? 'error-nom' : undefined}
                />
                {formErrors.nom && (
                  <div id="error-nom" className="invalid-feedback">{formErrors.nom}</div>
                )}
              </div>

              {/* Email */}
              <div className="mb-3">
                <label htmlFor="contact-email" className="form-label fw-semibold">
                  Votre adresse e-mail <span aria-hidden="true">*</span>
                </label>
                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  className={`form-control ${formErrors.email ? 'is-invalid' : ''}`}
                  value={form.email}
                  onChange={handleChange}
                  autoComplete="email"
                  aria-required="true"
                  aria-describedby={formErrors.email ? 'error-email' : undefined}
                />
                {formErrors.email && (
                  <div id="error-email" className="invalid-feedback">{formErrors.email}</div>
                )}
              </div>

              {/* Message */}
              <div className="mb-4">
                <label htmlFor="contact-message" className="form-label fw-semibold">
                  Votre message <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  className={`form-control ${formErrors.message ? 'is-invalid' : ''}`}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Décrivez votre besoin en quelques mots…"
                  aria-required="true"
                  aria-describedby={formErrors.message ? 'error-message' : undefined}
                />
                {formErrors.message && (
                  <div id="error-message" className="invalid-feedback">{formErrors.message}</div>
                )}
              </div>

              <p className="text-muted small mb-3">
                <span aria-hidden="true">*</span> Champs obligatoires
              </p>

              <button
                type="submit"
                className="btn btn-primary-tta w-100"
                disabled={sending}
                aria-busy={sending}
              >
                {sending ? 'Envoi en cours…' : 'Envoyer le message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ArtisanDetail;
