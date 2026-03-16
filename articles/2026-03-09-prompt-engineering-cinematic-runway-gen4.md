---
title: "Prompt engineering cinématographique pour Runway Gen-4 : guide avancé"
slug: "prompt-engineering-cinematic-runway-gen4"
author: "Charly"
date: "2026-03-09"
categories:
  - workflows
tags:
  - prompt-engineering
  - Runway
  - cinéma
  - workflow
  - tutoriel
  - technique
description: "Guide avancé du prompt engineering cinématographique pour Runway Gen-4 : structure de prompt, termes techniques, exemples concrets et anti-patterns à éviter."
---

# Prompt engineering cinématographique pour Runway Gen-4 : guide avancé

La qualité de vos générés vidéo dépend à 70% de la qualité de vos prompts. Pas du modèle, pas de vos crédits — de la précision et de la structure de ce que vous demandez. Après des centaines de tests sur Runway Gen-4, voici le système de prompt qui me donne les résultats les plus constants.

## La structure en 5 blocs

Un prompt cinématographique efficace pour Runway n'est pas une phrase. C'est une composition de 5 blocs d'information, chacun contrôlant une dimension différente du résultat.

**Bloc 1 — Type de plan et angle de caméra**

La terminologie technique du cinéma est comprise par Runway. Utilisez-la systématiquement :

```
extreme wide shot / establishing shot / wide shot / medium wide shot
medium shot / medium close-up / close-up / extreme close-up
over-the-shoulder / two-shot / insert shot
eye level / low angle / high angle / bird's eye view / dutch angle
```

**Bloc 2 — Mouvement de caméra**

Les mouvements nommés produisent des résultats cohérents :

```
static / locked off / handheld / steadicam
slow dolly forward / dolly back / tracking shot left
pan left / pan right / tilt up / tilt down
crane up / crane down / aerial descent
rack focus from [A] to [B] / whip pan
```

**Bloc 3 — Scène et sujet**

Description précise du lieu, de l'heure, des conditions et du sujet :

```
[heure] : golden hour / blue hour / midday / night / overcast
[lieu] : narrow Paris alley / brutalist office lobby / coastal cliffs
[sujet] : action, position, direction du regard
```

**Bloc 4 — Qualité et rendu**

Les modificateurs techniques qui influencent la qualité de rendu :

```
cinematic / film grain / anamorphic lens flare
shallow depth of field / rack focus
shot on 35mm / shot on ARRI / 16mm film look
teal and orange grade / desaturated / high contrast
```

**Bloc 5 — Références et style**

Les références à des réalisateurs, films ou photographes :

```
in the style of [Réalisateur] / [Film] cinematography
inspired by [Photographe] / [Publicité iconique]
```

## Exemples de prompts complets

### Plan d'ambiance urbaine nocturne

```
Wide establishing shot, locked off, rainy night in Tokyo,
neon reflections on wet asphalt, no people,
fog rolling between buildings, cinematic,
film grain, teal and orange grade,
shallow depth of field on foreground puddle,
Blade Runner 2049 cinematography, ARRI Alexa look
```

**Résultat attendu** : plan fixe atmosphérique, forte cohérence visuelle, idéal pour ouverture de séquence.

### Close-up émotionnel sur objet

```
Extreme close-up, static with gentle lens breathe,
old analogue watch on wooden table,
single candle source light from left,
shallow depth of field, bokeh background,
warm amber tones, dust particles in light,
35mm macro lens, film grain,
in the style of Paul Thomas Anderson
```

**Résultat attendu** : plan contemplatif, fort pouvoir émotionnel, parfait pour montage symbolique.

### Plan de mouvement dynamique

```
Steadicam following shot, medium shot behind subject,
person walking through crowded market, golden hour,
naturally lit stalls with warm light,
handheld energy, documentary style,
Dardenne brothers aesthetic,
natural color grade, no stabilization artifacts
```

## Les anti-patterns qui ruinent les prompts

Après des mois de tests, voici les erreurs les plus fréquentes et leurs solutions :

**❌ Prompts trop courts**
`"cinematic shot of a street at night"`
Le modèle manque de contraintes et interprète librement — résultat aléatoire.

**✅ Prompts détaillés avec chaque bloc rempli**
Chaque information supplémentaire réduit l'espace d'interprétation du modèle.

---

**❌ Demander trop de mouvement**
`"camera flying through city at night, spinning, zooming in and out"`
Les mouvements complexes non-linéaires produisent quasi-systématiquement des artefacts.

**✅ Un seul mouvement, bien défini**
`"slow aerial descent over city skyline at night, straight down, steady"`

---

**❌ Mélanger les registres stylistiques**
`"Wes Anderson meets Michael Bay explosion cinematic dark moody"`
Les styles contradictoires se neutralisent.

**✅ Un style cohérent, une référence**
`"Wes Anderson symmetrical composition, pastel palette, static camera, Moonrise Kingdom look"`

---

**❌ Décrire ce qu'on ne veut pas uniquement**
`"no blur, no grain, no dark, no people"`
Les négations dans les prompts principaux sont peu efficaces sur Runway.

**✅ Utiliser le champ Negative Prompt dédié**
Runway a un champ séparé pour les negative prompts. C'est là qu'il faut mettre : `blur, distortion, people, text overlay, watermark`

## Workflow de prompt itératif

Ne cherchez pas le prompt parfait du premier coup. Voici mon workflow :

1. **Prompt minimal** (blocs 1+3 uniquement) → identifier si la scène de base est correcte
2. **Ajout du mouvement** (bloc 2) → vérifier que le mouvement fonctionne sans casser la scène
3. **Ajout qualité + style** (blocs 4+5) → raffiner l'esthétique
4. **Ajustement fin** via variations → noter le seed des bons résultats
5. **Negative prompt** → exclure les artefacts récurrents identifiés aux étapes précédentes

Ce workflow de 5 étapes génère en moyenne 8-12 clips avant d'obtenir le résultat final. Comptez 2-3 crédits Runway par clip : un plan "fini" coûte 15-25 crédits.

## Tableau de référence rapide

| Objectif | Terme à utiliser |
|---|---|
| Plan sans mouvement | `locked off` ou `static frame` |
| Caméra portée | `handheld` ou `documentary handheld` |
| Stabilisé mais organique | `steadicam` |
| Caméra avance | `slow dolly forward` |
| Caméra recule | `dolly back` ou `pull back` |
| Rotation horizontale | `slow pan left/right` |
| Rotation verticale | `slow tilt up/down` |
| Changement de focus | `rack focus from foreground to background` |

---

**Articles liés :** [Workflow image-to-video pour storyboard](/blog/workflow-image-to-video-storyboard) · [5 outils IA incontournables](/blog/5-outils-ia-cineaste-2025) · [Runway Gen-3 vs Kling comparatif](/blog/runway-gen3-vs-kling-comparatif)
