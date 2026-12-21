/**
 * Routes de l'API (toutes préfixées par /api et protégées par la clé d'API).
 */
import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { listerCategories, detailCategorie } from '../controllers/categorieController.js';
import {
  listerArtisans, artisansDuMois, detailArtisan, contacterArtisan,
} from '../controllers/artisanController.js';
import { verifier, regleId, reglesListe, reglesContact } from '../middlewares/validation.js';

const router = Router();

// Anti-spam : 5 messages maximum par adresse IP toutes les 15 minutes
const limiteContact = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { message: 'Trop de messages envoyés. Réessayez dans quelques minutes.' },
});

router.get('/categories', listerCategories);
router.get('/categories/:id', regleId, verifier, detailCategorie);

router.get('/artisans', reglesListe, verifier, listerArtisans);
router.get('/artisans/top', artisansDuMois); // déclarée AVANT /artisans/:id
router.get('/artisans/:id', regleId, verifier, detailArtisan);
router.post('/artisans/:id/contact', limiteContact, reglesContact, verifier, contacterArtisan);

export default router;
