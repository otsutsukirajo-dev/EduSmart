# EduSmart — Spécifications fonctionnelles complémentaires

**Version :** 1.0  
**Date :** 28 décembre 2026  
**Statut :** Document de conception complémentaire — à valider par l'équipe  
**Référence principale :** `INSI_10_Cahiers_des_charges.pdf` (Projet 03/10 — Éducation numérique)

---

## 1. Objet du document

Ce document complète le cahier des charges officiel d'EduSmart afin de rendre les fonctionnalités suffisamment précises pour concevoir les diagrammes UML, la base de données, l'API REST, le portail Web et l'application Android.

Il ne remplace pas le cahier des charges officiel. En cas de contradiction, le cahier des charges officiel prévaut jusqu'à clarification auprès de l'enseignant.

### 1.1 Convention de statut

Chaque règle est identifiée selon son origine :

- **[OFFICIEL]** : explicitement demandé dans le cahier des charges.
- **[DÉDUIT]** : nécessaire à la cohérence ou à la sécurité d'une fonctionnalité officielle.
- **[PROPOSÉ]** : choix de conception recommandé, à valider par l'équipe.
- **[À CONFIRMER]** : point que le cahier des charges ne permet pas de trancher.

---

## 2. Périmètre fonctionnel

### 2.1 Portail Web

Les fonctions attendues sont :

1. Gestion des inscriptions et des parcours.
2. Configuration des UE et des modules.
3. Planification des séances.
4. Saisie et validation des notes.
5. Gestion des paiements.
6. Délibération et édition des relevés.

### 2.2 Application mobile

Les fonctions attendues sont :

1. Consultation des notes publiées.
2. Consultation de l'emploi du temps.
3. Téléchargement des supports de cours.
4. Dépôt des devoirs.
5. Consultation des absences.
6. Affichage de la carte étudiante.

### 2.3 Fonctions transversales

Le système prévoit également :

- Authentification et gestion des sessions.
- Gestion du profil.
- Gestion des rôles et permissions.
- Recherche, filtres et pagination.
- Notifications.
- Tableaux de bord.
- Historique des opérations.
- Export PDF/CSV selon les besoins.
- Gestion explicite des erreurs.

---

## 3. Acteurs et responsabilités

Le cahier des charges identifie six acteurs. Il ne définit pas complètement leurs permissions détaillées. La répartition ci-dessous est donc une **proposition de conception**, et non une règle officielle déjà imposée.

| Acteur | Responsabilités proposées |
|---|---|
| **Étudiant** | Consulter ses propres notes publiées, son emploi du temps, ses supports accessibles, ses absences et sa carte étudiante ; déposer ses devoirs ; gérer les informations autorisées de son profil. |
| **Enseignant** | Consulter les modules et séances qui lui sont attribués ; gérer les supports et devoirs de ses modules ; saisir les notes des évaluations dont il est responsable ; consulter les remises associées à ses devoirs. |
| **Scolarité** | Gérer les dossiers et inscriptions des étudiants ; rattacher les étudiants aux parcours et années universitaires ; organiser les informations administratives ; planifier les séances selon les affectations validées. |
| **Directeur des études** | Superviser l'organisation pédagogique ; configurer ou valider la configuration des UE et modules ; contrôler et valider les notes ; conduire les délibérations ; autoriser la publication des résultats et relevés. |
| **Comptable** | Enregistrer et suivre les paiements ; consulter les informations financières nécessaires ; produire les justificatifs et états financiers autorisés. |
| **Administrateur** | Gérer les comptes, rôles, permissions et paramètres techniques ; superviser le fonctionnement de la plateforme sans prendre de décisions pédagogiques ou financières à la place des responsables métier. |

### 3.1 Principes de séparation des responsabilités

- **[PROPOSÉ]** L'enseignant saisit les notes ; le directeur des études les valide avant publication.
- **[PROPOSÉ]** La scolarité gère les inscriptions ; le directeur des études supervise les structures pédagogiques.
- **[PROPOSÉ]** Le comptable gère les opérations de paiement ; il ne modifie pas les notes.
- **[PROPOSÉ]** L'administrateur gère les accès techniques ; il ne valide pas les résultats pédagogiques.
- **[DÉDUIT]** Un acteur ne doit accéder qu'aux données nécessaires à ses fonctions.
- **[DÉDUIT]** Un étudiant ne peut consulter que ses propres données personnelles et académiques, sauf information explicitement publique.

