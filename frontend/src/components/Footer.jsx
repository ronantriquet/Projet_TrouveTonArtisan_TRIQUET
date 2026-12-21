import { Link } from 'react-router';

/** Pages légales : leur contenu sera rédigé plus tard par un cabinet spécialisé. */
export const PAGES_LEGALES = [
  { chemin: '/mentions-legales', titre: 'Mentions légales' },
  { chemin: '/donnees-personnelles', titre: 'Données personnelles' },
  { chemin: '/accessibilite', titre: 'Accessibilité' },
  { chemin: '/cookies', titre: 'Cookies' },
];

/** Footer identique sur toutes les pages : liens légaux et contact de l'antenne de Lyon. */
export default function Footer() {
  return (
    <footer className="pied mt-5">
      <div className="container py-4 py-md-5">
        <div className="row gy-4">
          <div className="col-md-6">
            <h2 className="pied__titre">Antenne de Lyon</h2>
            <address className="mb-0">
              Région Auvergne-Rhône-Alpes<br />
              101 cours Charlemagne<br />
              CS 20033<br />
              69269 LYON CEDEX 02<br />
              France<br />
              <a href="tel:+33426734000">+33 (0)4 26 73 40 00</a>
            </address>
          </div>
          <nav className="col-md-6" aria-label="Informations légales">
            <h2 className="pied__titre">Informations légales</h2>
            <ul className="list-unstyled mb-0">
              {PAGES_LEGALES.map((p) => (
                <li key={p.chemin} className="mb-1">
                  <Link to={p.chemin}>{p.titre}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="mt-4 mb-0 small">© {new Date().getFullYear()} Région Auvergne-Rhône-Alpes — Trouve ton artisan</p>
      </div>
    </footer>
  );
}
