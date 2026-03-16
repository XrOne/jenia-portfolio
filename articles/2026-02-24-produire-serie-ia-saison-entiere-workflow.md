---
title: "Produire une série IA : le workflow complet pour une saison entière"
slug: "produire-serie-ia-saison-entiere-workflow"
author: "Charly"
date: "2026-02-24"
categories:
  - case-studies
tags:
  - série
  - production
  - workflow
  - pipeline
  - long-format
  - organisation
description: "Comment organiser la production d'une série courte 100% IA ? Pipeline, gestion de la continuité, contraintes créatives et organisation pratique pour une saison de 6 épisodes."
---

# Produire une série IA : le workflow complet pour une saison entière

Produire un plan IA, c'est une chose. Produire 6 épisodes de 8 minutes chacun avec continuité narrative, personnages reconnaissables et cohérence visuelle sur 288 minutes de contenu total — c'est une autre entreprise. C'est le défi que j'ai tenté de résoudre en 2025 avec le projet "SIGNAL", une série de science-fiction courte produite en solo avec des outils IA.

## La contrainte fondamentale : la continuité

Toute série repose sur un contrat implicite avec le spectateur : les personnages et les lieux restent les mêmes d'un épisode à l'autre. En production traditionnelle, c'est géré par le casting, les décors permanents et le continuity supervisor.

En production IA, aucun de ces mécanismes n'existe. Chaque génération est probabiliste. Voici comment j'ai contourné cette limitation fondamentale.

### La règle des "personnages contraints"

Pour SIGNAL, tous les personnages principaux ont des contraintes visuelles qui permettent leur reconnaissance sans cohérence faciale :

- **Personnage 1** : toujours vu de dos, cheveux courts auburn, manteau gris long
- **Personnage 2** : toujours en combinaison orange spationaute, visage dans le reflet du casque
- **Personnage 3** : représenté uniquement par ses mains, voix off, jamais de visage

Ces contraintes ne sont pas des compromis — elles sont devenues des choix stylistiques qui donnent une identité visuelle forte à la série.

### La "Bible Visuelle IA"

Avant de générer le moindre clip, j'ai créé une Bible Visuelle IA : un document de 40 pages contenant :

1. **Style reference images** : 20-30 images Midjourney qui définissent l'esthétique de chaque lieu
2. **Prompt seeds** : les seeds Midjourney des images de référence pour chaque décor
3. **Palette de couleurs** : 3-4 couleurs dominantes par lieu (ex: le vaisseau = acier bleu, ambre, blanc cassé)
4. **Templates de prompts** : prompts pré-remplis pour chaque type de plan dans chaque décor
5. **Négatifs** : liste des artefacts récurrents et les negative prompts correspondants

Cette bible est consultée avant chaque session de génération. Le temps investi en pré-production (environ 3 semaines pour 6 épisodes) divise par 3 le temps de génération et le nombre de rejets.

## Le pipeline de production par épisode

Chaque épisode de 8 minutes (environ 60-80 plans) suit ce pipeline en 8 phases :

### Phase 1 — Écriture et découpage (2-3 jours)

Le script est écrit en intégrant les contraintes IA dès la rédaction. Chaque scène est découpée avec la notation cinématographique (WS, MS, CU) et la durée estimée de chaque plan.

Le découpage final inclut une colonne "Type de génération" :
- **I2V** : image-to-video depuis storyboard
- **T2V** : text-to-video direct
- **STATIC** : image fixe si le mouvement n'apporte rien
- **LIVE** : plan à tourner en vrai (cas exceptionnels)

Pour SIGNAL, la répartition est : 45% I2V, 40% T2V, 10% STATIC, 5% LIVE.

### Phase 2 — Storyboard Midjourney (1-2 jours)

Pour chaque plan du découpage, une image Midjourney. J'utilise le template de prompt standardisé de la Bible Visuelle.

