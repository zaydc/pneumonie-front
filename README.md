# pneumonie-front

Petite interface React pour mon API de détection de pneumonie ([ml-pneumonie](https://github.com/zaydc/ml-pneumonie)).
On choisit une radio, on clique sur « Analyser », et la page affiche la décision et la probabilité.

C'est mon premier vrai projet React, je l'ai fait pour apprendre à faire communiquer un front avec une API.

> Projet d'apprentissage, pas un outil médical.

## Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS
- L'API à côté : FastAPI + PyTorch, dans Docker

## Lancer le projet

D'abord l'API (dans le dossier `ml-pneumonie`) :

```bash
docker build -t pneumonie .
docker run --rm -p 8000:8000 pneumonie
```

Puis le front :

```bash
npm install
npm run dev
```

La page tourne sur http://localhost:5173. Si le port est déjà pris, Vite passe sur 5174, les deux sont autorisés dans le CORS de l'API.

Pour tester, il y a des images dans `ml-pneumonie/images_test` (`label0` = normale, `label1` = pneumonie).

## Ce que fait l'appli

- Vérifie au chargement si l'API répond (`GET /sante`) et affiche « en ligne » ou « hors ligne »
- Envoie l'image choisie à `POST /predire` avec un `FormData`
- Affiche « Analyse en cours... » pendant la requête
- Affiche le résultat dans un composant `Resultat`
- Gère les erreurs : pas de fichier choisi, erreur de l'API (avec le code HTTP), ou serveur injoignable

## Ce que j'ai appris

- `useState` et `useEffect`, et pourquoi on ne met pas un `fetch` directement dans le corps du composant (boucle infinie : fetch, setState, nouveau rendu, fetch...)
- Le CORS : c'est le navigateur qui bloque, pas le serveur, et la correction se fait côté API. J'ai aussi perdu du temps parce que je redéclarais `app = FastAPI()` plus bas dans le fichier, du coup le middleware était ignoré. Je l'ai trouvé en regardant les en-têtes de réponse avec curl.
- Le type `Prediction` en TypeScript reprend le modèle Pydantic de l'API. Si les noms ne correspondent pas, ça casse : j'ai eu un 500 à cause d'un `probabilitePneumonie` au lieu de `probabilite_pneumonie`.
- `fetch` ne rejette pas sur un 404 ou un 500, il faut vérifier `response.ok`. Une erreur réseau, elle, arrive en `TypeError`, ce qui permet d'afficher un message différent.

## Pistes pour la suite

- Revérifier l'état de l'API régulièrement, pas seulement au chargement
- Bouton « Réessayer » quand le serveur est injoignable
- En faire une appli mobile avec Capacitor (il faudra ajouter ses origines dans le CORS de l'API)
