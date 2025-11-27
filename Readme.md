# Présentation de NodeJS

## Présentation du projet

Ce projet NodeJS représente un backend simple pour un blog. L'idée est de pouvoir ajouter des posts et de pouvoir les liker.

## Installation

Il faut d'abord installer les dépendances

```
npm install dotenv express mongoose nodemon
```

Puis faire un compte [MongoDb](https://www.mongodb.com/products/platform/atlas-database) si besoin.

Pour rappel :

- dotenv : chercher des variables d'environnement.
- express : faire un serveur avec nodeJS.
- mongoose : permet d'utiliser mongoDB.
- nodemon : permet de mettre à jour le serveur sans le redémarrer à chaque fois.

## Utilisation

### Les routes

Regardons dans un premier temps comment utiliser les routes. Dans un premier temps, on peut démarrer le serveur avec :

```
npm run server
```

Qui fait la commande suivante :

```
nodemon ./backend/server.js
```

Puis on utilisera [Postman](https://www.postman.com/downloads) pour tester les routes.

### La base de données MongoDB

Il faut dans un premier se créer un compte sur [MongoDb](https://www.mongodb.com/products/platform/atlas-database) et se créer un cluster pour l'application. On peut ensuite suivre l'évolution avec par exemple [MongoDB Compass](https://www.mongodb.com/products/tools/compass).
