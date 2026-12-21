# Sécurité : mesures mises en place

Chaque mesure est décrite par sa **mise en œuvre** et son **intérêt**.

## 1. Accès à l'API limité à l'application

- **Mise en œuvre** : middleware `backend/src/middlewares/apiKey.js`. Chaque requête doit envoyer l'en-tête `x-api-key` ; la comparaison est faite en temps constant (`crypto.timingSafeEqual`). En complément, CORS n'autorise que l'origine du site (`CORS_ORIGIN`).
- **Intérêt** : exigence du brief. Un site tiers ne peut pas utiliser l'API depuis un navigateur, et une requête sans clé reçoit `401`.
- **Limite connue** : une clé présente dans le code du navigateur reste lisible par un utilisateur averti. Elle filtre les usages non prévus mais ne remplace pas une authentification ; c'est pourquoi l'API ne propose que de la lecture et un formulaire de contact limité en débit.

## 2. Protection contre les injections SQL

- **Mise en œuvre** : toutes les requêtes passent par Sequelize, qui utilise des requêtes préparées. Les caractères `%` et `_` de la recherche sont échappés.
- **Intérêt** : une saisie comme `' OR 1=1 --` est traitée comme du texte (testé : 0 résultat).

## 3. Validation et nettoyage des entrées

- **Mise en œuvre** : `express-validator` (`middlewares/validation.js`) : identifiants entiers, longueurs maximales, format d'e-mail, suppression des retours à la ligne dans l'objet. Le corps JSON est limité à 10 Ko.
- **Intérêt** : le serveur ne fait jamais confiance au navigateur ; les données invalides sont rejetées avec un `400` explicite.

## 4. En-têtes HTTP de sécurité (Helmet)

- **Mise en œuvre** : `helmet` avec une Content Security Policy stricte (`default-src 'self'`, aucun script en ligne, `frame-ancestors 'none'`), HSTS, `X-Content-Type-Options: nosniff`, suppression de `X-Powered-By`.
- **Intérêt** : limite les attaques XSS (scripts injectés), le clickjacking et la divulgation de la technologie utilisée.

## 5. Protection XSS côté site

- **Mise en œuvre** : React échappe automatiquement tout texte affiché ; aucun `dangerouslySetInnerHTML`. Les e-mails sont envoyés en texte brut.
- **Intérêt** : un message contenant du code HTML ou JavaScript n'est jamais interprété.

## 6. Limitation de débit (anti-abus)

- **Mise en œuvre** : `express-rate-limit` : 300 requêtes / 15 min par IP sur l'API, et **5 messages / 15 min** sur le formulaire de contact.
- **Intérêt** : freine les robots, le spam et les attaques par force brute ou déni de service.

## 7. Piège à robots (honeypot)

- **Mise en œuvre** : un champ `site`, invisible pour les humains et ignoré par les lecteurs d'écran ; s'il est rempli, la demande est refusée.
- **Intérêt** : bloque une grande partie des robots de spam, sans CAPTCHA (meilleur pour l'accessibilité).

## 8. Protection des données personnelles

- **Mise en œuvre** : l'e-mail des artisans n'est **jamais** envoyé au navigateur ; seul le serveur l'utilise pour transmettre la demande. En démonstration, `MAIL_REDIRECT_TO` redirige les e-mails vers une adresse de test.
- **Intérêt** : empêche la collecte des adresses par des robots (spam) et évite d'écrire à de vraies personnes avec des données fictives.

## 9. Injection d'en-têtes d'e-mail

- **Mise en œuvre** : l'objet est nettoyé des retours à la ligne ; Nodemailer encode les en-têtes ; l'adresse du visiteur est placée en `Reply-To`.
- **Intérêt** : empêche d'ajouter des destinataires cachés (`Bcc:`) pour envoyer du spam via le site (testé).

## 10. Gestion des secrets

- **Mise en œuvre** : identifiants de base, clé d'API et SMTP dans `backend/.env`, exclu par `.gitignore` ; seul un modèle `.env.example` est publié.
- **Intérêt** : aucun mot de passe sur GitHub.

## 11. Moindre privilège sur la base

- **Mise en œuvre** : l'API se connecte avec un utilisateur MySQL ne disposant que du droit `SELECT` (`database/00_utilisateur_api.sql`).
- **Intérêt** : même en cas de faille, l'API ne peut ni modifier ni supprimer de données.

## 12. Intégrité des données

- **Mise en œuvre** : `NOT NULL`, `UNIQUE`, `CHECK` (note entre 0 et 5, format d'e-mail, site en `https://`), clés étrangères en `ON DELETE RESTRICT`.
- **Intérêt** : la base refuse elle-même les données incohérentes.

## 13. Erreurs sans fuite d'information

- **Mise en œuvre** : gestionnaire d'erreurs centralisé : message générique pour l'utilisateur, détails uniquement dans les journaux du serveur.
- **Intérêt** : un attaquant n'obtient ni pile d'appels ni requête SQL.

## 14. HTTPS et connexions chiffrées

- **Mise en œuvre** : certificat TLS fourni par l'hébergeur, HSTS activé, SMTP avec STARTTLS obligatoire.
- **Intérêt** : les données du formulaire ne circulent jamais en clair.

## 15. Dépendances à jour

- **Mise en œuvre** : `npm audit` à chaque installation (voir `docs/veille-securite.md`).
- **Intérêt** : corriger les failles connues des bibliothèques utilisées.
