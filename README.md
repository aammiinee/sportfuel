# SportFuel

Boutique React de compléments sportifs, avec catalogue, recherche, filtres, panier enregistré dans le navigateur et préparation de commande.

## Démarrage

Installer Node.js 20 ou plus récent, puis ouvrir un terminal dans ce dossier :

```sh
npm install
npm run dev
```

Ouvrir l’adresse affichée dans le terminal. Pour créer une version de production :

```sh
npm run build
npm run preview
```

## Personnalisation

Les produits et les prix sont dans `src/main.jsx`. Les styles se trouvent dans `src/style.css` et les illustrations dans `src/ProductArt.jsx`.

La commande prépare un message dans l’application de messagerie du visiteur. Ajouter l’adresse du commerçant au lien `mailto:` dans `src/main.jsx` avant utilisation. Aucun paiement ni serveur de commandes n’est connecté.
