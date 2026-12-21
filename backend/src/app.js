/**
 * Application Express : sécurité, API, puis site React (en production).
 */
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import { rateLimit } from 'express-rate-limit';
import apiKey from './middlewares/apiKey.js';
import apiRoutes from './routes/api.js';
import { routeInconnue, gestionErreurs } from './middlewares/errorHandler.js';

const app = express();
const dossierFront = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../frontend/dist');

// Derrière le proxy de l'hébergeur : nécessaire pour connaître la vraie IP (limitation de débit)
app.set('trust proxy', 1);
app.disable('x-powered-by'); // ne pas annoncer « Express » aux attaquants

// En-têtes de sécurité HTTP (CSP, HSTS, anti-clickjacking, nosniff…)
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        imgSrc: ["'self'", 'data:'],
        fontSrc: ["'self'"],
        styleSrc: ["'self'"],
        scriptSrc: ["'self'"],
        connectSrc: ["'self'"],
        objectSrc: ["'none'"],
        frameAncestors: ["'none'"],
      },
    },
  }),
);

// CORS : seule l'origine du site est autorisée à appeler l'API depuis un navigateur
const originesAutorisees = (process.env.CORS_ORIGIN || 'http://localhost:5173').split(',');
app.use(
  '/api',
  cors({
    origin: originesAutorisees,
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type', 'x-api-key'],
  }),
);

// Limitation générale : 300 requêtes par IP toutes les 15 minutes
app.use('/api', rateLimit({ windowMs: 15 * 60 * 1000, limit: 300, standardHeaders: 'draft-8', legacyHeaders: false }));

// Corps JSON limité en taille (protection contre les envois massifs)
app.use(express.json({ limit: '10kb' }));

// API : clé obligatoire, puis routes
app.use('/api', apiKey, apiRoutes);
app.use('/api', routeInconnue);

// Site React compilé (production) : toutes les autres URL sont gérées par React Router,
// qui affiche la page 404 pour une adresse inconnue
app.use(express.static(dossierFront, { maxAge: '7d', index: false }));
app.get(/.*/, (req, res, next) => {
  res.sendFile(path.join(dossierFront, 'index.html'), (err) => {
    if (err) next();
  });
});

app.use(routeInconnue);
app.use(gestionErreurs);

export default app;
