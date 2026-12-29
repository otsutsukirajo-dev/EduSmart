# Décisions à confirmer — EduSmart

Ce registre sépare les exigences du cahier des charges officiel, les propositions des spécifications complémentaires et les décisions qui restent à prendre. Aucune proposition ci-dessous ne devient une règle métier sans validation de l'équipe.

## Règles officielles à préserver

- Les notes publiées seules sont visibles par l'étudiant.
- Toute modification après validation doit être auditée.
- Les coefficients sont configurables; leur formule et leur portée exacte ne sont pas entièrement précisées.
- Les notes sont exprimées de 0 à 20 ou représentées par un statut d'absence distinct.
- Les acteurs officiels sont Étudiant, Enseignant, Scolarité, Directeur des études, Comptable et Administrateur.

## Décisions métier

1. **Inscription** — Confirmer la règle d'unicité (étudiant, année, parcours), les préconditions d'admission et le cycle de vie d'une inscription validée. Le statut initial `PROVISOIRE` est une proposition complémentaire. Le paiement n'est pas posé comme précondition.
2. **Affectation Enseignant–Module** — Décider si un module a un ou plusieurs enseignants, si un enseignant intervient sur plusieurs modules et qui peut modifier cette affectation. Le modèle n'impose pas une affectation exclusive.
3. **Notes et publication** — Confirmer qui valide et qui autorise la publication. Le rôle du Directeur des études comme autorité de publication est une proposition complémentaire. Définir la route API de publication, les états admissibles, le périmètre (évaluation ou lot) et la republication après rectification.
4. **Calcul des résultats** — Définir la formule des moyennes, la portée des coefficients (évaluation, module, UE, semestre), le traitement des absences et notes manquantes, ainsi que les règles d'arrondi.
5. **Absences** — Définir les valeurs du statut d'absence, leur effet éventuel sur le calcul des notes et les rôles autorisés à saisir ou justifier une absence.
6. **Délibération** — Définir son rattachement (étudiant, inscription, parcours, semestre ou cohorte), son acteur responsable, ses décisions possibles et la source des moyennes. Aucun lien non justifié n'est ajouté au modèle de classes.
7. **Paiement** — Définir l'objet payé, la relation avec Étudiant/Inscription, les statuts et les droits de consultation. Confirmer séparément si un paiement peut conditionner une inscription.
8. **Permissions** — Valider la matrice des six acteurs pour recherche, tableau de bord, historique et export, avec les règles de propriété des données. Confirmer si un compte porte un seul rôle ou plusieurs.
9. **Audit et rectification** — Préciser les événements à tracer, l'auteur, le motif obligatoire et le processus de revalidation ou republication d'une note corrigée.

## Décisions techniques

- Confirmer les versions de Vue.js, React Native, NestJS et PostgreSQL ainsi que les versions d'exécution.
- Publier et versionner le contrat OpenAPI. Les noms définitifs des routes de recherche, validation et publication restent à fixer; les chemins indicatifs dans les séquences sont signalés comme tels.
- Confirmer le fournisseur VPS, les coûts, les limites réseau, la terminaison TLS, les secrets, les contrôles de santé, les sauvegardes, la rétention, le chiffrement et les procédures testées de restauration.
- Confirmer le type de stockage privé et la politique de conservation des supports, remises et relevés.

## Statut

Les éléments ci-dessus sont à confirmer par l'équipe projet. Ils ne doivent pas être interprétés comme des règles implémentées ou des décisions approuvées.
