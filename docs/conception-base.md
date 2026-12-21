# Conception de la base de données

## Règles de gestion (brief et fichier `data.xlsx`)

- Un artisan a un nom, une note sur 5, une ville, un texte « À propos », un e-mail, éventuellement un site web, et peut être « artisan du mois ».
- **Un artisan appartient à une seule spécialité** ; une spécialité regroupe plusieurs artisans.
- **Une spécialité est rattachée à une seule catégorie** ; une catégorie regroupe plusieurs spécialités.
- Les catégories (Bâtiment, Services, Fabrication, Alimentation) alimentent le menu du site.

## MCD (modèle conceptuel)

```
 ┌──────────────┐            ┌──────────────┐             ┌──────────────┐
 │  CATEGORIE   │ 0,n    1,1 │  SPECIALITE  │ 0,n     1,1 │   ARTISAN    │
 │──────────────│──regroupe──│──────────────│──exerce─────│──────────────│
 │ id_categorie │            │ id_specialite│             │ id_artisan   │
 │ nom          │            │ nom          │             │ nom          │
 └──────────────┘            └──────────────┘             │ note         │
                                                          │ ville        │
                                                          │ a_propos     │
                                                          │ email        │
                                                          │ site_web     │
                                                          │ image        │
                                                          │ top          │
                                                          └──────────────┘
```

- **regroupe** : une catégorie regroupe 0 à n spécialités ; une spécialité appartient à 1 et 1 seule catégorie.
- **exerce** : une spécialité est exercée par 0 à n artisans ; un artisan exerce 1 et 1 seule spécialité.

## MLD (modèle logique)

Les deux associations ont une cardinalité (1,1) : la clé de l'entité « mère » migre en clé étrangère.

```
categorie  (#id_categorie, nom)
specialite (#id_specialite, nom, =>id_categorie)
artisan    (#id_artisan, nom, note, ville, a_propos, email, site_web, image, top, =>id_specialite)
```

`#` clé primaire, `=>` clé étrangère.

```mermaid
erDiagram
    CATEGORIE ||--o{ SPECIALITE : regroupe
    SPECIALITE ||--o{ ARTISAN : exerce
    CATEGORIE {
        int id_categorie PK
        varchar nom
    }
    SPECIALITE {
        int id_specialite PK
        varchar nom
        int id_categorie FK
    }
    ARTISAN {
        int id_artisan PK
        varchar nom
        decimal note
        varchar ville
        text a_propos
        varchar email
        varchar site_web
        varchar image
        boolean top
        int id_specialite FK
    }
```

## MPD : choix de types et de contraintes

| Colonne | Type | Contrainte | Pourquoi |
|---|---|---|---|
| `note` | `DECIMAL(2,1)` | `CHECK (note BETWEEN 0 AND 5)` | notes à une décimale (4.5), valeur exacte |
| `email` | `VARCHAR(150)` | `UNIQUE`, `CHECK` de format | un e-mail par artisan |
| `site_web` | `VARCHAR(255)` | `NULL` autorisé, doit commencer par `https://` | « le cas échéant » |
| `image` | `VARCHAR(255)` | `NULL` autorisé | aucune image fournie : illustration par catégorie |
| `top` | `BOOLEAN` | `DEFAULT FALSE` | artisans du mois |
| clés étrangères | `INT UNSIGNED` | `ON DELETE RESTRICT` | impossible de supprimer une catégorie ou une spécialité utilisée |

Index sur `artisan.nom` (barre de recherche) et `artisan.top` (page d'accueil).
