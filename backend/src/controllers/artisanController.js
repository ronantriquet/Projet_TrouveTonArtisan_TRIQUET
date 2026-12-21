/**
 * Artisans : liste (par catégorie ou recherche), artisans du mois, fiche, contact.
 * Sequelize génère des requêtes préparées : les valeurs ne sont jamais
 * concaténées au SQL, ce qui protège contre les injections SQL.
 */
import { Op } from 'sequelize';
import { Artisan, Specialite, Categorie } from '../models/index.js';
import { envoyerDemande } from '../services/mailer.js';

// Jointure commune : spécialité + catégorie de chaque artisan
const inclureSpecialite = {
  model: Specialite,
  attributes: ['id_specialite', 'nom'],
  include: [{ model: Categorie, attributes: ['id_categorie', 'nom'] }],
};

// Champs publics d'une carte : l'e-mail de l'artisan n'est JAMAIS envoyé au navigateur
const champsCarte = ['id_artisan', 'nom', 'note', 'ville', 'image', 'top'];

/** Échappe % et _ pour qu'ils soient cherchés comme du texte dans un LIKE */
const echapperLike = (texte) => texte.replace(/[\\%_]/g, (c) => `\\${c}`);

/** GET /api/artisans?categorie=1 | ?recherche=texte */
export async function listerArtisans(req, res, next) {
  try {
    const { categorie, recherche } = req.query;
    const where = {};
    const include = { ...inclureSpecialite };

    if (recherche) where.nom = { [Op.like]: `%${echapperLike(recherche)}%` };
    if (categorie) include.where = { id_categorie: categorie };

    const artisans = await Artisan.findAll({
      attributes: champsCarte,
      where,
      include: [include],
      order: [['note', 'DESC'], ['nom', 'ASC']],
    });
    res.json(artisans);
  } catch (err) {
    next(err);
  }
}

/** GET /api/artisans/top : les trois artisans du mois */
export async function artisansDuMois(req, res, next) {
  try {
    const artisans = await Artisan.findAll({
      attributes: champsCarte,
      where: { top: true },
      include: [inclureSpecialite],
      order: [['note', 'DESC']],
      limit: 3,
    });
    res.json(artisans);
  } catch (err) {
    next(err);
  }
}

/** GET /api/artisans/:id : fiche complète (sans l'e-mail) */
export async function detailArtisan(req, res, next) {
  try {
    const artisan = await Artisan.findByPk(req.params.id, {
      attributes: { exclude: ['email'] },
      include: [inclureSpecialite],
    });
    if (!artisan) return res.status(404).json({ message: 'Artisan introuvable.' });
    return res.json(artisan);
  } catch (err) {
    return next(err);
  }
}

/** POST /api/artisans/:id/contact : envoie la demande par e-mail à l'artisan */
export async function contacterArtisan(req, res, next) {
  try {
    const artisan = await Artisan.findByPk(req.params.id, { attributes: ['nom', 'email'] });
    if (!artisan) return res.status(404).json({ message: 'Artisan introuvable.' });

    const { nom, email, objet, message } = req.body;
    await envoyerDemande(artisan, { nom, email, objet, message });
    return res.status(201).json({ message: 'Votre message a bien été envoyé. Réponse sous 48 h.' });
  } catch (err) {
    return next(err);
  }
}
