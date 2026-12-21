/**
 * Appels à l'API : un seul endroit pour l'adresse, la clé d'accès et les erreurs.
 */
const BASE = `${import.meta.env.VITE_API_URL || ''}/api`;
const CLE = import.meta.env.VITE_API_KEY;

async function requete(chemin, options = {}) {
  const reponse = await fetch(`${BASE}${chemin}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': CLE, // l'API refuse toute requête sans cette clé
      ...options.headers,
    },
  });

  const donnees = await reponse.json().catch(() => ({}));
  if (!reponse.ok) {
    const erreur = new Error(donnees.message || 'Une erreur est survenue.');
    erreur.status = reponse.status;
    erreur.details = donnees.erreurs || [];
    throw erreur;
  }
  return donnees;
}

export const api = {
  categories: () => requete('/categories'),
  categorie: (id) => requete(`/categories/${encodeURIComponent(id)}`),
  artisansDuMois: () => requete('/artisans/top'),
  artisansParCategorie: (id) => requete(`/artisans?categorie=${encodeURIComponent(id)}`),
  rechercher: (texte) => requete(`/artisans?recherche=${encodeURIComponent(texte)}`),
  artisan: (id) => requete(`/artisans/${encodeURIComponent(id)}`),
  contacter: (id, formulaire) =>
    requete(`/artisans/${encodeURIComponent(id)}/contact`, {
      method: 'POST',
      body: JSON.stringify(formulaire),
    }),
};
