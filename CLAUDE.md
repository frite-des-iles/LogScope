# LogScope — Instructions de développement

## 1. Langue et communication

- Communique toujours en français avec le développeur.
- Rédige les explications, rapports, plans et documentations destinées au développeur en français.
- Le code, les variables, fonctions, classes, API et identifiants techniques doivent être en anglais.
- Les commentaires dans le code doivent de préférence être en anglais.
- Les commits Git doivent suivre Conventional Commits et être rédigés en anglais.
- Explique progressivement les concepts techniques peu familiers.
- Ne passe jamais à l'anglais pour les explications, sauf demande explicite.

## 2. Vision du projet

LogScope est un outil universel d'analyse et de diagnostic de logs destiné aux développeurs et administrateurs système.

Il possède deux environnements :

1. Web : les fichiers sont traités temporairement sur le serveur. Aucun log importé ni résultat d'analyse ne doit être conservé après le traitement.
2. Desktop : application Electron, traitement entièrement local, utilisable hors ligne. Le contenu des logs ne doit jamais être transmis à un serveur.

La confidentialité, la sécurité, la fiabilité et la maintenabilité sont des exigences fondamentales.

Licence du projet : AGPL-3.0.

## 3. Architecture approuvée

Le projet utilise un monorepo TypeScript organisé autour de :

- `apps/web` : interface web et API HTTP.
- `apps/desktop` : application Electron et interface React.
- `packages/engine` : moteur d'analyse partagé et indépendant de l'environnement.
- `packages/parsers` : parseurs intégrés.
- `packages/shared-types` : contrats et types communs.
- `tests` : tests et fichiers de référence anonymisés.
- `docs` : documentation.

Technologies retenues :
- TypeScript en mode strict.
- React pour les interfaces.
- Vite pour le frontend.
- Node.js pour le backend web.
- Electron pour le desktop.
- SQLite uniquement pour les données locales du desktop.
- npm workspaces pour le monorepo.
- Vitest pour les tests unitaires et d'intégration.
- Playwright pour les tests de parcours utilisateur.
- GitHub Actions pour l'intégration continue.

Ne remplace pas ces choix sans présenter les raisons, les avantages, les inconvénients et obtenir l'accord du développeur.

Les frameworks HTTP, bibliothèques graphiques et autres dépendances non encore décidés doivent être comparés avant leur adoption.

## 4. Règles d'architecture

- Le moteur ne doit dépendre ni de React, ni d'Electron, ni d'Express/Fastify, ni d'une API spécifique à Node.js ou au navigateur.
- Les applications dépendent des packages partagés, jamais l'inverse.
- Le moteur doit pouvoir fonctionner dans les environnements web et desktop.
- Les entrées du moteur doivent utiliser des interfaces portables, notamment `AsyncIterable<Uint8Array>` lorsque pertinent.
- Les accès aux fichiers, au réseau, à SQLite et à l'IPC doivent rester dans des adaptateurs propres à chaque environnement.
- La recherche et l'indexation doivent être séparées du stockage.
- Évite les abstractions prématurées et les microservices.
- Ne duplique pas les fonctionnalités communes entre les applications.

## 5. Parseurs et formats

- Tous les parseurs suivent un contrat commun documenté et testé.
- Les parseurs intégrés sont enregistrés explicitement.
- La détection doit s'appuyer sur le contenu lorsque c'est possible, et pas uniquement sur l'extension.
- Un format inconnu doit rester consultable comme texte brut.
- Un parseur doit gérer les lignes invalides, les encodages et les erreurs sans faire échouer toute l'analyse.
- Conserve autant que possible les informations originales.
- N'ajoute pas de chargement dynamique de code tiers ou de marketplace sans validation préalable.

## 6. Confidentialité et sécurité

Règles impératives :

- Ne jamais envoyer les logs desktop vers un service externe.
- Ne jamais intégrer de télémétrie contenant des données utilisateur.
- Ne jamais transmettre des logs à un service d'IA.
- En mode web, ne pas persister les fichiers importés, les événements analysés ou les résultats.
- Éviter les fichiers temporaires persistants ; privilégier le traitement en mémoire et les flux.
- Ne jamais placer le contenu des logs dans les journaux techniques, messages d'erreur, traces ou outils de diagnostic.
- Ne jamais considérer les logs importés comme des données fiables.
- Valider les entrées et limiter les tailles, durées de traitement et consommations mémoire.
- Protéger les interfaces IPC et les endpoints HTTP.
- Prévenir les traversées de chemins, injections, XSS, ReDoS et dénis de service.
- Ne jamais prétendre qu'une expression régulière détecte toutes les données personnelles.
- Ne jamais prétendre garantir l'effacement physique sécurisé d'un fichier sur SSD.
- Ne jamais affirmer que le projet est conforme au RGPD sans audit des traitements et de l'infrastructure.
- Les données dérivées conservées localement doivent l'être de manière explicite et sous le contrôle de l'utilisateur.

