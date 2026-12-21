/**
 * Connexion à la base MySQL avec Sequelize.
 * Les identifiants viennent des variables d'environnement (.env),
 * jamais du code : ils ne se retrouvent donc pas sur GitHub.
 */
import { Sequelize } from 'sequelize';

const {
  DB_HOST = 'localhost',
  DB_PORT = '3306',
  DB_NAME = 'trouve_ton_artisan',
  DB_USER = 'root',
  DB_PASSWORD = '',
  DB_SSL = 'false',
  DB_LOCAL_AUTH = 'false',
} = process.env;

const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASSWORD, {
  host: DB_HOST,
  port: Number(DB_PORT),
  dialect: 'mysql',
  logging: false, // pas de requêtes SQL dans les journaux de production
  dialectOptions: {
    charset: 'utf8mb4',
    // Connexion chiffrée vers une base distante quand l'hébergeur le permet
    ...(DB_SSL === 'true' ? { ssl: { rejectUnauthorized: true } } : {}),
    // MySQL 8 en local (WAMP, MySQL Installer…) sans TLS : autorise l'échange de clé
    // d'authentification. À n'utiliser QUE pour une base sur la même machine.
    ...(DB_LOCAL_AUTH === 'true' ? { allowPublicKeyRetrieval: true } : {}),
  },
  // L'offre gratuite de filess.io limite à 5 connexions simultanées
  pool: { max: 3, min: 0, idle: 10000, acquire: 30000 },
  define: {
    freezeTableName: true, // les tables gardent le nom exact du script SQL
    timestamps: false,     // pas de colonnes createdAt / updatedAt
  },
});

export default sequelize;
