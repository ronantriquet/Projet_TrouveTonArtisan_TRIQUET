import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router';
import { api } from '../api/client.js';

/**
 * Header identique sur toutes les pages : logo, menu des catégories
 * (textes issus de la base de données) et barre de recherche.
 */
export default function Header() {
  const [categories, setCategories] = useState([]);
  const [menuOuvert, setMenuOuvert] = useState(false);
  const [recherche, setRecherche] = useState('');
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // Les libellés du menu viennent de la base (exigence du brief)
  useEffect(() => {
    api.categories().then(setCategories).catch(() => setCategories([]));
  }, []);

  // Sur mobile, le menu se referme après un changement de page
  useEffect(() => setMenuOuvert(false), [pathname]);

  function lancerRecherche(e) {
    e.preventDefault();
    const texte = recherche.trim();
    if (texte) navigate(`/recherche?q=${encodeURIComponent(texte)}`);
  }

  return (
    <header className="entete">
      <div className="container py-3">
        <div className="d-flex justify-content-between align-items-center gap-3 flex-wrap">
          <Link to="/" className="entete__logo">
            <img
              src="/images/logo.png"
              alt="Trouve ton artisan, avec la région Auvergne-Rhône-Alpes : retour à l'accueil"
              width="260"
              height="55"
            />
          </Link>

          <button
            type="button"
            className="entete__burger d-lg-none"
            aria-expanded={menuOuvert}
            aria-controls="menu-principal"
            onClick={() => setMenuOuvert((o) => !o)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path fill="currentColor" d={menuOuvert ? 'M6 5l13 13-1 1L5 6zm13 1L6 19l-1-1L18 5z' : 'M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z'} />
            </svg>
            <span className="visually-hidden">{menuOuvert ? 'Fermer le menu' : 'Ouvrir le menu'}</span>
          </button>

          <form className="recherche" role="search" onSubmit={lancerRecherche}>
            <label htmlFor="champ-recherche" className="visually-hidden">Rechercher un artisan par son nom</label>
            <div className="input-group">
              <input
                id="champ-recherche"
                type="search"
                className="form-control"
                placeholder="Rechercher un artisan…"
                value={recherche}
                maxLength={50}
                onChange={(e) => setRecherche(e.target.value)}
              />
              <button type="submit" className="btn btn-primary">
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path fill="currentColor" d="M10 2a8 8 0 0 1 6.3 12.9l5.4 5.4-1.4 1.4-5.4-5.4A8 8 0 1 1 10 2zm0 2a6 6 0 1 0 0 12 6 6 0 0 0 0-12z" />
                </svg>
                <span className="visually-hidden">Rechercher</span>
              </button>
            </div>
          </form>
        </div>
      </div>

      <nav className="entete__menu" aria-label="Catégories d'artisanat">
        <div className="container px-0 px-lg-3">
          <ul id="menu-principal" className={`list-unstyled mb-0 d-lg-flex ${menuOuvert ? '' : 'd-none'}`}>
            {categories.map((c) => (
              <li key={c.id_categorie}>
                <NavLink className="entete__lien" to={`/categorie/${c.id_categorie}`}>
                  {c.nom}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
