// components/Header.jsx — Navbar identique sur toutes les pages
import { useState, useEffect } from 'react';
import { Link, useNavigate, NavLink } from 'react-router-dom';
import { getCategories } from '../services/api';

function Header() {
  const [categories, setCategories] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  // Chargement des catégories depuis la BDD
  useEffect(() => {
    getCategories()
      .then((res) => setCategories(res.data || []))
      .catch((err) => console.error('Erreur chargement catégories :', err));
  }, []);

  // Soumission de la recherche
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/artisans?search=${encodeURIComponent(searchTerm.trim())}`);
      setSearchTerm('');
      setMenuOpen(false);
    }
  };

  return (
    <header>
      <nav className="navbar navbar-tta navbar-expand-lg" aria-label="Navigation principale">
        <div className="container">
          {/* Logo */}
          <Link to="/" className="navbar-brand">
            Trouve ton artisan !
            <span>Avec la région Auvergne-Rhône-Alpes</span>
          </Link>

          {/* Bouton mobile */}
          <button
            className="navbar-toggler border-0"
            type="button"
            aria-label="Ouvrir le menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span style={{ color: 'white', fontSize: '1.5rem' }}>☰</span>
          </button>

          {/* Menu */}
          <div className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`}>
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
              {/* Catégories chargées depuis la BDD */}
              {categories.map((cat) => (
                <li className="nav-item" key={cat.id}>
                  <NavLink
                    to={`/artisans?categorie=${cat.id}`}
                    className="nav-link"
                    onClick={() => setMenuOpen(false)}
                  >
                    {cat.nom}
                  </NavLink>
                </li>
              ))}
            </ul>

            {/* Barre de recherche */}
            <form className="d-flex search-bar" onSubmit={handleSearch} role="search">
              <input
                type="search"
                className="form-control"
                placeholder="Rechercher un artisan..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                aria-label="Rechercher un artisan"
              />
              <button type="submit" className="btn btn-search" aria-label="Lancer la recherche">
                🔍
              </button>
            </form>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Header;
