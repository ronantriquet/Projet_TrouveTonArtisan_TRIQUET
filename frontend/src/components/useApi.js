import { useEffect, useState } from 'react';

/**
 * Charge des données depuis l'API et gère les états chargement / erreur.
 * @param {Function} appel  fonction qui renvoie une promesse (ex. () => api.artisan(id))
 * @param {Array} dependances  recharge quand ces valeurs changent
 */
export default function useApi(appel, dependances) {
  const [etat, setEtat] = useState({ donnees: null, chargement: true, erreur: null });

  useEffect(() => {
    let actif = true; // évite de mettre à jour un composant déjà quitté
    setEtat({ donnees: null, chargement: true, erreur: null });
    appel()
      .then((donnees) => actif && setEtat({ donnees, chargement: false, erreur: null }))
      .catch((erreur) => actif && setEtat({ donnees: null, chargement: false, erreur }));
    return () => {
      actif = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependances);

  return etat;
}
