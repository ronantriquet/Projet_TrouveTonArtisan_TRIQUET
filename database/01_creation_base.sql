-- =====================================================================
-- Trouve ton artisan — Script 1 : création de la base de données
-- Compatible MySQL 8 / MariaDB 10.6+
--   mysql -u root -p < database/01_creation_base.sql
--
-- Règles de gestion (brief) :
--   * un artisan appartient à une seule spécialité ;
--   * une spécialité est rattachée à une seule catégorie.
--
-- MLD :
--   categorie  (#id_categorie, nom)
--   specialite (#id_specialite, nom, =>id_categorie)
--   artisan    (#id_artisan, nom, note, ville, a_propos, email, site_web,
--               image, top, =>id_specialite)
-- =====================================================================

-- Sur un hébergeur mutualisé (filess.io…), la base existe déjà :
-- commentez ces trois lignes et sélectionnez votre base avant d'exécuter.
DROP DATABASE IF EXISTS trouve_ton_artisan;
CREATE DATABASE trouve_ton_artisan CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE trouve_ton_artisan;

-- Script relançable : suppression dans l'ordre inverse des dépendances
DROP TABLE IF EXISTS artisan;
DROP TABLE IF EXISTS specialite;
DROP TABLE IF EXISTS categorie;

-- ---------------------------------------------------------------------
-- Catégories d'artisanat (Bâtiment, Services, Fabrication, Alimentation)
-- Leur nom alimente le menu du site.
-- ---------------------------------------------------------------------
CREATE TABLE categorie (
    id_categorie INT UNSIGNED NOT NULL AUTO_INCREMENT,
    nom          VARCHAR(50)  NOT NULL,
    CONSTRAINT pk_categorie     PRIMARY KEY (id_categorie),
    CONSTRAINT uq_categorie_nom UNIQUE (nom)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- Spécialités : chacune appartient à UNE catégorie (1,1)
-- ---------------------------------------------------------------------
CREATE TABLE specialite (
    id_specialite INT UNSIGNED NOT NULL AUTO_INCREMENT,
    nom           VARCHAR(50)  NOT NULL,
    id_categorie  INT UNSIGNED NOT NULL,
    CONSTRAINT pk_specialite           PRIMARY KEY (id_specialite),
    CONSTRAINT uq_specialite_nom       UNIQUE (nom),
    CONSTRAINT fk_specialite_categorie FOREIGN KEY (id_categorie)
        REFERENCES categorie (id_categorie)
        ON UPDATE CASCADE
        ON DELETE RESTRICT          -- impossible de supprimer une catégorie utilisée
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- Artisans : chacun appartient à UNE spécialité (1,1)
-- ---------------------------------------------------------------------
CREATE TABLE artisan (
    id_artisan    INT UNSIGNED NOT NULL AUTO_INCREMENT,
    nom           VARCHAR(100) NOT NULL,
    note          DECIMAL(2,1) NOT NULL,
    ville         VARCHAR(100) NOT NULL,
    a_propos      TEXT         NOT NULL,
    email         VARCHAR(150) NOT NULL,
    site_web      VARCHAR(255) NULL,              -- facultatif (« le cas échéant »)
    image         VARCHAR(255) NULL,              -- facultatif : une image par défaut est utilisée
    top           BOOLEAN      NOT NULL DEFAULT FALSE,  -- artisan du mois
    id_specialite INT UNSIGNED NOT NULL,
    CONSTRAINT pk_artisan            PRIMARY KEY (id_artisan),
    CONSTRAINT uq_artisan_email      UNIQUE (email),
    CONSTRAINT ck_artisan_note       CHECK (note BETWEEN 0 AND 5),
    CONSTRAINT ck_artisan_email      CHECK (email LIKE '%_@_%._%'),
    CONSTRAINT ck_artisan_site       CHECK (site_web IS NULL OR site_web LIKE 'https://%'),
    CONSTRAINT fk_artisan_specialite FOREIGN KEY (id_specialite)
        REFERENCES specialite (id_specialite)
        ON UPDATE CASCADE
        ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Index pour accélérer les recherches les plus fréquentes du site
CREATE INDEX idx_artisan_nom ON artisan (nom);   -- barre de recherche
CREATE INDEX idx_artisan_top ON artisan (top);   -- artisans du mois