### 3.2 Points à confirmer avec l'équipe ou l'enseignant

- La scolarité peut-elle planifier et modifier directement les séances ?
- Le directeur des études configure-t-il les UE/modules ou valide-t-il une configuration préparée par la scolarité ?
- Qui autorise la publication définitive des notes ?
- Le comptable peut-il consulter les informations d'inscription ou uniquement les données nécessaires à la facturation ?
- L'administrateur peut-il consulter les données métier en lecture seule pour le support technique ?

---

## 4. Règles de gestion des comptes et des accès

1. **[OFFICIEL]** Le système doit fournir une authentification et des permissions basées sur les rôles.
2. **[DÉDUIT]** Toute opération protégée doit vérifier l'identité de l'utilisateur côté serveur.
3. **[DÉDUIT]** Les contrôles d'accès doivent vérifier à la fois le rôle et, lorsque nécessaire, la propriété de la ressource.
4. **[PROPOSÉ]** Un compte est associé à un ou plusieurs rôles autorisés selon le modèle retenu par l'équipe.
5. **[PROPOSÉ]** La création et la désactivation des comptes sont réservées à l'administrateur, sauf procédure institutionnelle contraire.
6. **[DÉDUIT]** La déconnexion invalide ou révoque le mécanisme de renouvellement de session prévu.
7. **[DÉDUIT]** Les mots de passe ne sont jamais stockés en clair.
8. **[DÉDUIT]** Les opérations sensibles et les modifications importantes sont historisées.

---

## 5. Inscriptions et parcours

### 5.1 Règles proposées

1. **[OFFICIEL]** Le système doit gérer les inscriptions et les parcours.
2. **[PROPOSÉ]** Une inscription concerne exactement un étudiant, une année universitaire et un parcours.
3. **[PROPOSÉ]** Un étudiant peut avoir plusieurs inscriptions au fil des années universitaires.
4. **[PROPOSÉ]** Une inscription est créée avec le statut `PROVISOIRE`, puis peut être validée ou annulée.
5. **[PROPOSÉ]** Une inscription validée ne peut être modifiée que par une procédure autorisée et historisée.
6. **[À CONFIRMER]** Les conditions d'admission, de réinscription, de transfert de parcours et d'annulation doivent être précisées par l'établissement.
7. **[À CONFIRMER]** Le paiement est-il une condition obligatoire de validation de l'inscription ?

### 5.2 États proposés pour une inscription

- `PROVISOIRE`
- `VALIDEE`
- `ANNULEE`

Transitions proposées :

- `PROVISOIRE` → `VALIDEE`
- `PROVISOIRE` → `ANNULEE`

Une transition depuis `VALIDEE` vers un autre état nécessite une règle institutionnelle à confirmer.

---

## 6. Organisation pédagogique

### 6.1 Structure pédagogique proposée

Le modèle de données doit permettre de représenter :

- Année universitaire.
- Parcours.
- Semestre.
- Unité d'enseignement (UE).
- Module.
- Enseignant.
- Séance.
- Évaluation.

Relations de conception retenues pour le modèle initial :

- Un parcours comporte un ou plusieurs semestres.
- Un semestre comporte une ou plusieurs UE.
- Une UE comporte un ou plusieurs modules.
- Un module peut comporter plusieurs séances.
- Un module peut comporter plusieurs évaluations.
- Un module peut être associé à des supports de cours et à des devoirs.

Ces cardinalités sont des choix de modélisation à confirmer avec l'organisation pédagogique réelle.

### 6.2 Planification des séances

