# DigiPulse — Site officiel de l'agence digitale (Burkina Faso)

Site vitrine statique en HTML5 / CSS3 / JavaScript natifs, sans dépendance ni étape de build, prêt pour un déploiement direct sur Vercel.

## Structure du projet

```text
index.html        Page principale (Accueil, 3 Services, Réalisations A/B/C, Tarifs FCFA, Méthode, À propos, FAQ, Contact)
styles.css        Charte visuelle DigiPulse (#2563eb, #5a8cff, fond sombre, Montserrat) et responsive
script.js         Menu mobile, navigation active, chargement portfolio, pré-remplissage et formulaire Formspree
vercel.json       Clean URLs, en-têtes de sécurité et cache des assets
robots.txt        Directives d'indexation et lien sitemap
sitemap.xml       Plan du site
assets/           Logos (bleu et blanc), favicons, og-image.jpg, pulse-field.webp/.png
assets/portfolio/ Capture Luxury Auto Parts + emplacements documentés pour SPB, 3 visuels et 1 vidéo
```

## Configuration Formspree

Dans `script.js`, l'identifiant récupéré depuis le projet existant est déjà configuré :
- `FORMSPREE_ID: "xgayvrey"` (issu du dernier `script.js` du projet ; note : un ancien sous-dossier archivé mentionnait `mqerklzr`).
Pensez à vérifier sur votre compte Formspree quel formulaire est actif et à effectuer un envoi de test après mise en ligne.

## Médias du portfolio à compléter si nécessaire

- `assets/portfolio/luxury-auto-parts.webp` : déjà généré à partir du site réel.
- `assets/portfolio/spb-international.webp` : déposez la capture du site SPB International puis activez `spbWebScreenshot` dans `script.js`.
- `assets/portfolio/visuel-1.webp`, `visuel-2.webp`, `visuel-3.webp` et `video-pub.mp4` : déposez vos fichiers dans `assets/portfolio/` puis activez-les dans `CONFIG.PORTFOLIO_MEDIA` dans `script.js`.

## Déploiement sur Vercel

- Preset : **Other** (aucun framework).
- Build Command : vide.
- Output Directory : `.` (racine du projet).
- Si l'URL finale diffère de `https://digi-pulse.vercel.app/`, mettez à jour la balise `canonical`, Open Graph, JSON-LD (`index.html`), `robots.txt` et `sitemap.xml`.
