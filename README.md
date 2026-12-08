# DigiPulse — site vitrine (HTML / CSS / JS natifs)

Site statique de l'agence digitale DigiPulse (marché principal : Burkina Faso). Aucune dépendance, aucun build : les fichiers sont servis tels quels par Vercel.

## Structure

```
index.html        Page unique (hero, réalisations, services, tarifs, méthode, agence, contact)
styles.css        Styles (palette DigiPulse conservée, responsive)
script.js         Menu mobile, animations, formulaire Formspree, captures du portfolio
vercel.json       En-têtes de sécurité et cache
robots.txt        Autorise l'indexation, référence le sitemap
sitemap.xml       Plan du site (URL provisoire digi-pulse.vercel.app)
assets/           Logos, favicons, fond du hero, og-image.jpg (image de partage 1200x630)
assets/portfolio/ Emplacement des vraies captures des sites clients
```

## À faire avant la mise en ligne définitive

1. **Identifiant Formspree (bloquant pour le formulaire)** — ouvrir `script.js`, en tête de fichier :
   `FORMSPREE_ID: ""` → coller l'identifiant de votre formulaire (la fin de l'URL `https://formspree.io/f/xxxxxxxx`).
   Tant qu'il est vide, le formulaire n'envoie rien et propose WhatsApp. Le message de succès n'apparaît qu'après une réponse positive de Formspree.
2. **Captures réelles des deux sites clients (recommandé)** — déposer `spb-international.webp` et `luxury-auto-parts.webp` dans `assets/portfolio/`. Sans elles, des aperçus illustratifs (marqués « Aperçu illustratif ») sont affichés.
3. **Tester les liens** après déploiement : WhatsApp, Facebook, Instagram, TikTok, les deux sites clients.
4. **Nom de domaine** : quand vous en aurez un, remplacer `https://digi-pulse.vercel.app/` dans `index.html` (canonical, Open Graph, Twitter, données structurées), `robots.txt` et `sitemap.xml`.

## Déploiement sur Vercel

**Option A — glisser-déposer / CLI**
1. Installer la CLI : `npm i -g vercel`
2. Dans le dossier du projet : `vercel` (première fois, répondre aux questions : pas de framework, dossier racine `./`), puis `vercel --prod`.

**Option B — GitHub (recommandé, déploiement automatique)**
1. Créer un dépôt GitHub et y pousser le contenu de ce dossier.
2. Sur vercel.com : *Add New → Project* → importer le dépôt.
3. *Framework Preset* : **Other**. Laisser *Build Command* et *Output Directory* vides. *Deploy*.
4. Chaque `git push` redéploie le site.

Après modification du nom du projet Vercel, vérifier que l'URL réelle correspond bien à `https://digi-pulse.vercel.app/` ; sinon, mettre à jour les URL listées au point 4 ci-dessus.

## Numéro WhatsApp

+226 67 57 60 48 (`https://wa.me/22667576048`). Chaque bouton ouvre la conversation avec un message prérempli adapté (offre, service, contact). Les messages sont directement dans les liens de `index.html`.

## Tarifs

Pack Visibilité (à partir de 35 000 FCFA), Pack Site Vitrine (à partir de 150 000 FCFA), Pack Présence (à partir de 75 000 FCFA / mois). Présentés comme tarifs de départ ; devis préalable ; Meta Ads, domaines, hébergements payants et licences tierces non inclus.
