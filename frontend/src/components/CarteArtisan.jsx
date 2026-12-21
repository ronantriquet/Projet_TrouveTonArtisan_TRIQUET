import { Link } from 'react-router';
import Etoiles from './Etoiles.jsx';
import { imageArtisan } from './imageArtisan.js';

/**
 * Fiche résumée (card) d'un artisan : nom, note, spécialité, localisation.
 * Toute la carte est cliquable et mène à la fiche complète.
 * niveauTitre : h2 ou h3 selon la page, pour garder une hiérarchie de titres logique.
 */
export default function CarteArtisan({ artisan, niveauTitre: Titre = 'h3' }) {
  return (
    <article className="carte-artisan p-3 d-flex gap-3 align-items-start">
      <img
        className="carte-artisan__image"
        src={imageArtisan(artisan)}
        alt=""
        width="64"
        height="64"
        loading="lazy"
      />
      <div>
        <Titre className="carte-artisan__nom">
          <Link className="carte-artisan__lien" to={`/artisan/${artisan.id_artisan}`}>
            {artisan.nom}
          </Link>
        </Titre>
        <Etoiles note={artisan.note} idUnique={`carte-${artisan.id_artisan}`} />
        <p className="mb-1 mt-2">
          <span className="visually-hidden">Spécialité : </span>
          <span className="badge-specialite">{artisan.specialite.nom}</span>
        </p>
        <p className="mb-0">
          <span className="visually-hidden">Localisation : </span>
          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" focusable="false" className="me-1">
            <path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
          </svg>
          {artisan.ville}
        </p>
      </div>
    </article>
  );
}
