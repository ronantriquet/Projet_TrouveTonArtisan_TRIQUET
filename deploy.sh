#!/bin/sh
# =====================================================================
# Trouve ton artisan — installation / mise à jour sur le serveur (Alwaysdata)
# Usage (en SSH, à la racine du projet) :  sh deploy.sh
#
# L'offre gratuite d'Alwaysdata est limitée à 100 Mo : on compile le site
# React, on supprime ses outils de compilation, puis on installe l'API.
# =====================================================================
set -e

# La clé d'API du site est la même que celle de l'API (backend/.env)
VITE_API_KEY=$(grep '^API_KEY=' backend/.env | cut -d '=' -f2-)
export VITE_API_KEY

echo "1/3 Compilation du site React…"
cd frontend
npm ci --no-audit --no-fund
npm run build
rm -rf node_modules
cd ..

echo "2/3 Installation de l'API (dépendances de production uniquement)…"
cd backend
npm ci --omit=dev --no-audit --no-fund
cd ..

echo "3/3 Terminé. Redémarrez le site depuis l'administration Alwaysdata."
