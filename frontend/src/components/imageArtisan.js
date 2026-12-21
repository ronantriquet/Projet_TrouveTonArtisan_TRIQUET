/**
 * Image d'un artisan : la sienne si elle existe en base,
 * sinon une illustration selon sa catégorie.
 */
const PAR_CATEGORIE = {
  Bâtiment: 'batiment',
  Services: 'services',
  Fabrication: 'fabrication',
  Alimentation: 'alimentation',
};

export function imageArtisan(artisan) {
  if (artisan.image) return artisan.image;
  const categorie = artisan.specialite?.categorie?.nom;
  return `/images/categories/${PAR_CATEGORIE[categorie] || 'services'}.svg`;
}
