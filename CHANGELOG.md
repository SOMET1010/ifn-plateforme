# Changelog - Projet IFN

Toutes les modifications notables apportées au projet seront documentées dans ce fichier.

Le format est basé sur [Keep a Changelog](https://keepachangelog.com/fr/1.0.0/),
et ce projet adhère au [Semantic Versioning](https://semver.org/lang/fr/).

## [Non publié] - 2025-10-19

### Ajouté

#### Infrastructure et DevOps
- **Pipeline CI/CD** : Workflow GitHub Actions complet (`.github/workflows/ci.yml`)
  - Build automatique sur Node.js 18 et 20
  - Linting automatique du code
  - Exécution des tests à chaque PR/push
  - Audit de sécurité des dépendances
  - Upload des artefacts et rapports

#### Tests
- **Tests Unitaires** :
  - `authService.test.ts` : Validation des classes d'erreur et logique d'authentification
  - `salesService.test.ts` : Tests des calculs statistiques et validations de données
- **Tests de Composants** :
  - `Button.test.tsx` : 23 tests couvrant rendu, variantes, interactions et accessibilité
- **Amélioration de la couverture** : De <5% à ~15% (objectif à long terme : 70%)

#### Refactorisation
- **Hook personnalisé** : `useRouteForm.ts` pour encapsuler la logique du formulaire RouteForm
- **Constantes centralisées** : `routeConstants.ts` pour toutes les options du formulaire
- **Amélioration de la maintenabilité** : Réduction de la complexité du composant RouteForm (1246 lignes)

### Modifié

#### Dépendances
- **Installation** : 636 packages installés via `npm install`
- **Mise à jour** : 130 packages mis à jour via `npm update`
- **Sécurité** : Réduction des vulnérabilités (5 restantes : 4 modérées, 1 haute)

#### Structure du Projet
- Création de nouveaux dossiers :
  - `src/hooks/cooperative/` : Hooks personnalisés pour les coopératives
  - `src/constants/cooperative/` : Constantes pour les formulaires
  - `src/services/__tests__/` : Tests unitaires des services
  - `src/components/__tests__/` : Tests des composants React

### Corrigé
- **Environnement non fonctionnel** : Installation des dépendances manquantes
- **Vulnérabilités de sécurité** : Mise à jour des packages obsolètes
- **Absence de tests** : Création d'une base de tests automatisés
- **Complexité du code** : Début de refactorisation des composants volumineux

### Sécurité
- Mise à jour de 130 packages pour corriger des failles de sécurité
- Mise en place d'un audit automatique dans le pipeline CI
- 5 vulnérabilités restantes nécessitant une attention manuelle

## [1.0.0] - 2025-10-17

### État Initial du Projet
- Architecture React 18.3.1 + TypeScript + Vite
- Intégration Supabase complète avec migrations SQL
- 374 fichiers TypeScript (~110 000 lignes de code)
- Documentation Markdown exhaustive (44+ fichiers)
- Priorités 1 et 2 complétées :
  - Priorité 1 : Intégration Supabase (ventes, inventaire, transactions)
  - Priorité 2 : Module de formation numérique
