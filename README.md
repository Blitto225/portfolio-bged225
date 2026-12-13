# Portfolio — Blitto Enock

Étudiant en licence de génie logiciel à l'UTA. Site vitrine React + Vite + Framer Motion.

## Lancer le projet

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # génère le site statique dans docs/
```

## Assistant gratuit

L'assistant utilise **Cloudflare Workers AI** directement, sans Vercel AI Gateway et sans basculement automatique vers un fournisseur payant. Le modèle utilisé est `@cf/meta/llama-3.3-70b-instruct-fp8-fast`.

Cloudflare Workers Free inclut **10 000 Neurons gratuits par jour**. Une fois ce quota atteint, les requêtes échouent jusqu'à sa remise à zéro; il faut passer à un forfait Workers Paid pour utiliser davantage. Pour ne rien payer, reste sur Workers Free et n'active pas le forfait payant. Vercel Hobby est également gratuit dans ses limites. Vérifie toujours les [limites Cloudflare](https://developers.cloudflare.com/workers-ai/platform/pricing/) et [Vercel](https://vercel.com/pricing), qui peuvent évoluer.

### Développement local

1. Crée un compte Cloudflare gratuit et ouvre **Workers AI → Use REST API**. Crée le jeton proposé et copie aussi l'Account ID. Si tu crées le jeton manuellement, la documentation demande les permissions **Workers AI - Read** et **Workers AI - Edit**.
2. Copie `.env.example` vers `.env`, puis renseigne `CLOUDFLARE_ACCOUNT_ID` et `CLOUDFLARE_API_TOKEN`. Ne partage jamais le jeton et ne le mets pas dans React.
3. Dans `.env`, mets `VITE_ENABLE_CHAT=true`. Laisse `CORS_ORIGIN` et `VITE_CHAT_API_URL` vides : le proxy Vite redirige `/api` vers le serveur Node local.
4. Dans un terminal, lance `npm run server:watch`; dans un second, lance `npm run dev`.

Les réponses aux FAQ (projets, compétences, contact, tarifs) fonctionnent sans identifiants Cloudflare. Les questions libres sont limitées en longueur et en nombre de réponses. Les messages ne sont pas enregistrés par le portfolio.

### Déployer le site avec son assistant sur Vercel

GitHub Pages ne peut pas exécuter l'API Node. Le dépôt contient une fonction Vercel dans `api/` et le fichier `vercel.json` configure la compilation du site.

1. Importe le dépôt `Blitto225/portfolio-bged225` dans Vercel.
2. Choisis le forfait **Hobby**.
3. Dans **Project Settings → Environment Variables**, ajoute :
   - `CLOUDFLARE_ACCOUNT_ID`
   - `CLOUDFLARE_API_TOKEN`
   - `VITE_ENABLE_CHAT` avec la valeur `true`
4. Redéploie le projet. L'interface appelle `/api/chat` sur le même domaine; aucune URL d'API ni configuration CORS supplémentaire n'est nécessaire.

Ne lie pas de moyen de paiement et ne passe pas à Workers Paid si tu veux rester à 0 €. La limite quotidienne gratuite de Cloudflare bloque les demandes supplémentaires au lieu de les facturer sur le forfait gratuit. N'ajoute jamais le jeton à une variable commençant par `VITE_`.

Le portfolio GitHub Pages reste sans assistant : `npm run deploy` force `VITE_ENABLE_CHAT=false` pour éviter d'afficher un chat sans API.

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