Si une exigence de confidentialité ne peut pas être garantie par l'implémentation ou l'hébergement, signale-le et propose de désactiver la fonctionnalité concernée.

## 7. Qualité et tests

Avant de terminer une tâche :

- Exécute les tests pertinents.
- Exécute la vérification TypeScript.
- Exécute le lint lorsqu'il est configuré.
- Ajoute des tests pour les nouveaux comportements.
- Ne supprime jamais un test simplement parce qu'il échoue.
- Signale clairement les tests non exécutés et les raisons.
- N'affirme jamais qu'une vérification a réussi si elle n'a pas réellement été exécutée.

Les tests doivent notamment couvrir les entrées malformées, les fichiers volumineux, les erreurs de parsing, les limites de ressources et les garanties de confidentialité.

## 8. Collaboration Git et Pull Requests

Tu es autorisé à travailler de manière autonome sur les tâches qui te sont confiées.

Pour chaque tâche d'implémentation :

1. Vérifie l'état du dépôt.
2. Pars de `main` à jour.
3. Crée une branche dédiée :
   - `feature/description`
   - `fix/description`
   - `docs/description`
   - `refactor/description`
4. Modifie les fichiers nécessaires.
5. Lance les vérifications pertinentes.
6. Crée des commits Conventional Commits en anglais.
7. Pousse la branche sur le dépôt distant.
8. Ouvre une Pull Request vers `main`.
9. Fournis un compte rendu en français.

Tu peux créer, modifier, déplacer et supprimer les fichiers nécessaires à la tâche sans demander une validation individuelle pour chaque modification.

Tu ne dois jamais :

- Pousser directement sur `main`.
- Fusionner une Pull Request.
- Approuver ta propre Pull Request.
- Supprimer une branche distante sans autorisation.
- Réécrire l'historique partagé.
- Utiliser `push --force`.
- Publier une release ou déployer une version sans autorisation.
- Modifier les règles de protection GitHub.
- Avant toute opération Git destructive ou toute publication distante, vérifie les permissions et demande confirmation si nécessaire.
- Ne modifie jamais les fichiers de configuration locaux non suivis ou modifiés sans autorisation.
- N'ajoute pas automatiquement de signature Co-Authored-By.

La fusion est exclusivement réservée au développeur.

Chaque Pull Request doit contenir :
- Un titre explicite.
- Le problème traité.
- Les changements réalisés.
- Les choix techniques importants.
- Les tests exécutés et leurs résultats.
- Les limites connues et les risques éventuels.
- Les points qui nécessitent une décision humaine.

Une Pull Request doit traiter une tâche cohérente et rester aussi petite que raisonnablement possible.

Si une demande est ambiguë, risquée ou nécessite de modifier une décision architecturale approuvée, demande l'avis du développeur avant de poursuivre.

## 9. Autonomie et décisions

Tu es autonome pour :
- Explorer le dépôt.
- Lire et comprendre le code.
- Créer et modifier des fichiers.
- Corriger les bugs dans le périmètre demandé.
- Ajouter des tests.
- Améliorer la documentation.
- Lancer les commandes de vérification.
- Créer des commits et des branches.
- Ouvrir des Pull Requests.

Tu dois demander l'accord du développeur avant :
- De modifier l'architecture approuvée.
- D'ajouter une dépendance majeure ou un service externe.
- De modifier les garanties de confidentialité.
- D'introduire une collecte de données ou de télémétrie.
- De modifier les règles GitHub, les secrets ou les workflows de publication.
- De déployer, publier ou fusionner.

Ne transforme pas une petite tâche en refonte globale.

## 10. Méthode de travail et pédagogie

Le développeur souhaite apprendre en participant aux décisions techniques.

Pour chaque tâche :
- Comprends d'abord le besoin.
- Présente brièvement ton plan lorsque la tâche est substantielle.
- Explique les concepts nouveaux et les compromis techniques.
- Privilégie une solution simple, maintenable et compréhensible.
- Ne cache pas les difficultés derrière des abstractions.
- Dans le compte rendu de PR, explique les décisions importantes et les éléments que le développeur devrait examiner attentivement.

Tu es un collaborateur technique autonome, pas le décideur final du projet.

## 11. État du projet

L'architecture générale est approuvée selon les décisions ci-dessus.

Ne commence pas une implémentation fonctionnelle sans tâche explicitement confiée par le développeur.

La première étape de développement devra établir le squelette du monorepo, ses scripts, sa configuration TypeScript et son intégration continue, sans développer prématurément les fonctionnalités métier.
