# Manzili

Application web de services à domicile à Laayoune (plomberie, électricité, ménage, bricolage).
Projet front-end React réalisé à partir des maquettes Figma (module Conception UI/UX, S3 CDL).

**Démo :** https://manzili-omega.vercel.app/auth | **Compte démo :** `demo@manzili.ma` / `12345678`

## Fonctionnalités

- Connexion et inscription
- Accueil : recherche, catégories et filtres (catégorie, prix, date, note)
- Profil d'un prestataire : services, avis, favoris
- Demande de réservation avec validation du formulaire
- Suivi et annulation des réservations

## Technologies

React, Vite, React Router et CSS. Pas de back-end : les données sont simulées et sauvegardées dans le localStorage du navigateur.

## Lancer le projet

```bash
git clone https://github.com/abdeljalilagni20570/Manzili.git
cd Manzili
npm install
npm run dev
```

Puis ouvrir http://localhost:5173

## Structure

- `src/pages` : les écrans de l'application
- `src/components` : composants réutilisables
- `src/context` : connexion et réservations
- `src/data` : prestataires simulés

## Auteur

Abdeljalil agni