1. **[OFFICIEL]** Le système doit permettre de planifier les séances.
2. **[PROPOSÉ]** Une séance est rattachée à un module.
3. **[PROPOSÉ]** Une séance comporte au minimum une date, une heure de début, une heure de fin et un lieu ou mode de déroulement.
4. **[DÉDUIT]** Une séance doit avoir une durée cohérente : l'heure de fin est postérieure à l'heure de début.
5. **[PROPOSÉ]** Les conflits d'horaire pour une même salle ou un même enseignant doivent être détectés.
6. **[À CONFIRMER]** Qui peut créer, déplacer ou annuler une séance et selon quelle procédure ?

---

## 7. Évaluations et notes

### 7.1 Saisie des notes

1. **[OFFICIEL]** Le système doit permettre la saisie et la validation des notes.
2. **[PROPOSÉ]** Une évaluation est rattachée à un module.
3. **[PROPOSÉ]** Une note concerne un étudiant inscrit et une évaluation.
4. **[OFFICIEL]** Une note est comprise entre 0 et 20, ou possède un statut d'absence distinct.
5. **[DÉDUIT]** Une absence ne doit pas être représentée par une valeur numérique arbitraire telle que zéro si elle doit être distinguée d'une note de 0/20.
6. **[PROPOSÉ]** L'enseignant responsable saisit une note en état `BROUILLON`.
7. **[PROPOSÉ]** Le directeur des études valide les notes avant leur publication.
8. **[OFFICIEL]** Toute modification après validation doit être auditée.
9. **[DÉDUIT]** Une note publiée est visible par l'étudiant concerné ; une note non publiée ne l'est pas.
10. **[À CONFIRMER]** Les règles de rattrapage, de remplacement, de neutralisation et de compensation ne sont pas définies.

### 7.2 États proposés pour une note

- `BROUILLON`
- `VALIDEE`
- `PUBLIEE`
- `RECTIFIEE`

Transitions proposées :

- `BROUILLON` → `VALIDEE`
- `VALIDEE` → `PUBLIEE`
- `PUBLIEE` → `RECTIFIEE`, avec justification et audit obligatoires.

La procédure de revalidation et de republication après rectification doit être précisée.

### 7.3 Coefficients et moyennes

1. **[OFFICIEL]** Les coefficients doivent être configurables.
2. **[PROPOSÉ]** La moyenne pondérée d'un ensemble de notes est calculée ainsi :

   `Moyenne = somme(note × coefficient) / somme(coefficients)`

3. **[DÉDUIT]** Le calcul doit utiliser uniquement les évaluations prises en compte selon les règles pédagogiques configurées.
4. **[À CONFIRMER]** Il faut définir le traitement des absences, des notes manquantes, des rattrapages et des évaluations non obligatoires.
5. **[À CONFIRMER]** Il faut définir les règles d'arrondi et le nombre de décimales affichées.

---

## 8. Délibérations et relevés

1. **[OFFICIEL]** Le système doit permettre les délibérations et l'édition des relevés.
2. **[PROPOSÉ]** Une délibération est réalisée pour une période pédagogique déterminée, par exemple un semestre ou une année universitaire.
3. **[DÉDUIT]** Une délibération ne doit utiliser que des notes validées selon le processus retenu.
4. **[PROPOSÉ]** Le relevé PDF reprend les notes et résultats validés et publiés autorisés.
5. **[À CONFIRMER]** Les seuils d'admission, crédits, mentions, compensations et décisions de jury ne sont pas précisés.
6. **[À CONFIRMER]** La délibération porte-t-elle sur une inscription, un semestre, un parcours ou une année universitaire ?
7. **[À CONFIRMER]** Qui signe ou autorise le relevé final ?

Aucun seuil de réussite ni aucune règle de compensation ne doit être codé avant validation de ces décisions.

---

## 9. Paiements

1. **[OFFICIEL]** Le système doit gérer les paiements.
2. **[PROPOSÉ]** Le comptable enregistre les paiements et leur statut.
3. **[PROPOSÉ]** Un paiement peut comporter un montant, une date, une référence, un mode de paiement et un statut.
4. **[DÉDUIT]** Toute correction ou annulation d'une opération financière doit être historisée.
5. **[À CONFIRMER]** Le système doit-il gérer des frais d'inscription, frais de scolarité, échéances, remboursements ou pénalités ?
6. **[À CONFIRMER]** Le paiement est-il rattaché à un étudiant, une inscription, une facture ou plusieurs de ces éléments ?
7. **[À CONFIRMER]** Une intégration de paiement réelle est-elle attendue ? Le prototype peut utiliser des opérations simulées si cela suffit au cahier des charges.

