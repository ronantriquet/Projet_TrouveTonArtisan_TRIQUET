/**
 * Catégories : alimentent le menu du header (exigence du brief).
 */
import { Categorie } from '../models/index.js';

/** GET /api/categories */
export async function listerCategories(req, res, next) {
  try {
    const categories = await Categorie.findAll({ order: [['id_categorie', 'ASC']] });
    res.json(categories);
  } catch (err) {
    next(err);
  }
}

/** GET /api/categories/:id */
export async function detailCategorie(req, res, next) {
  try {
    const categorie = await Categorie.findByPk(req.params.id);
    if (!categorie) return res.status(404).json({ message: 'Catégorie introuvable.' });
    return res.json(categorie);
  } catch (err) {
    return next(err);
  }
}
