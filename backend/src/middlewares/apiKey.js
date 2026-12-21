/**
 * Limite l'accès à l'API à l'application « Trouve ton artisan » (exigence du brief).
 * Chaque requête doit envoyer l'en-tête « x-api-key » avec la clé partagée.
 * La comparaison se fait en temps constant pour ne rien révéler de la clé.
 */
import { timingSafeEqual } from 'node:crypto';

export default function apiKey(req, res, next) {
  const attendue = process.env.API_KEY;
  const recue = req.get('x-api-key') || '';

  if (!attendue) {
    // Erreur de configuration côté serveur : on refuse tout plutôt que d'ouvrir l'API
    return res.status(500).json({ message: 'Configuration du serveur incomplète.' });
  }

  const a = Buffer.from(attendue);
  const b = Buffer.from(recue);
  if (a.length !== b.length || !timingSafeEqual(a, b)) {
    return res.status(401).json({ message: 'Accès non autorisé.' });
  }
  return next();
}
