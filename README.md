# Portfolio — Blitto Enock

Étudiant en licence de génie logiciel à l'UTA. Site vitrine React + Vite + Framer Motion.

## Lancer le projet

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # génère le site statique dans docs/
```

## Déployer sur GitHub Pages

Le site de ce dépôt est publié à l'adresse :

**https://blitto225.github.io/portfolio-bged225/**

GitHub Pages doit publier le dossier `/docs` de la branche `main`. La compilation est conservée dans `/docs`. Pour reconstruire et publier depuis Windows :

```powershell
npm run deploy
```

Cette commande construit le site dans `docs/`, conserve un fichier `404.html` dédié aux routes inconnues, puis pousse les changements sur `main`. GitHub Pages doit être configuré pour publier le dossier `/docs`. Le nom du dépôt doit rester `portfolio-bged225` pour conserver cette adresse.

## Où modifier le contenu

Tout se trouve dans `src/data/portfolio.js` :

- `contact` : e-mail et WhatsApp (laissés vides : un champ vide n'est pas affiché sur le site)
- `projects` : nom, description, capture, lien Vercel (`demo`) et dépôt GitHub (`repo`)
- `designs` : affiches de `src/assets/images/design_graphic/`

## Structure

- `src/components/Projects.jsx` : projets avec aperçu du site, lien Vercel et GitHub
- `src/components/DesignGallery.jsx` : designs graphiques (formats d'origine, visionneuse plein écran)
- `src/index.css` : tout le style
