/**
 * Point d'entrée : charge la configuration, vérifie la base, démarre le serveur.
 */
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

// Le fichier .env est toujours lu dans backend/, quel que soit le dossier de lancement
dotenv.config({ path: path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../.env'), quiet: true });

const { default: app } = await import('./app.js');
const { sequelize } = await import('./models/index.js');

// Alwaysdata fournit l'adresse et le port d'écoute dans IP et PORT
const PORT = Number(process.env.PORT) || 3000;
const IP = process.env.IP || '0.0.0.0';

try {
  await sequelize.authenticate();
  console.log('Connexion à la base de données réussie.');
} catch (err) {
  console.error('Impossible de se connecter à la base de données :', err.message);
  process.exit(1);
}

app.listen(PORT, IP, () => {
  console.log(`Serveur démarré sur http://${IP === '0.0.0.0' ? 'localhost' : IP}:${PORT}`);
});