Ne pas supposer qu'un paiement valide automatiquement une inscription.

---

## 10. Supports de cours et devoirs

### 10.1 Supports de cours

1. **[OFFICIEL]** L'étudiant doit pouvoir télécharger les supports de cours.
2. **[PROPOSÉ]** Un support de cours est rattaché à un module.
3. **[PROPOSÉ]** L'enseignant responsable peut ajouter, remplacer ou retirer les supports de ses modules.
4. **[DÉDUIT]** L'accès au fichier doit être contrôlé côté serveur.
5. **[DÉDUIT]** Les fichiers doivent être contrôlés (type, taille et accès) avant stockage ou téléchargement.

### 10.2 Devoirs et remises

1. **[OFFICIEL]** L'étudiant doit pouvoir soumettre des devoirs.
2. **[PROPOSÉ]** Un devoir est rattaché à un module.
3. **[PROPOSÉ]** Une remise de devoir relie exactement un étudiant à un devoir.
4. **[PROPOSÉ]** Une remise comporte une date de dépôt, un fichier et, si nécessaire, un commentaire.
5. **[À CONFIRMER]** Le nombre de remises autorisées par étudiant et par devoir n'est pas précisé.
6. **[À CONFIRMER]** Les délais, retards acceptés, formats de fichiers et tailles maximales doivent être définis.
7. **[À CONFIRMER]** Le devoir peut-il être noté dans EduSmart, et par qui ?
8. **[DÉDUIT]** Un étudiant ne doit pouvoir consulter ou modifier que ses propres remises, selon le statut de la remise.
9. **[PROPOSÉ]** L'enseignant responsable peut consulter les remises des devoirs de ses modules.

---

## 11. Absences

1. **[OFFICIEL]** L'étudiant doit pouvoir consulter ses absences.
2. **[PROPOSÉ]** Une absence concerne exactement un étudiant et une séance.
3. **[PROPOSÉ]** Une séance peut être associée à plusieurs absences.
4. **[DÉDUIT]** Un étudiant ne peut consulter que ses propres absences.
5. **[À CONFIRMER]** Qui enregistre les absences : enseignant, scolarité ou autre acteur habilité ?
6. **[À CONFIRMER]** Les justificatifs, délais de justification, motifs et décisions d'acceptation ne sont pas définis.
7. **[À CONFIRMER]** Les absences ont-elles un effet sur l'admission, la note ou la délibération ?

---

## 12. Carte étudiante

1. **[OFFICIEL]** L'application mobile doit afficher la carte étudiante.
2. **[PROPOSÉ]** La carte affiche les informations minimales nécessaires à l'identification de l'étudiant.
3. **[PROPOSÉ]** Un QR code peut permettre de vérifier l'authenticité de la carte, sans exposer de données personnelles excessives.
4. **[À CONFIRMER]** La carte est-elle disponible uniquement pour une inscription validée et active ?
5. **[À CONFIRMER]** Quelles informations doivent apparaître sur la carte et quelle est sa durée de validité ?

---

## 13. Notifications, recherche et tableaux de bord

### 13.1 Notifications

