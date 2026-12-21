/**
 * Règles de validation des données reçues (express-validator).
 * Toute donnée venant du navigateur est considérée comme non fiable.
 */
import { param, query, body, validationResult } from 'express-validator';

/** Renvoie une erreur 400 lisible si une règle n'est pas respectée. */
export function verifier(req, res, next) {
  const erreurs = validationResult(req);
  if (!erreurs.isEmpty()) {
    return res.status(400).json({
      message: 'Données invalides.',
      erreurs: erreurs.array().map((e) => ({ champ: e.path, message: e.msg })),
    });
  }
  return next();
}

/** Identifiant numérique dans l'URL (/artisans/:id, /categories/:id). */
export const regleId = [param('id').isInt({ min: 1 }).withMessage('Identifiant invalide.').toInt()];

/** Filtres de la liste des artisans : ?categorie=2 ou ?recherche=texte */
export const reglesListe = [
  query('categorie').optional().isInt({ min: 1 }).withMessage('Catégorie invalide.').toInt(),
  query('recherche')
    .optional()
    .isString()
    .trim()
    .isLength({ min: 1, max: 50 })
    .withMessage('La recherche doit contenir entre 1 et 50 caractères.'),
];

/** Formulaire de contact : nom, email, objet, message (+ piège anti-robot). */
export const reglesContact = [
  ...regleId,
  body('nom').isString().trim().isLength({ min: 2, max: 100 })
    .withMessage('Le nom doit contenir entre 2 et 100 caractères.'),
  body('email').isString().trim().isEmail().withMessage('Adresse e-mail invalide.')
    .isLength({ max: 150 }).normalizeEmail({ gmail_remove_dots: false }),
  body('objet').isString().trim().isLength({ min: 2, max: 150 })
    .withMessage("L'objet doit contenir entre 2 et 150 caractères.")
    // Pas de retour à la ligne dans un objet d'e-mail (injection d'en-têtes)
    .customSanitizer((v) => v.replace(/[\r\n]+/g, ' ')),
  body('message').isString().trim().isLength({ min: 10, max: 2000 })
    .withMessage('Le message doit contenir entre 10 et 2000 caractères.'),
  // Champ invisible pour les humains : s'il est rempli, c'est un robot
  body('site').optional().custom((v) => v === '').withMessage('Requête refusée.'),
];
