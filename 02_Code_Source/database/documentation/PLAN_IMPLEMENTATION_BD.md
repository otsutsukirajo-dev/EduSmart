# EduSmart — Plan d'implémentation de la base de données

**Technologie :** PostgreSQL avec Supabase
**Backend :** NestJS
**Objectif :** construire une base de données fiable, sécurisée et conforme au cahier des charges.

## 1. Analyse des besoins
- Vérifier les entités du diagramme UML.
- Vérifier les relations et leurs multiplicités.
- Identifier les règles métier obligatoires.
- Distinguer les exigences officielles des choix techniques.

## 2. Gestion des utilisateurs et des rôles
- Table `utilisateurs`.
- Table `roles`.
- Table `utilisateur_roles`.
- Tables spécialisées `etudiants` et `enseignants`.
- Autoriser plusieurs rôles pour un même utilisateur.
- Contrôler et tracer l'attribution des rôles.
- Utiliser Supabase Auth pour l'authentification.

## 3. Organisation universitaire
- `annees_universitaires`
- `parcours`
- `semestres`
- `ues`
- `modules`

Définir les relations entre parcours, semestres, UE et modules.

## 4. Inscriptions
- Table `inscriptions`.
- Relier chaque inscription à un étudiant.
- Relier l'inscription à l'année universitaire et au parcours.
- Gérer les états : provisoire, validée et annulée.

## 5. Enseignements et évaluations
- `enseignant_modules`
- `evaluations`
- `notes`
- `seances`
- `absences`

Prévoir les coefficients configurables, les notes entre 0 et 20, les statuts d'absence et la validation des notes.

## 6. Paiements et délibérations
- `paiements` : plusieurs paiements possibles pour une inscription.
- `deliberations` : une délibération par inscription et semestre.
- Prévoir les statuts et les contrôles nécessaires.

## 7. Supports de cours et devoirs
- `supports_cours`
- `devoirs`
- `remises_devoirs`

Relier les ressources aux modules, les devoirs aux enseignants et les remises aux étudiants.

## 8. Historique et traçabilité
- Table `journaux_audit`.
- Enregistrer les actions importantes.
- Tracer les modifications des notes après validation.
- Conserver l'auteur et la date des actions.

## 9. Contraintes et optimisation
- Clés primaires et étrangères.
- Contraintes `UNIQUE`, `NOT NULL` et `CHECK`.
- Index sur les colonnes fréquemment recherchées.
- Éviter les doublons.
- Garantir la cohérence des données.

## 10. Sécurité Supabase
- Activer et configurer RLS.
- Définir les politiques d'accès par rôle.
- Un étudiant ne consulte que ses propres données.
- Les notes ne deviennent visibles qu'après publication.
- Protéger les opérations sensibles.
- Ne jamais exposer les clés secrètes.

## 11. Création du SQL
- Préparer le script initial de création des tables.
- Définir les relations et contraintes.
- Ajouter les index.
- Préparer les politiques RLS.
- Vérifier l'ordre de création et les dépendances.

## 12. Migrations et données de test
- Enregistrer les migrations dans le dossier `migrations`.
- Préparer les scripts complémentaires dans `scripts`.
- Préparer des données fictives dans `seeds`.
- Ne pas utiliser de véritables données personnelles.

## 13. Tests
- Tester les relations.
- Tester les contraintes.
- Tester les permissions.
- Tester les inscriptions, notes et paiements.
- Vérifier les cas d'erreur.
- Corriger les problèmes avant intégration.

## 14. Intégration avec NestJS
- Préparer la connexion PostgreSQL.
- Définir les modèles et accès aux données.
- Connecter les services backend à la base.
- Respecter l'architecture API REST.
- Les applications Web et Mobile passent par le backend, jamais directement par la base.

## 15. Documentation finale
- Documenter les tables et leurs colonnes.
- Documenter les relations.
- Documenter les rôles et permissions.
- Documenter les migrations.
- Fournir les instructions de configuration et de déploiement.

---

## Règle de travail

Nous suivrons cet ordre sans sauter d'étape.

Aucune modification de la base Supabase ne sera effectuée avant la validation du schéma et du SQL.

**Résultat attendu :** une base de données EduSmart fonctionnelle, cohérente avec le cahier des charges et prête à être utilisée par le backend NestJS.
