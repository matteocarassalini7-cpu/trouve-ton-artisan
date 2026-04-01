-- =============================================================
-- Trouve ton artisan ! — Script d'alimentation de la base de données
-- =============================================================

USE trouve_ton_artisan;

-- -------------------------------------------------------------
-- Catégories (imposées par le cahier des charges)
-- -------------------------------------------------------------
INSERT INTO categories (nom) VALUES
  ('Bâtiment'),
  ('Services'),
  ('Fabrication'),
  ('Alimentation');

-- -------------------------------------------------------------
-- Spécialités
-- -------------------------------------------------------------
INSERT INTO specialites (nom, categorie_id) VALUES
  -- Bâtiment (id=1)
  ('Maçonnerie', 1),
  ('Plomberie', 1),
  ('Électricité', 1),
  ('Menuiserie', 1),
  ('Peinture & Décoration', 1),
  ('Couverture & Toiture', 1),
  -- Services (id=2)
  ('Coiffure', 2),
  ('Esthétique', 2),
  ('Réparation automobile', 2),
  ('Cordonnerie', 2),
  ('Nettoyage', 2),
  -- Fabrication (id=3)
  ('Bijouterie & Joaillerie', 3),
  ('Lutherie', 3),
  ('Céramique & Poterie', 3),
  ('Ébénisterie', 3),
  ('Imprimerie', 3),
  -- Alimentation (id=4)
  ('Boulangerie & Pâtisserie', 4),
  ('Boucherie & Charcuterie', 4),
  ('Fromagerie', 4),
  ('Traiteur', 4),
  ('Chocolaterie & Confiserie', 4);

-- -------------------------------------------------------------
-- Artisans (jeu d'essai — données fictives)
-- -------------------------------------------------------------
INSERT INTO artisans (nom, entreprise, photo, note, specialite_id, localisation, a_propos, email, site_web, artisan_du_mois) VALUES

-- Bâtiment — Maçonnerie (specialite_id=1)
('Jean Dupont', 'Dupont Maçonnerie', 'https://randomuser.me/api/portraits/men/1.jpg', 4.7, 1, 'Lyon (69)', 'Artisan maçon depuis 20 ans, spécialisé dans la rénovation de bâtiments anciens et la construction neuve. Travail soigné et devis gratuit.', 'jean.dupont@maconnerie.fr', 'https://dupont-maconnerie.fr', TRUE),

-- Bâtiment — Plomberie (specialite_id=2)
('Marie Laurent', 'Laurent Plomberie', 'https://randomuser.me/api/portraits/women/2.jpg', 4.5, 2, 'Grenoble (38)', 'Plombière certifiée RGE. Intervention rapide pour dépannage, installation et entretien de tous systèmes de chauffage et sanitaires.', 'marie.laurent@plomberie.fr', NULL, TRUE),

-- Bâtiment — Menuiserie (specialite_id=4)
('Pierre Martin', 'Menuiserie Martin', 'https://randomuser.me/api/portraits/men/3.jpg', 4.8, 4, 'Clermont-Ferrand (63)', 'Menuisier ébéniste, fabrication sur mesure de meubles, portes, fenêtres et escaliers. Bois massif et matériaux durables.', 'pierre.martin@menuiserie.fr', 'https://menuiserie-martin.fr', TRUE),

-- Bâtiment — Peinture (specialite_id=5)
('Sophie Bernard', 'Peinture SB Déco', 'https://randomuser.me/api/portraits/women/4.jpg', 4.2, 5, 'Annecy (74)', 'Peintre en bâtiment, intérieur et extérieur. Spécialisée en décoration murale et effets décoratifs tendance.', 'sophie.bernard@sbdeco.fr', NULL, FALSE),

-- Bâtiment — Électricité (specialite_id=3)
('Marc Rousseau', 'Électro Rousseau', 'https://randomuser.me/api/portraits/men/5.jpg', 4.6, 3, 'Valence (26)', 'Électricien qualifié, installation tableau électrique, domotique, bornes de recharge véhicule électrique.', 'marc.rousseau@electro.fr', 'https://electro-rousseau.fr', FALSE),

-- Services — Coiffure (specialite_id=7)
('Lucie Moreau', 'Atelier Lucie Coiffure', 'https://randomuser.me/api/portraits/women/6.jpg', 4.9, 7, 'Lyon (69)', 'Coiffeuse indépendante, spécialisée en colorations végétales et coupes tendance. Produits bio et naturels.', 'lucie.moreau@coiffure.fr', NULL, FALSE),

-- Services — Réparation auto (specialite_id=9)
('Thomas Petit', 'Garage Petit', 'https://randomuser.me/api/portraits/men/7.jpg', 4.3, 9, 'Chambéry (73)', 'Mécanicien auto toutes marques, diagnostic électronique, révision, freins, pneumatiques. Tarifs transparents.', 'thomas.petit@garage.fr', 'https://garage-petit.fr', FALSE),

-- Fabrication — Bijouterie (specialite_id=12)
('Isabelle Leroy', 'Bijoux Leroy', 'https://randomuser.me/api/portraits/women/8.jpg', 5.0, 12, 'Lyon (69)', 'Bijoutière joaillière, créations uniques en or, argent et pierres précieuses. Sur commande ou en boutique.', 'isabelle.leroy@bijoux.fr', 'https://bijoux-leroy.fr', FALSE),

-- Fabrication — Céramique (specialite_id=14)
('Antoine Girard', 'Poterie Girard', 'https://randomuser.me/api/portraits/men/9.jpg', 4.4, 14, 'Vichy (03)', 'Potier céramiste, pièces fonctionnelles et décoratives, stages et ateliers ouverts au public.', 'antoine.girard@poterie.fr', 'https://poterie-girard.fr', FALSE),

-- Alimentation — Boulangerie (specialite_id=17)
('Hélène Fontaine', 'Boulangerie Fontaine', 'https://randomuser.me/api/portraits/women/10.jpg', 4.8, 17, 'Bourg-en-Bresse (01)', 'Boulangère-pâtissière artisanale, pain au levain, viennoiseries maison et gâteaux personnalisés pour événements.', 'helene.fontaine@boulangerie.fr', NULL, FALSE),

-- Alimentation — Fromage (specialite_id=19)
('Gilles Chevalier', 'Fromagerie Chevalier', 'https://randomuser.me/api/portraits/men/11.jpg', 4.7, 19, 'Roanne (42)', 'Fromager affineur, spécialités régionales de Auvergne-Rhône-Alpes. Livraison et commandes en ligne.', 'gilles.chevalier@fromage.fr', 'https://fromagerie-chevalier.fr', FALSE),

-- Alimentation — Chocolaterie (specialite_id=21)
('Clara Mercier', 'Chocolats Mercier', 'https://randomuser.me/api/portraits/women/12.jpg', 4.9, 21, 'Lyon (69)', 'Chocolatière artisanale, pralinés, truffes et tablettes grand cru. Ateliers chocolat sur réservation.', 'clara.mercier@chocolats.fr', 'https://chocolats-mercier.fr', FALSE);