Règle d'or : **ne pas passer à la génération vidéo avant que 100% du storyboard soit validé**. Chaque heure investie ici économise 3 heures de génération vidéo.

### Phase 3 — Animatique rapide (½ journée)

Montage rapide du storyboard avec Runway (motion amount = 2/10, durée = 3s par plan). L'objectif n'est pas la qualité — c'est valider le rythme, les raccords et l'émotion globale de l'épisode.

Cette étape révèle 15-20% des plans qui ne fonctionnent pas au montage. Mieux vaut le découvrir ici qu'après 6h de génération haute qualité.

### Phase 4 — Génération vidéo (2-4 jours)

Génération des clips finaux. J'organise par lot selon le décor et la palette :
- Tous les plans du "vaisseau" le même jour (cohérence de prompt)
- Tous les plans "espace extérieur" le lendemain
- Etc.

Travailler par décor plutôt que par ordre chronologique améliore la cohérence visuelle inter-plans d'un même lieu.

### Phase 5 — Sélection et évaluation (½ journée)

Pour chaque plan, entre 1 et 4 générations ont été produites. Évaluation sur 3 critères :
1. **Qualité visuelle** : artefacts, flou, déformations
2. **Cohérence** : respect du storyboard et de la Bible Visuelle
3. **Émotion** : est-ce que ça "fonctionne" dramatiquement ?

Taux de rejet moyen sur SIGNAL : 35%. Prévoir ce ratio dans le budget crédits.

### Phase 6 — Son et musique (1-2 jours)

Musique générée avec Suno AI (description détaillée de l'émotion et du tempo pour chaque séquence), sound design avec ElevenLabs et Adobe Podcast Enhance pour les voix.

### Phase 7 — Montage et color grading (2-3 jours)

DaVinci Resolve. Le color grading est l'étape qui unifie visuellement tout ce que les différentes générations ont produit. Je commence par un LUT (Look Up Table) de base cohérent avec la Bible Visuelle, puis j'ajuste plan par plan.

### Phase 8 — Export et revue (½ journée)

Export en H.264 1080p pour révision, puis ProRes 4K final. Une révision à froid après 48h identifie toujours des ajustements nécessaires.

## Bilan : temps et coût pour 6 épisodes

| Poste | Temps | Coût |
|---|---|---|
| Pré-production (bible, écriture) | 3 semaines | — |
| Storyboard (Midjourney) | 3 jours/épisode | ~60€ total |
| Génération vidéo (Runway + Kling) | 3 jours/épisode | ~200€ total |
| Son et musique (Suno + ElevenLabs) | 1 jour/épisode | ~50€ total |
| Montage + color (DaVinci) | 3 jours/épisode | — (gratuit) |
| **Total production 6 épisodes** | **~10 semaines** | **~310€** |

Ces chiffres n'incluent pas le temps de pré-production ni les abonnements mensuels aux outils (environ 100€/mois).

## Ce que cette expérience a changé dans ma pratique

La production d'une série IA m'a appris une chose fondamentale : **les contraintes créatives imposées par les limites de l'IA ne sont pas des handicaps — ce sont des opportunités stylistiques**.

"SIGNAL" n'aurait jamais eu ce langage visuel particulier — personnages contraints, continuité assumée via la palette plutôt que les visages, rythme de montage dicté par la durée des clips — si j'avais eu les moyens d'une production traditionnelle. La limitation technique a forcé des choix qui définissent une identité visuelle unique.

C'est peut-être la leçon la plus utile pour quiconque veut se lancer dans la production de série IA : arrêtez de travailler contre les limites des modèles. Travaillez avec elles.

---

**Articles liés :** [Étude de cas : Court-métrage 100% IA en 72h](/blog/etude-cas-court-metrage-ia-72h) · [Workflow image-to-video pour storyboard](/blog/workflow-image-to-video-storyboard) · [Comment structurer un storyboard avec Midjourney](/blog/structurer-storyboard-midjourney)
