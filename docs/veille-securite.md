# Veille sur les vulnérabilités

## Méthode

| Source | Usage |
|---|---|
| `npm audit` | analyse automatique des dépendances à chaque installation |
| GitHub Advisory Database / Dependabot | alertes sur les bibliothèques du dépôt |
| CERT-FR (cert.ssi.gouv.fr) | avis de sécurité officiels français |
| OWASP Top 10 | liste de référence des risques des applications web |
| Blogs et notes de version d'Express, Sequelize, React | changements et correctifs |

## Vulnérabilités trouvées et corrigées pendant le projet

### 1. `uuid` < 11.1.1 (dépendance de Sequelize) — gravité modérée

- **Détection** : `npm audit` à l'installation de l'API (21/12/2026).
- **Description** : vérification de limites manquante dans les fonctions v3/v5/v6 de `uuid` quand un tampon est fourni (avis GHSA-w5hq-g745-h8pq).
- **Risque pour le projet** : faible (Sequelize utilise `uuid` v1/v4 sans tampon), mais la correction proposée par `npm audit fix --force` aurait installé Sequelize 3, une version très ancienne : inacceptable.
- **Correction** : ajout d'une règle `overrides` dans `backend/package.json` pour imposer `uuid` 11.1.1, puis vérification que Sequelize fonctionne. **Résultat : `npm audit` → 0 vulnérabilité.**

### 2. Avertissement de dépréciation d'`express-rate-limit`

- **Détection** : message au démarrage du serveur.
- **Correction** : passage à l'import nommé `{ rateLimit }`, pour rester compatible avec la prochaine version majeure.

### 3. Authentification MySQL 8 (`caching_sha2_password`)

- **Constat** : la bibliothèque `mysql2` refuse par défaut de récupérer la clé publique du serveur sur une connexion non chiffrée, car un attaquant placé sur le réseau pourrait la remplacer et intercepter le mot de passe.
- **Choix** : cette récupération n'est autorisée que par l'option explicite `DB_LOCAL_AUTH=true`, réservée à une base installée sur le même ordinateur ; en ligne, la connexion utilise TLS (`DB_SSL=true`) quand l'hébergeur le permet.

### 4. Paquet `dottie` déprécié (dépendance de Sequelize)

- **Détection** : avertissement `npm warn deprecated dottie@2.0.7` lors de l'installation sur le serveur.
- **Analyse** : ce n'est pas une faille connue (`npm audit` : 0 vulnérabilité) ; le paquet n'est simplement plus maintenu, ce qui l'empêchera de recevoir des correctifs à l'avenir.
- **Action** : surveillance. Il sera remplacé lors du passage à une future version de Sequelize qui ne l'utilise plus.

### 5. Exposition d'un secret pendant la mise en ligne

- **Constat** : le mot de passe de l'utilisateur MySQL de l'API est apparu sur une capture d'écran partagée pendant la configuration.
- **Correction** : mot de passe changé immédiatement dans l'administration et dans `backend/.env`, puis site redémarré. Les secrets sont désormais saisis de façon masquée dans le terminal (`read -s`).

### 6. Injections et XSS testées manuellement

- Recherche `' OR 1=1 --` → aucun résultat, pas d'erreur SQL.
- Objet contenant `\r\nBcc: pirate@x.com` → retours à la ligne supprimés, aucun destinataire ajouté.
- Script injecté dans la page → bloqué par la Content Security Policy.

## Points de vigilance (OWASP Top 10) et réponse du projet

| Risque OWASP | Réponse |
|---|---|
| A01 Contrôle d'accès défaillant | clé d'API, CORS restreint, API en lecture seule |
| A02 Défaillances cryptographiques | HTTPS, HSTS, SMTP chiffré, secrets hors du code |
| A03 Injection | requêtes préparées, validation des entrées |
| A05 Mauvaise configuration | Helmet, `X-Powered-By` masqué, erreurs génériques |
| A06 Composants vulnérables | `npm audit`, correction de `uuid` |
| A07 Authentification | limitation de débit, comparaison de clé en temps constant |