- **[OFFICIEL]** Le système doit proposer des notifications.
- **[PROPOSÉ]** Les événements notifiables comprennent la publication des notes, les changements d'emploi du temps, les nouveaux supports, les échéances de devoirs et les informations de paiement.
- **[DÉDUIT]** Une notification ne doit révéler que les informations accessibles à son destinataire.
- **[À CONFIRMER]** Les canaux disponibles (notification dans l'application, courriel ou autre) restent à définir.

### 13.2 Recherche et filtres

- **[OFFICIEL]** Le système doit permettre la recherche et les filtres.
- **[DÉDUIT]** Les résultats doivent respecter les permissions de l'utilisateur.
- **[PROPOSÉ]** Les listes importantes doivent être paginées.

### 13.3 Tableaux de bord

- **[OFFICIEL]** Le système doit proposer des tableaux de bord.
- **[PROPOSÉ]** Chaque rôle dispose d'un tableau de bord adapté à ses responsabilités.
- **[DÉDUIT]** Les indicateurs affichés ne doivent pas révéler de données non autorisées.

---

## 14. Historique et audit

1. **[OFFICIEL]** Les modifications après validation des notes doivent être auditées.
2. **[PROPOSÉ]** L'historique conserve l'auteur, la date, l'action, la ressource concernée et les valeurs utiles avant/après, en évitant les secrets.
3. **[DÉDUIT]** Les utilisateurs ordinaires ne peuvent pas modifier ou supprimer les traces d'audit.
4. **[PROPOSÉ]** Les opérations sensibles sur les inscriptions, paiements, publications et permissions sont également historisées.
5. **[À CONFIRMER]** La durée de conservation des historiques doit être définie par l'établissement.

---

## 15. API, données et architecture

### 15.1 Architecture

- **[OFFICIEL]** Le projet comprend un portail Web, une application Android, une API REST partagée et une base relationnelle.
- **[OFFICIEL]** Les clients Web et Mobile ne se connectent jamais directement à la base de données.
- **[PROPOSÉ]** Architecture retenue pour le prototype :
  - Web : Vue.js + TypeScript.
  - API : NestJS + TypeScript.
  - Mobile : React Native + TypeScript.
  - Base de données : PostgreSQL.
- **[PROPOSÉ]** L'API centralise les règles métier et les contrôles d'accès.

### 15.2 API

- **[PROPOSÉ]** Préfixe : `/api/v1`.
- **[PROPOSÉ]** Format : JSON UTF-8.
- **[OFFICIEL]** La documentation de l'API doit être fournie avec OpenAPI.
- **[PROPOSÉ]** Les opérations d'écriture doivent valider les données reçues et renvoyer des erreurs structurées.
- **[DÉDUIT]** Les endpoints doivent appliquer les permissions et contrôles de propriété côté serveur.
- **[PROPOSÉ]** Les opérations sensibles doivent prévenir les doublons et gérer les répétitions de requêtes de manière sûre.

### 15.3 Données

Le modèle doit au minimum couvrir les entités demandées dans le cahier des charges :

- Utilisateur
- Étudiant
- Enseignant
- Année universitaire
- Inscription
- Parcours
- Semestre
- UE
- Module
- Évaluation
- Note
- Séance
- Absence
- Paiement
- Délibération

Des entités complémentaires peuvent être nécessaires, notamment `SupportCours`, `Devoir`, `RemiseDevoir` et `JournalAudit`, à condition de justifier leur utilité.

---

## 16. Sécurité et qualité

Les points suivants reprennent ou détaillent les exigences transversales du cahier des charges :

1. **[OFFICIEL]** Utiliser HTTPS en déploiement.
2. **[OFFICIEL]** Stocker les mots de passe sous forme de hachage sécurisé (Argon2id ou bcrypt).
3. **[OFFICIEL]** Protéger les routes par rôle et vérifier les droits sur les ressources.
4. **[OFFICIEL]** Valider les entrées et utiliser des requêtes paramétrées.
5. **[OFFICIEL]** Appliquer une limitation de débit et une politique CORS restrictive.
6. **[OFFICIEL]** Ne pas versionner les secrets ; fournir un `.env.example`.
7. **[OFFICIEL]** Contrôler les fichiers téléversés.
8. **[OFFICIEL]** Ne pas écrire de secrets dans les journaux.
9. **[OFFICIEL]** Prévoir un stockage sécurisé des jetons côté mobile et les supprimer à la déconnexion.
10. **[OFFICIEL]** Prévoir les protections Web contre XSS et CSRF selon le mécanisme d'authentification retenu.
11. **[OFFICIEL]** Prévoir sauvegarde quotidienne et procédure de restauration testée.
12. **[OFFICIEL]** Prévoir une gestion de la perte de réseau et éviter les doublons lors de reprises.
13. **[OFFICIEL]** Les opérations critiques ne sont confirmées qu'après validation par le serveur.
14. **[À CONFIRMER]** La politique institutionnelle de conservation, suppression et accès aux données doit être définie.

---

## 17. Tests et critères d'acceptation

### 17.1 Tests fonctionnels minimaux

Le projet doit documenter au moins 20 cas de test. Les scénarios suivants constituent une base :

1. Authentification valide.
2. Refus d'un mot de passe incorrect.
3. Refus d'accès à une route sans authentification.
4. Refus d'une action par un rôle non autorisé.
5. Un étudiant ne peut pas consulter les notes d'un autre étudiant.
6. Un étudiant consulte uniquement ses notes publiées.
7. Un enseignant saisit une note valide.
8. Une note hors de l'intervalle autorisé est refusée.
9. Un statut d'absence est distinct d'une note numérique.
10. Une note est validée selon le rôle autorisé.
11. Une modification après validation est auditée.
12. La moyenne pondérée correspond à un jeu de données connu.
13. Les coefficients sont pris en compte.
14. Une délibération utilise les résultats admissibles selon les règles configurées.
15. Un relevé PDF correspond aux résultats validés et publiés.
16. Un étudiant consulte son emploi du temps.
17. Un étudiant télécharge un support auquel il a droit.
18. Un étudiant dépose un devoir autorisé.
19. Un étudiant ne consulte pas la remise d'un autre étudiant.
20. Un étudiant consulte ses absences.
21. Le comptable enregistre un paiement.
22. Une recherche applique correctement ses filtres et permissions.
23. Une requête répétée ne crée pas de doublon critique.
24. La restauration d'une sauvegarde est démontrée.

### 17.2 Critères d'acceptation

- Le même compte et les mêmes données sont utilisables depuis le Web et le Mobile selon les permissions.
- Les accès non autorisés sont refusés côté serveur.
- Les erreurs métier sont affichées clairement.
- Les parcours principaux sont démontrés avec des données fictives.
- Le projet peut être déployé depuis un environnement propre en suivant le guide.
- L'APK est fourni et testé sur au moins deux tailles d'écran.
- Les tests, la sécurité, la sauvegarde et la restauration sont documentés.

---

## 18. Décisions ouvertes à traiter

Les points suivants doivent être résolus avant de figer les règles correspondantes dans le code :

| ID | Sujet | Question à trancher | Responsable de validation suggéré |
|---|---|---|---|
| D01 | Inscriptions | Le paiement conditionne-t-il la validation ? | Scolarité / Comptable |
| D02 | Permissions | Qui peut créer et modifier les séances ? | Scolarité / Direction |
| D03 | Pédagogie | Qui configure les UE et modules ? | Directeur des études |
| D04 | Notes | Qui valide et qui publie les notes ? | Directeur des études |
| D05 | Notes | Comment gérer rattrapages et absences ? | Directeur des études |
| D06 | Moyennes | Quelles règles d'arrondi et de compensation ? | Directeur des études |
| D07 | Délibération | À quelle échelle se fait la délibération ? | Directeur des études |
| D08 | Paiements | À quelle entité rattacher un paiement ? | Comptable |
| D09 | Devoirs | Combien de remises sont autorisées ? | Enseignant / Direction |
| D10 | Absences | Qui enregistre et valide les justificatifs ? | Scolarité / Enseignant |
| D11 | Carte | Quelles données et quelle durée de validité ? | Scolarité |
| D12 | Notifications | Quels canaux sont nécessaires ? | Équipe projet |
| D13 | Données | Quelle durée de conservation et procédure de suppression ? | Établissement / Équipe projet |

---

## 19. Règle de mise à jour

Toute décision validée par l'équipe doit être reportée dans ce document avec :

- l'identifiant de la décision ;
- la règle retenue ;
- son statut (`OFFICIEL`, `DÉDUIT` ou `PROPOSÉ`) ;
- la date de validation ;
- les diagrammes, tables ou endpoints concernés.

Avant toute modification importante de l'UML ou du code, vérifier que la décision correspondante est documentée ici.

**Fin du document.**
