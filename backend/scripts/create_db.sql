-- =============================================================
-- Trouve ton artisan ! — Script de création de la base de données
-- =============================================================

CREATE DATABASE IF NOT EXISTS trouve_ton_artisan
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE trouve_ton_artisan;

-- -------------------------------------------------------------
-- Table : categories
-- -------------------------------------------------------------
CREATE TABLE IF NOT EXISTS categories (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(100) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- -------------------------------------------------------------
-- Table : specialites
-- Une spécialité est rattachée à une seule catégorie
-- -------------------------------------------------------------
CREATE TABLE IF NOT EXISTS specialites (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(150) NOT NULL,
  categorie_id INT UNSIGNED NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_specialite_categorie
    FOREIGN KEY (categorie_id) REFERENCES categories(id)
    ON DELETE RESTRICT ON UPDATE CASCADE
);

-- -------------------------------------------------------------
-- Table : artisans
-- Un artisan appartient à une seule spécialité
-- -------------------------------------------------------------
CREATE TABLE IF NOT EXISTS artisans (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(200) NOT NULL,
  entreprise VARCHAR(200) DEFAULT NULL,
  photo VARCHAR(500) DEFAULT NULL,
  note DECIMAL(2,1) UNSIGNED DEFAULT 0.0 CHECK (note >= 0 AND note <= 5),
  specialite_id INT UNSIGNED NOT NULL,
  localisation VARCHAR(200) NOT NULL,
  a_propos TEXT DEFAULT NULL,
  email VARCHAR(255) NOT NULL,
  site_web VARCHAR(500) DEFAULT NULL,
  artisan_du_mois BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_artisan_specialite
    FOREIGN KEY (specialite_id) REFERENCES specialites(id)
    ON DELETE RESTRICT ON UPDATE CASCADE
);

-- -------------------------------------------------------------
-- Index pour les performances
-- -------------------------------------------------------------
CREATE INDEX idx_artisans_specialite ON artisans(specialite_id);
CREATE INDEX idx_artisans_note ON artisans(note DESC);
CREATE INDEX idx_artisans_nom ON artisans(nom);
CREATE INDEX idx_specialites_categorie ON specialites(categorie_id);
