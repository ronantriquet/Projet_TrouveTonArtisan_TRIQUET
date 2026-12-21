import { Link, useParams } from 'react-router';
import Seo from '../components/Seo.jsx';
import Etoiles from '../components/Etoiles.jsx';
import FormulaireContact from '../components/FormulaireContact.jsx';
import useApi from '../components/useApi.js';
import { imageArtisan } from '../components/imageArtisan.js';
import { Chargement, MessageErreur } from '../components/Chargement.jsx';
import { api } from '../api/client.js';
import PageIntrouvable from './PageIntrouvable.jsx';

/**
 * Fiche complète d'un artisan : nom, image, note, spécialité, localisation,
 * « À propos », site web (le cas échéant) et formulaire de contact.
 */
export default function FicheArtisan() {
  const { id } = useParams();
  const idValide = /^[1-9]\d*$/.test(id || '');
  const { donnees: artisan, chargement, erreur } = useApi(
    () => (idValide ? api.artisan(id) : Promise.reject(Object.assign(new Error(), { status: 404 }))),
    [id],
  );

  if (erreur?.status === 404 || erreur?.status === 400) return <PageIntrouvable />;

  return (
    <div className="container py-4 py-md-5">
      {chargement && <Chargement texte="Chargement de la fiche…" />}
      {erreur && <MessageErreur>{erreur.message}</MessageErreur>}

      {artisan && (
        <>
          <Seo
            titre={`${artisan.nom}, ${artisan.specialite.nom.toLowerCase()} à ${artisan.ville}`}
            description={`${artisan.nom}, ${artisan.specialite.nom.toLowerCase()} à ${artisan.ville} (Auvergne-Rhône-Alpes). Note de ${artisan.note}/5. Contactez cet artisan en ligne.`}
          />

          {/* Fil d'Ariane : aide à se repérer */}
          <nav aria-label="Fil d'Ariane" className="mb-3">
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item"><Link to="/">Accueil</Link></li>
              <li className="breadcrumb-item">
                <Link to={`/categorie/${artisan.specialite.categorie.id_categorie}`}>
                  {artisan.specialite.categorie.nom}
                </Link>
              </li>
              <li className="breadcrumb-item active" aria-current="page">{artisan.nom}</li>
            </ol>
          </nav>

          <div className="row g-4 align-items-start">
            <div className="col-md-4 col-lg-3">
              <img
                className="fiche__image"
                src={imageArtisan(artisan)}
                alt={artisan.image ? `${artisan.nom}` : `Illustration de la catégorie ${artisan.specialite.categorie.nom}`}
                width="260"
                height="260"
              />
            </div>

            <div className="col-md-8 col-lg-9">
              <h1 className="mb-2">{artisan.nom}</h1>
              <Etoiles note={artisan.note} idUnique="fiche" />
              <dl className="row mt-3 mb-0">
                <dt className="col-sm-3">Spécialité</dt>
                <dd className="col-sm-9"><span className="badge-specialite">{artisan.specialite.nom}</span></dd>
                <dt className="col-sm-3">Localisation</dt>
                <dd className="col-sm-9">{artisan.ville}</dd>
                {artisan.site_web && (
                  <>
                    <dt className="col-sm-3">Site web</dt>
                    <dd className="col-sm-9">
                      <a href={artisan.site_web} target="_blank" rel="noopener noreferrer">
                        {artisan.site_web.replace(/^https?:\/\//, '')}
                        <span className="visually-hidden"> (ouvre un nouvel onglet)</span>
                      </a>
                    </dd>
                  </>
                )}
              </dl>
            </div>
          </div>

          <div className="row g-4 mt-2">
            <section className="col-lg-5" aria-labelledby="titre-a-propos">
              <h2 id="titre-a-propos" className="h3">À propos</h2>
              <p>{artisan.a_propos}</p>
            </section>
            <div className="col-lg-7">
              <FormulaireContact idArtisan={artisan.id_artisan} nomArtisan={artisan.nom} />
            </div>
          </div>
        </>
      )}
    </div>
  );
}
