import { useParams, useSearchParams } from 'react-router';
import Seo from '../components/Seo.jsx';
import CarteArtisan from '../components/CarteArtisan.jsx';
import useApi from '../components/useApi.js';
import { Chargement, MessageErreur } from '../components/Chargement.jsx';
import { api } from '../api/client.js';
import PageIntrouvable from './PageIntrouvable.jsx';

/**
 * Liste des artisans, selon deux modes :
 *  - /categorie/:id      → artisans d'une catégorie (menu du header)
 *  - /recherche?q=texte  → résultats de la barre de recherche (sur le nom)
 */
export default function ListeArtisans({ mode }) {
  const { id } = useParams();
  const [parametres] = useSearchParams();
  const texte = (parametres.get('q') || '').trim();
  const estCategorie = mode === 'categorie';
  const idValide = /^[1-9]\d*$/.test(id || '');

  // Nom de la catégorie (pour le titre de la page)
  const categorie = useApi(
    () => (estCategorie && idValide ? api.categorie(id) : Promise.resolve(null)),
    [estCategorie, id],
  );

  // Artisans correspondants
  const liste = useApi(() => {
    if (estCategorie) return idValide ? api.artisansParCategorie(id) : Promise.resolve([]);
    return texte ? api.rechercher(texte.slice(0, 50)) : Promise.resolve([]);
  }, [estCategorie, id, texte]);

  // Catégorie inexistante (ex. /categorie/99) → page 404
  if (estCategorie && (!idValide || categorie.erreur?.status === 404 || categorie.erreur?.status === 400)) {
    return <PageIntrouvable />;
  }

  const titre = estCategorie
    ? categorie.donnees?.nom || 'Catégorie'
    : `Résultats pour « ${texte} »`;
  const description = estCategorie
    ? `Les artisans de la catégorie ${titre} en Auvergne-Rhône-Alpes : notes, spécialités et localisation.`
    : `Résultats de recherche d'artisans pour « ${texte} » en Auvergne-Rhône-Alpes.`;

  const artisans = liste.donnees || [];

  return (
    <div className="container py-4 py-md-5">
      <Seo titre={titre} description={description} />
      <h1 className="mb-2">{estCategorie ? `Artisans : ${titre}` : titre}</h1>

      {liste.chargement && <Chargement texte="Chargement des artisans…" />}
      {liste.erreur && <MessageErreur>{liste.erreur.message}</MessageErreur>}

      {!liste.chargement && !liste.erreur && (
        <>
          {/* Nombre de résultats annoncé aux lecteurs d'écran */}
          <p className="mb-4" role="status">
            {!estCategorie && !texte
              ? 'Saisissez le nom d’un artisan dans la barre de recherche.'
              : `${artisans.length} artisan${artisans.length > 1 ? 's' : ''} trouvé${artisans.length > 1 ? 's' : ''}.`}
          </p>
          {artisans.length > 0 && (
            <ul className="list-unstyled row g-3 mb-0">
              {artisans.map((a) => (
                <li key={a.id_artisan} className="col-md-6 col-lg-4">
                  <CarteArtisan artisan={a} niveauTitre="h2" />
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </div>
  );
}
