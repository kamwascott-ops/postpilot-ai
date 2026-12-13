# PostPilot AI

Version de démarrage avec interface web et serveur Node.js.

## Fichiers
- `server.js` : serveur et route `/api/generate`
- `public/index.html` : interface web
- `package.json` : dépendances et commande de démarrage
- `.env.example` : noms des variables nécessaires

## Déploiement sur Render
Créer un service **Web Service** relié au dépôt GitHub qui contient ces fichiers.
- Runtime : Node
- Build Command : `npm install`
- Start Command : `npm start`

Dans les variables d'environnement Render, ajouter `OPENAI_API_KEY` avec une clé API créée et gérée par un adulte responsable. Ne jamais mettre la clé dans GitHub, dans `index.html`, ni dans une conversation.

L'utilisation de l'API OpenAI est facturée séparément de l'abonnement ChatGPT et peut entraîner des frais. Vérifier les coûts et les limites avant activation.

## Important
Cette version ne comprend pas encore de vrais comptes utilisateurs, de base de données cloud, de paiements, ni de facturation récurrente. Les brouillons sont stockés localement dans le navigateur. GitHub Pages seul ne peut pas exécuter `server.js` : le serveur doit être déployé sur un hébergeur Node.js.
