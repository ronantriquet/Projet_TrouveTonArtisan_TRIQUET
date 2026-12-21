import { useEffect } from 'react';

const SITE = 'Trouve ton artisan';

/**
 * Référencement : met à jour le titre et la description de chaque page
 * pour les moteurs de recherche (exigence du brief).
 */
export default function Seo({ titre, description }) {
  useEffect(() => {
    document.title = titre ? `${titre} | ${SITE}` : `${SITE} | Région Auvergne-Rhône-Alpes`;

    let balise = document.querySelector('meta[name="description"]');
    if (!balise) {
      balise = document.createElement('meta');
      balise.setAttribute('name', 'description');
      document.head.appendChild(balise);
    }
    if (description) balise.setAttribute('content', description);
  }, [titre, description]);

  return null;
}
