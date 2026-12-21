/**
 * Point d'entrée : charge la configuration, vérifie la base, démarre le serveur.
 */
import 'dotenv/config';
import app from './app.js';
import { sequelize } from './models/index.js';

const PORT = Number(process.env.PORT) || 3000;

try {
  await sequelize.authenticate();
  console.log('Connexion à la base de données réussie.');
} catch (err) {
  console.error('Impossible de se connecter à la base de données :', err.message);
  process.exit(1);
}

app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
