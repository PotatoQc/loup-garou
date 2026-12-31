# Grimoire du Meneur — Loups-Garous de Thiercelieux (Le Pacte)

Application de maître du jeu, avec une page pour les joueurs.

- `index.html` : l'application du **meneur** (préparation, nuits guidées, votes, journal).
- `joueur.html` : la page des **joueurs** (carte privée, vote depuis le téléphone).
- `fb.bundle.js` : client Firebase (généré depuis `firebase/fb.src.js`), sans aucune clé : la configuration est fournie par le meneur au moment de jouer.
- `database.rules.json` : règles de sécurité à coller dans la Realtime Database.

## Utilisation

1. Le meneur ouvre `index.html`, prépare la partie, puis, à l'étape de placement, appuie sur **Activer la connexion des joueurs**.
2. Il partage le lien affiché (ou le code à 5 caractères).
3. Chaque joueur ouvre le lien, choisit son nom, puis touche sa carte pour la voir.
4. Pendant le vote, chaque joueur touche le nom de sa cible. Le meneur voit le décompte, ferme le vote et révèle qui a voté pour qui.

## Meneur virtuel

À l'étape « Joueurs », cocher **Meneur virtuel** : l'application annonce les étapes à voix haute, attend les réponses des téléphones et mène la partie jusqu'à la victoire. Il faut un téléphone par joueur. L'écran du meneur ne montre aucun rôle secret ; **Prendre le contrôle** ouvre le mode meneur habituel, d'où l'on peut lui rendre la main.

## Images des cartes

Les images du dossier `cartes/` sont affichées par défaut. Pour utiliser d'autres images, le meneur peut les importer depuis son téléphone (bouton « Importer des images de cartes ») : elles restent enregistrées sur son appareil et remplacent celles du dépôt.

Ces illustrations appartiennent à leurs auteurs et à l'éditeur du jeu. Elles sont ici pour un usage privé entre amis.

## À savoir

- Les téléphones passent par une base Firebase Realtime Database : ça marche sur n'importe quel réseau (Wi-Fi différent, données mobiles).
- Chaque joueur n'a accès qu'à son propre emplacement dans la base (clé aléatoire stockée sur son téléphone) : les rôles des autres restent secrets.
- Le téléphone du meneur gère la partie : il doit rester ouvert. Un joueur qui perd la connexion revient seul en rouvrant la page.

## Configuration Firebase (une seule fois)

1. Console Firebase → **Build → Realtime Database** → créer la base.
2. **Build → Authentication → Sign-in method** → activer **Anonyme**.
3. Realtime Database → onglet **Règles** → coller le contenu de `database.rules.json` → **Publier**.
4. Paramètres du projet → **Vos applications** → application Web → copier la configuration du SDK.
5. Sur la page du meneur, bouton **Connexion Firebase** : coller cette configuration. Elle reste dans le navigateur du meneur et n'est **jamais** dans le dépôt. Le QR code et le lien partagés aux joueurs la transportent dans la partie après le `#` de l'adresse (ce qui suit le `#` n'est jamais envoyé à un serveur).

## Mise en ligne (GitHub Pages)

Dans **Settings → Pages**, choisir la branche `main` et le dossier `/ (root)`.
