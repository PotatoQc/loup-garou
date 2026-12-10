# Grimoire du Meneur — Loups-Garous de Thiercelieux (Le Pacte)

Application de maître du jeu, avec une page pour les joueurs.

- `index.html` : l'application du **meneur** (préparation, nuits guidées, votes, journal).
- `joueur.html` : la page des **joueurs** (carte privée, vote depuis le téléphone).
- `peerjs.min.js` : bibliothèque de connexion directe entre téléphones (WebRTC).

## Utilisation

1. Le meneur ouvre `index.html`, prépare la partie, puis, à l'étape de placement, appuie sur **Activer la connexion des joueurs**.
2. Il partage le lien affiché (ou le code à 5 caractères).
3. Chaque joueur ouvre le lien, choisit son nom, puis touche sa carte pour la voir.
4. Pendant le vote, chaque joueur touche le nom de sa cible. Le meneur voit le décompte, ferme le vote et révèle qui a voté pour qui.

## Images des cartes

Les images du dossier `cartes/` sont affichées par défaut. Pour utiliser d'autres images, le meneur peut les importer depuis son téléphone (bouton « Importer des images de cartes ») : elles restent enregistrées sur son appareil et remplacent celles du dépôt.

Ces illustrations appartiennent à leurs auteurs et à l'éditeur du jeu. Elles sont ici pour un usage privé entre amis.

## À savoir

- La connexion passe directement de téléphone à téléphone. Le service public gratuit de PeerJS ne sert qu'à mettre les appareils en relation.
- Le téléphone du meneur doit rester ouvert pendant la partie. Les joueurs qui perdent la connexion reviennent seuls en rouvrant la page.
- Sur certains réseaux (Wi-Fi d'entreprise, partage de connexion), la connexion directe peut échouer.

## Mise en ligne (GitHub Pages)

Dans **Settings → Pages**, choisir la branche `main` et le dossier `/ (root)`.
