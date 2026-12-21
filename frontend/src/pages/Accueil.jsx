import Seo from '../components/Seo.jsx';
import CarteArtisan from '../components/CarteArtisan.jsx';
import useApi from '../components/useApi.js';
import { Chargement, MessageErreur } from '../components/Chargement.jsx';
import { api } from '../api/client.js';

// Les 4 étapes imposées par le brief (numéro + texte obligatoires)
const ETAPES = [
  'Choisir la catégorie d’artisanat dans le menu.',
  'Choisir un artisan.',
  'Le contacter via le formulaire de contact.',
  'Une réponse sera apportée sous 48h.',
];

export default function Accueil() {
  const { donnees: artisans, chargement, erreur } = useApi(() => api.artisansDuMois(), []);

  return (
    <>
      <Seo
        description="Trouvez un artisan de la région Auvergne-Rhône-Alpes (bâtiment, services, fabrication, alimentation) et contactez-le en ligne. Réponse sous 48 h."
      />

      <section className="bandeau" aria-labelledby="titre-etapes">
        <div className="container">
          <h1 className="visually-hidden">Trouve ton artisan avec la région Auvergne-Rhône-Alpes</h1>
          <h2 id="titre-etapes" className="mb-4">Comment trouver mon artisan ?</h2>
          <ol className="etapes row g-3 mb-0">
            {ETAPES.map((texte, i) => (
              <li key={texte} className="col-sm-6 col-lg-3">
                <div className="etapes__item">
                  <span className="etapes__numero" aria-hidden="true">{i + 1}</span>
                  <span className="visually-hidden">Étape {i + 1} : </span>
                  {texte}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container py-5" aria-labelledby="titre-top">
        <h2 id="titre-top" className="mb-4">Les artisans du mois</h2>
        {chargement && <Chargement texte="Chargement des artisans du mois…" />}
        {erreur && <MessageErreur>Impossible d’afficher les artisans du mois pour le moment.</MessageErreur>}
        {artisans && (
          <ul className="list-unstyled row g-3 mb-0">
            {artisans.map((a) => (
              <li key={a.id_artisan} className="col-md-6 col-lg-4">
                <CarteArtisan artisan={a} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
