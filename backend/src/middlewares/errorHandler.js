/**
 * Gestion centralisée des erreurs.
 * L'utilisateur ne voit jamais le détail technique (pile d'appels, SQL…),
 * qui ne reste que dans les journaux du serveur.
 */
export function routeInconnue(req, res) {
  res.status(404).json({ message: 'Ressource introuvable.' });
}

// eslint-disable-next-line no-unused-vars
export function gestionErreurs(err, req, res, next) {
  console.error(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl} :`, err.message);
  const statut = err.status && err.status < 500 ? err.status : 500;
  res.status(statut).json({
    message: statut === 500 ? 'Une erreur est survenue, veuillez réessayer plus tard.' : err.message,
  });
}
