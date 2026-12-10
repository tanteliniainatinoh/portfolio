# Portfolio — RAKOTOVAO Tanteliniaina Martinoh

Site statique (HTML / CSS / JavaScript). Pas de backend, pas d'installation, pas de build.

## Structure

```
portfolio/
├── index.html              ← structure de la page
├── assets/
│   ├── css/style.css       ← tout le design (thèmes, animations, responsive)
│   ├── js/data.js          ← ✏️ VOS DONNÉES : le seul fichier à modifier
│   ├── js/main.js          ← affichage des données + animations
│   └── img/
│       ├── profile.jpg     ← photo de profil
│       └── projects/       ← captures d'écran de vos projets
├── .vercelignore           ← exclut _ancien/ du déploiement
└── _ancien/                ← ancien code (backend, admin, ancienne page), conservé pour référence
```

## Modifier le contenu

Ouvrez `assets/js/data.js`. Tout s'y trouve : profil, compétences, expériences, formation, projets.
Les statistiques, les filtres de projets, la timeline et les durées sont calculés automatiquement.

**Ajouter un projet :** copiez un bloc `{ ... }` dans `projects`, puis modifiez-le.

**Ajouter des images à un projet :** placez les fichiers dans `assets/img/projects/`, puis :

```js
images: ["assets/img/projects/recrutement-1.jpg", "assets/img/projects/recrutement-2.jpg"]
```

La première image devient la couverture de la carte, et toutes les images défilent dans la fenêtre du projet.

**Mettre un projet en avant :** `featured: true` (le premier projet mis en avant s'affiche en grand sur ordinateur).

## Tester en local

Ouvrez simplement `index.html` dans votre navigateur (double-clic), ou utilisez l'extension « Live Server » de VS Code.

## Déployer sur Vercel

1. Dans les paramètres du projet Vercel → **Root Directory** : laissez vide (racine du dépôt).
2. Framework Preset : **Other**. Pas de commande de build.
3. Poussez le code : Vercel redéploie automatiquement.

Le service Railway (ancien backend) n'est plus utilisé : vous pouvez l'arrêter.

## Formulaire de contact

Le formulaire envoie les messages à l’adresse `profile.email` dans `assets/js/data.js` via FormSubmit.co. Lors du premier envoi, validez le lien reçu dans cette boîte, puis envoyez un second message de test pour vérifier la réception.
