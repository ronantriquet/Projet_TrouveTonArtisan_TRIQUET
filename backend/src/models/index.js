/**
 * Modèles Sequelize : ils reflètent exactement les tables créées par
 * database/01_creation_base.sql (categorie, specialite, artisan).
 */
import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

export const Categorie = sequelize.define('categorie', {
  id_categorie: { type: DataTypes.INTEGER.UNSIGNED, primaryKey: true, autoIncrement: true },
  nom: { type: DataTypes.STRING(50), allowNull: false, unique: true },
});

export const Specialite = sequelize.define('specialite', {
  id_specialite: { type: DataTypes.INTEGER.UNSIGNED, primaryKey: true, autoIncrement: true },
  nom: { type: DataTypes.STRING(50), allowNull: false, unique: true },
  id_categorie: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
});

export const Artisan = sequelize.define('artisan', {
  id_artisan: { type: DataTypes.INTEGER.UNSIGNED, primaryKey: true, autoIncrement: true },
  nom: { type: DataTypes.STRING(100), allowNull: false },
  // DECIMAL est renvoyé en texte par mysql2 : on le convertit en nombre
  note: {
    type: DataTypes.DECIMAL(2, 1),
    allowNull: false,
    get() {
      return Number(this.getDataValue('note'));
    },
  },
  ville: { type: DataTypes.STRING(100), allowNull: false },
  a_propos: { type: DataTypes.TEXT, allowNull: false },
  email: { type: DataTypes.STRING(150), allowNull: false, unique: true },
  site_web: { type: DataTypes.STRING(255), allowNull: true },
  image: { type: DataTypes.STRING(255), allowNull: true },
  top: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
  id_specialite: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
});

// Une catégorie regroupe plusieurs spécialités ; une spécialité a UNE catégorie
Categorie.hasMany(Specialite, { foreignKey: 'id_categorie' });
Specialite.belongsTo(Categorie, { foreignKey: 'id_categorie' });

// Une spécialité regroupe plusieurs artisans ; un artisan a UNE spécialité
Specialite.hasMany(Artisan, { foreignKey: 'id_specialite' });
Artisan.belongsTo(Specialite, { foreignKey: 'id_specialite' });

export { sequelize };
