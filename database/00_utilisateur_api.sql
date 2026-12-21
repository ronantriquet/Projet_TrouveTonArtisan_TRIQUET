-- =====================================================================
-- Trouve ton artisan — Script facultatif : utilisateur MySQL dédié à l'API
-- (installation locale ; sur un hébergeur, l'utilisateur est fourni)
-- Principe du moindre privilège : l'API ne fait que LIRE la base.
-- =====================================================================
DROP USER IF EXISTS 'tta_api'@'localhost';
CREATE USER 'tta_api'@'localhost' IDENTIFIED BY 'ChangezCeMotDePasse!2026';
GRANT SELECT ON trouve_ton_artisan.* TO 'tta_api'@'localhost';
FLUSH PRIVILEGES;
