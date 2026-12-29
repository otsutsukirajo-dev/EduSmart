# Documentation technique — EduSmart

## Architecture représentée

Les diagrammes décrivent une architecture en couches : clients Web et mobile, API REST, contrôleurs, services métier, repositories et base PostgreSQL. Les données persistantes et les fichiers sont destinés à rester dans un réseau privé. Les clients accèdent au système par l'API, et non directement à la base de données.

## Technologies et interfaces

- **Web :** Vue.js (choix proposé dans les spécifications complémentaires).
- **Mobile :** React Native (choix proposé).
- **API :** NestJS, préfixe `/api/v1`.
- **Données :** PostgreSQL.
- **Contrat HTTP :** OpenAPI, avec un fichier de contrat à publier.
- **Format d'échange :** JSON sur HTTPS pour les clients externes; HTTP interne entre le proxy et l'API dans les variantes représentées.

Les versions des technologies et des runtimes ne sont pas confirmées dans les documents consultés. La route `POST /api/v1/inscriptions` est spécifiée pour la création. Les routes de recherche, validation et publication indiquées dans les séquences sont à définir ou à confirmer dans le contrat API.

## Séparation des responsabilités

1. Les interfaces Web/mobile collectent les données et affichent les réponses.
2. Les contrôleurs valident le format de requête et appliquent les contrôles d'accès.
3. Les services exécutent les règles métier.
4. Les repositories isolent les opérations de persistance.
5. PostgreSQL stocke les entités relationnelles avec clés et contraintes à préciser dans la conception physique.
6. Le stockage de fichiers reste privé et sert aux supports, remises et documents générés selon les droits.

## Déploiement

- **Variante locale :** Docker Compose, proxy Nginx, conteneurs Web et API, PostgreSQL privé, volume persistant pour les fichiers et stockage de sauvegarde local.
- **Variante VPS/cloud :** clients → DNS/HTTPS → pare-feu VPS → Nginx/TLS → Web/API; PostgreSQL et stockage de fichiers dans le réseau privé; sauvegarde distante représentée séparément.
- Les ports illustrés (80/443, API interne 3000, PostgreSQL privé 5432) sont les valeurs présentes dans les diagrammes et doivent être confirmées lors de la configuration réelle.

## Sécurité et exploitation à finaliser

Les diagrammes indiquent l'authentification, le contrôle d'accès par rôle, HTTPS/TLS, le caractère privé de PostgreSQL et du stockage, et l'audit des changements après validation. Les mécanismes de session/token, la rotation des secrets, les règles réseau détaillées, les healthchecks, le chiffrement des sauvegardes, la rétention et les essais de restauration restent à spécifier.

## Limites de cette documentation

Ce document décrit la conception représentée dans le dossier UML. Il ne constitue ni un inventaire de services déployés, ni un plan d'exploitation approuvé, ni un choix final de versions ou de fournisseur. Les décisions métier et techniques ouvertes sont listées dans `00_Documentation/DECISIONS_A_CONFIRMER.md`.
