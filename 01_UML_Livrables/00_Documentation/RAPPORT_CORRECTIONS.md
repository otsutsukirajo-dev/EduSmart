# Rapport des corrections — Dossier UML EduSmart

Date : 28 décembre 2026  
Source de travail : copie du dossier v2; les sources v1 et v2 originales sont conservées intactes.

## Résumé

Le dossier final contient les 19 pages UML. Les corrections portent sur les cardinalités et types de classes, les fragments alt, la persistance, la distinction validation/publication, les conventions de notation UML et les diagrammes d’architecture/déploiement. Les éléments non décidés sont marqués [PROP] ou [À CONFIRMER] et ne sont pas présentés comme des règles approuvées.

## Corrections et contrôles par page

1. **Cas d’utilisation** — Les six acteurs officiels et leurs responsabilités restent présents. Les permissions de recherche, tableau de bord, historique et export sont consignées comme dépendantes de la matrice des droits. La page n’a pas été modifiée dans cette passe. Le routage des généralisations autour de la frontière reste long et visuellement chargé.
2. **Classes** — Les 38 libellés de multiplicités ont été séparés et placés au voisinage des extrémités. RemiseDevoir contient id, dateRemise, urlFichier, note, commentaire et estDansLesDelais avec les types demandés. Les associations Étudiant–RemiseDevoir et Devoir–RemiseDevoir ont été contrôlées directement par leurs attributs source et target; les cardinalités sont respectivement 1 côté Étudiant/Devoir et 0..* côté remise. Aucune association JournalAudit–RemiseDevoir n’existe. Les types Role, EtatInscription, EtatNote et StatutAbsence sont explicités; les rattachements de Paiement et Délibération et l’affectation Enseignant–Module restent ouverts. Le diagramme est dense et plusieurs connecteurs périphériques restent longs.
3. **Séquence Inscrire étudiant** — Les six participants, messages, recherches, validation, persistance et réponses sont conservés. Le chemin de création est POST /api/v1/inscriptions; l’opération de recherche est signalée comme à définir. Les erreurs et la règle d’unicité restent cadrées sans imposer la règle.
4. **Séquence Saisir une note** — Le scénario distingue la valeur numérique et le statut d’absence; les contrôles et l’échec d’enregistrement sont représentés. Les affectations et règles de double restent à confirmer.
5. **Séquence Valider les notes** — Le participant PostgreSQL a une couleur harmonisée. La publication est ajoutée après la validation, avec deux branches alt, garde de succès explicite, garde d’erreur et retour vers l’interface. Le rôle de publication du Directeur des études reste marqué [PROP]; la route est à définir. Les notes de page ont été déplacées sous le scénario.
6. **Séquence Calculer une moyenne** — Les gardes distinguent inscription absente, jeu de notes non calculable et calcul possible. La formule reste une proposition; coefficients, absences, notes manquantes et arrondis restent à confirmer.
7. **Séquence Délibérer** — Les branches d’autorisation, de règles indisponibles et d’échec de transaction sont séparées. La portée de la délibération, les seuils et les décisions métier ne sont pas inventés.
8. **Séquence Éditer un relevé** — Les gardes de droits/propriété et de publication sont séparées; l’accès aux résultats non publiés est refusé. La route exacte et la signature finale restent à confirmer.
9. **Activité Inscrire étudiant** — La persistance PostgreSQL est montrée dans son couloir et la création/erreur de transaction est distinguée. La règle de doublon est explicitement conditionnelle et à confirmer. Les retours de couloir restent visuellement longs.
10. **Activité Saisir note** — Les actions Repository et PostgreSQL sont distinguées; la saisie d’une note ou d’un état d’absence apparaît. Les retours d’erreur et de succès croisent encore plusieurs couloirs.
11. **Activité Valider notes** — La mise à jour transactionnelle est séparée entre Repository et PostgreSQL; validation enregistrée et échec sont distingués. Les chemins de retour restent denses.
12. **États Inscription** — Les libellés redondants ont été supprimés. Les transitions proposées ou incertaines sont annotées; admission, paiement, motif et annulation après validation restent à confirmer.
13. **États Note** — Les transitions validation, publication, rectification et revalidation sont lisibles; les règles de republication restent à confirmer. Le lien validation/publication est distingué de l’audit obligatoire après une modification.
14. **Composants** — L’API /api/v1, le statut de version à confirmer et un artefact openapi.yaml sont indiqués. Les choix technologiques restent proposés tant que versions et contrat ne sont pas confirmés.
15. **Packages** — Les packages utilisent un symbole de dossier UML.
16. **Objets Inscription** — Les instances sont soulignées et l’année universitaire est représentée comme objet séparé lié à l’inscription.
17. **Objets Notes** — Les instances sont soulignées et l’état de note utilise PUBLIÉE.
18. **Déploiement local** — Nœuds, environnements d’exécution, artefacts, ports, stockage privé et sauvegarde locale sont distingués. Les secrets, healthchecks et restauration restent à configurer. Un libellé de liaison est proche d’un autre connecteur.
19. **Déploiement VPS** — Frontière réseau privée, nœuds, conteneurs, artefacts, TLS, base et stockage privé, et sauvegarde chiffrée sont séparés. Fournisseur, coûts, rétention et restauration restent à décider.

## Vérifications techniques et visuelles

- XML Draw.io analysé avec succès; 19 pages présentes.
- Aucun identifiant de cellule dupliqué dans une page; toutes les références de connecteurs source/target pointent vers une cellule existante.
- Les six acteurs officiels sont présents.
- Les deux associations de RemiseDevoir ont été contrôlées par leurs extrémités XML et leurs multiplicités; aucune association JournalAudit–RemiseDevoir.
- 20 séparateurs horizontaux d’opérandes alt ajoutés aux pages 3 à 8.
- 19 fichiers PNG non vides exportés et inspectés visuellement.
- Le PDF est exporté et son arbre de pages indique 19 pages. Une rasterisation indépendante du PDF n’a pas pu être effectuée dans cet environnement : Poppler (pdfinfo/pdftoppm) et un interpréteur Python actif ne sont pas disponibles. Les 19 PNG exportés depuis le même Draw.io ont été inspectés; une vérification finale du PDF dans un lecteur PDF local reste recommandée.
- Comparaison avec la copie de référence pré-correction : page 1 inchangée (0 cellule modifiée); page 2 contient 65 cellules ajoutées/modifiées/supprimées, principalement les labels de multiplicités et types; pages 3 à 8 ont reçu les séparateurs d’opérandes et les corrections de publication décrites ci-dessus.
- Les empreintes SHA-256 de v1 et de v2 originales sont inchangées; la sauvegarde correspond à v2 avant correction.

## Points encore ouverts

Les règles d’unicité/admission d’inscription, l’affectation enseignant-module, la matrice des permissions, l’autorité et le périmètre de publication, les règles de calcul, le statut d’absence, la délibération, les liens de paiement et les choix techniques de déploiement doivent être validés par l’équipe. Les détails sont dans DECISIONS_A_CONFIRMER.md.

## Verdict

**VALIDABLE APRÈS DÉCISIONS ET REVUE VISUELLE FINALE DU PDF.** Aucun problème critique de structure XML ou de référence de connecteur n’a été détecté. La densité de quelques connecteurs (pages 1, 2 et 9–11) reste une amélioration visuelle de priorité moyenne; les PNG permettent sa revue.
