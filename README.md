# Portfolio de Tanteliniaina Martinoh Rakotovao

Portfolio de développeur fullstack basé à Fianarantsoa, Madagascar. Le site présente mes projets web, mon parcours et mes compétences en développement, en sécurité des applications et en intelligence artificielle.

Le site est réalisé en HTML, CSS et JavaScript. Il propose un thème sombre par défaut, des filtres par technologie et des fiches détaillées pour les projets.

## Organisation du code

| Fichier ou dossier | Contenu |
| --- | --- |
| `index.html` | Structure et sections du site |
| `assets/css/style.css` | Styles, thèmes et mise en page responsive |
| `assets/js/data.js` | Profil, compétences, expériences, formations et projets |
| `assets/js/main.js` | Affichage des données, interactions et formulaire |
| `assets/img/` | Portrait et images des projets |

## Tester en local

Servez le dossier du dépôt avec Live Server dans VS Code ou, si Python est installé, lancez cette commande depuis la racine du dépôt.

```sh
python -m http.server 5500
```

Ouvrez ensuite `http://localhost:5500/` dans le navigateur.

## Modifier le contenu

Pour ajouter un projet, ajoutez une entrée dans le tableau `projects` de `assets/js/data.js`. Placez les captures dans `assets/img/projects/` et renseignez leurs chemins dans `images`. La première image sert de couverture. Ajoutez `featured: true` pour mettre un projet en avant.

## Déployer

Importez le dépôt sur un hébergeur de sites statiques, sélectionnez la branche `main` et publiez la racine du dépôt, où se trouve `index.html`. Aucune installation de dépendances ni commande de compilation n’est nécessaire.

## Formulaire de contact

FormSubmit.co transmet les messages à l’adresse `profile.email` définie dans `assets/js/data.js`. Le formulaire confirme l’envoi une fois la réponse du service reçue. L’onglet doit rester ouvert jusqu’à cette confirmation.

Après un changement d’adresse ou de domaine, testez le formulaire depuis le site publié. Si FormSubmit envoie un e-mail d’activation, suivez son lien, puis vérifiez la réception d’un nouveau message.
