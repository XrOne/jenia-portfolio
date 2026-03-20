export type Category = 'ia-cinema' | 'workflows' | 'case-studies' | 'tools' | 'opinions';

export interface Author {
  slug: string;
  name: string;
  title: string;
  bio: string;
  shortBio: string;
  avatar?: string;
  linkedin?: string;
  youtube?: string;
}

export interface ArticleSection {
  heading: string;
  content: string;
  image?: string;
  imageAlt?: string;
}

export interface Article {
  slug: string;
  title: string;
  metaTitle?: string;
  metaDescription: string;
  intro: string;
  category: Category;
  tags: string[];
  authorSlug: string;
  publishedAt: string;
  updatedAt?: string;
  coverImage?: string;
  coverImageAlt?: string;
  sections: ArticleSection[];
  conclusion: string;
  relatedSlugs?: string[];
  /** Pre-rendered HTML from a markdown source file (overrides sections[] rendering) */
  htmlContent?: string;
  published?: boolean; // defaults to true when absent
}

export const CATEGORIES: Record<Category, { label: string; description: string; color: string }> = {
  'ia-cinema': {
    label: 'IA & Cinéma',
    description: 'Actualités et analyses sur la production cinématographique assistée par IA',
    color: 'bg-purple-100 text-purple-800',
  },
  'workflows': {
    label: 'Workflows',
    description: 'Tutoriels et processus pas-à-pas pour intégrer l\'IA dans votre pipeline créatif',
    color: 'bg-blue-100 text-blue-800',
  },
  'case-studies': {
    label: 'Études de cas',
    description: 'Décryptage de productions IA réelles : méthodes, résultats, enseignements',
    color: 'bg-green-100 text-green-800',
  },
  'tools': {
    label: 'Outils',
    description: 'Sélection et comparatifs des meilleurs outils IA pour les cinéastes',
    color: 'bg-orange-100 text-orange-800',
  },
  'opinions': {
    label: 'Opinions',
    description: 'Réflexions et analyses sur l\'impact de l\'IA dans l\'industrie audiovisuelle',
    color: 'bg-red-100 text-red-800',
  },
};

export const AUTHORS: Author[] = [
  {
    slug: 'charly',
    name: 'Charly',
    title: 'Réalisateur & Expert en production IA',
    bio: `Charly est réalisateur et producteur audiovisuel avec plus de 10 ans d'expérience dans l'industrie du cinéma et de la télévision. Après avoir travaillé sur des productions commerciales et documentaires pour des marques françaises et internationales, il s'est spécialisé depuis 2022 dans l'exploration des outils d'IA générative appliqués à la création cinématographique.

Fondateur de JENIAL Studio, il expérimente quotidiennement avec des outils comme Runway, Kling, Veo, Midjourney et Sora pour repousser les limites de la narration visuelle. Son approche combine la rigueur technique du professionnel de l'image et la curiosité créative du pionnier numérique.

Ses travaux ont été présentés lors de conférences sur l'IA et la créativité, et il partage ses découvertes sur jenial.fr pour aider d'autres cinéastes à naviguer dans cet écosystème en constante évolution.`,
    shortBio: 'Réalisateur & fondateur de JENIAL Studio. Expert en workflows IA pour la production cinématographique.',
    linkedin: 'https://www.linkedin.com/in/charleshenrimarrauddesgrottes/',
  },
];

export const ARTICLES: Article[] = [
  {
    slug: 'test-veo-48h-plan-cinema',
    title: 'Test de Veo 48h pour produire un plan cinéma',
    metaTitle: 'Test Veo Google en 48h : peut-on produire un vrai plan cinéma avec l\'IA ?',
    metaDescription: 'Retour d\'expérience après 48h intensives avec Veo, le modèle vidéo de Google. Génération de plans cinématographiques, cohérence visuelle et limites réelles.',
    intro: 'Depuis que Google a ouvert l\'accès à Veo via VideoFX et ses API, j\'ai passé deux jours entiers à tester ses capacités pour la production cinématographique professionnelle. Voici mon retour d\'expérience complet : prompts utilisés, résultats obtenus, et surtout les limites que j\'ai rencontrées.',
    category: 'ia-cinema',
    tags: ['veo', 'google', 'ia-video', 'test', 'production', 'cinéma'],
    authorSlug: 'charly',
    publishedAt: '2025-01-15',
    coverImageAlt: 'Interface Veo de Google pour la génération vidéo cinématographique',
    sections: [
      {
        heading: 'Contexte et objectif du test',
        content: `L'objectif était simple : produire une séquence de 3 plans cohérents — un plan large d'établissement, un plan américain et un gros plan — pour une scène de dialogue en extérieur urbain. Un exercice de base pour tout réalisateur, mais un défi colossal pour un modèle génératif.

J'ai utilisé Veo 2 via VideoFX de Google Labs avec des prompts détaillés incluant les notations cinématographiques standard (focal length, lens type, lighting conditions, color grading).`,
      },
      {
        heading: 'Méthode : les prompts et paramètres utilisés',
        content: `Pour chaque plan, j'ai structuré mes prompts en quatre blocs :

**1. Description de la scène** (lieu, heure, ambiance)
**2. Technique de prise de vue** (angle, mouvement caméra, focal)
**3. Sujet principal** (personnage, action)
**4. Style visuel** (inspiration, color grade, mood)

Exemple de prompt pour le plan large : *"Wide establishing shot, 24mm lens, golden hour, urban Parisian street, cinematic grain, warm tones, slow dolly forward, young woman walking away from camera, Dardenne brothers style, natural lighting"*

Le temps de génération moyen était de 45 secondes à 2 minutes par clip de 5-8 secondes.`,
      },
      {
        heading: 'Résultats : ce qui fonctionne vraiment',
        content: `**Points forts de Veo :**

- **Qualité visuelle brute** : Le rendu est impressionnant, souvent difficile à distinguer d'une vraie prise de vue dans les premières secondes
- **Respect des paramètres cinématographiques** : Veo comprend réellement les termes techniques. Un "rack focus" ou un "whip pan" sont correctement interprétés
- **Cohérence stylistique** : En fixant le même prompt de style, on obtient des clips avec une cohérence visuelle acceptable
- **Mouvement caméra** : Les mouvements fluides (dolly, pan lent) sont bien rendus

**Ce qui surprend positivement :** la gestion de la lumière naturelle et les effets atmosphériques (brume, contre-jour).`,
      },
      {
        heading: 'Les limites révélées en 48h',
        content: `**Limitations critiques pour la production professionnelle :**

**1. Incohérence des personnages** : Le même "personnage" change de visage, de taille et de vêtements entre deux plans. Impossible de tourner une scène narrative avec des personnages récurrents.

**2. Durée limitée** : Les clips font 5-8 secondes maximum. Pour une séquence de 2 minutes, il faut assembler des dizaines de clips et gérer les coupes.

**3. Contrôle impossible** : On ne peut pas "ajuster" un résultat. Si le clip ne convient pas à 90%, on recommence depuis zéro.

**4. Problèmes de continuité** : La continuité entre les plans (même lumière, même environnement) est difficile à maintenir.

**5. Artefacts et distorsions** : Sur les mains, les textes et les visages proches, des déformations apparaissent régulièrement.`,
      },
      {
        heading: 'Verdict : quel usage concret en production ?',
        content: `Après 48h, voici mon évaluation honnête :

**Cas d'usage pertinents aujourd'hui :**
- Plans d'insertion ou de coupe sans personnages spécifiques
- Plans d'ambiance et d'atmosphère (ciel, ville, nature)
- Préviz (pré-visualisation) pour valider des idées avant tournage
- Génération de backgrounds pour incrustation vidéo

**Pas encore viable pour :**
- Narration avec personnages récurrents
- Productions nécessitant plusieurs plans raccords
- Contenus nécessitant un contrôle précis du résultat

**Mon score global : 7/10** pour l'usage créatif expérimental, 4/10 pour la production narrative professionnelle telle qu'elle existe aujourd'hui.`,
      },
    ],
    conclusion: `Veo est incontestablement le modèle vidéo le plus impressionnant disponible à ce jour. En 48h, j\'ai pu produire des visuels que j\'aurais mis des jours à filmer et post-produire. Mais la barre du "remplacement d\'une équipe de tournage" est encore loin. L\'outil est précieux pour les phases de développement créatif, les contenus non-narratifs et l\'expérimentation. C\'est là qu\'il faut l\'utiliser aujourd\'hui, en attendant que la cohérence inter-plans soit résolue.`,
    relatedSlugs: ['runway-gen3-vs-kling-comparatif', 'analyse-limites-modeles-video-ia', 'etude-cas-court-metrage-ia-72h'],
  },
  {
    slug: 'workflow-image-to-video-storyboard',
    title: 'Workflow image-to-video pour storyboard',
    metaTitle: 'Workflow image-to-video pour storyboard IA : guide complet 2025',
    metaDescription: 'Transformez votre storyboard en animatique IA avec le workflow image-to-video. Midjourney + Runway + CapCut : la méthode complète pas à pas.',
    intro: 'Le workflow image-to-video est devenu l\'une des approches les plus efficaces pour pré-visualiser un tournage avant de dépenser le moindre euro de budget de production. Dans cet article, je vous partage le pipeline complet que j\'utilise pour transformer un storyboard dessiné en animatique vidéo convaincante en moins d\'une journée.',
    category: 'workflows',
    tags: ['image-to-video', 'storyboard', 'workflow', 'runway', 'midjourney', 'animatique'],
    authorSlug: 'charly',
    publishedAt: '2025-01-22',
    coverImageAlt: 'Workflow image-to-video : du storyboard à l\'animatique IA',
    sections: [
      {
        heading: 'Pourquoi utiliser l\'image-to-video pour votre storyboard ?',
        content: `Traditionnellement, créer une animatique implique soit de dessiner des milliers de frames, soit de payer un animateur. Avec l'image-to-video IA, une image fixe devient une vidéo de 4 à 8 secondes en quelques minutes.

**Avantages concrets :**
- Coût : quasi nul par rapport à une animatique traditionnelle
- Vitesse : une journée vs 1-2 semaines
- Réalisme : les clients comprennent mieux qu'un storyboard statique
- Itération : on peut retravailler facilement un plan

**Ce dont vous avez besoin :**
- Midjourney ou Stable Diffusion (pour les images de storyboard)
- Runway Gen-3 ou Kling (pour l'animation)
- CapCut ou DaVinci Resolve (pour l'assemblage)`,
      },
      {
        heading: 'Étape 1 : Générer les images du storyboard avec Midjourney',
        content: `La qualité de votre animatique dépend directement de la qualité de vos images sources. Voici comment optimiser vos prompts Midjourney pour l'usage image-to-video :

**Règles d'or pour les prompts :**
1. Toujours préciser la position dans le cadre ("subject in left third", "centered", etc.)
2. Indiquer la direction du regard pour anticiper le mouvement
3. Utiliser "--ar 16:9" pour le format cinéma standard
4. Ajouter "--style raw" pour moins d'interprétation artistique
5. Spécifier l'éclairage précisément (backlit, rim light, etc.)

**Exemple de prompt optimisé pour image-to-video :**
*"cinematic wide shot, empty urban street at dawn, wet cobblestones reflecting streetlights, fog rolling in from left, no people, static frame --ar 16:9 --style raw --v 6"*

**À éviter :** Les scènes avec trop d'éléments mobiles (foule, eau turbulente) car l'animation sera chaotique.`,
      },
      {
        heading: 'Étape 2 : Animation avec Runway Gen-3 Alpha',
        content: `Une fois vos images prêtes, importez-les dans Runway Gen-3. Voici les paramètres que j'utilise :

**Settings recommandés :**
- Durée : 5 secondes (idéal pour les plans narratifs)
- Motion amount : 3-5 sur 10 (mouvements subtils = plus réaliste)
- Seed : notez-le pour pouvoir reproduire les bons résultats

**Types de prompts de mouvement :**
- Pour un plan large statique : *"slow subtle camera breathe, slight dolly forward, static scene"*
- Pour un personnage : *"character turns slightly to left, natural breathing movement"*
- Pour un plan d'ambiance : *"gentle wind movement in trees, clouds moving slowly right to left"*

**Astuce pro :** Utilisez toujours un "negative prompt" pour exclure les artefacts courants : *"no distortion, no morphing, no glitch, no text"*`,
      },
      {
        heading: 'Étape 3 : Assemblage et finalisation',
        content: `Avec vos clips exportés, l'assemblage dans CapCut ou DaVinci Resolve transforme tout en animatique professionnelle :

**Ordre des opérations :**
1. Importez tous les clips dans l'ordre du storyboard
2. Ajustez les durées (certains plans méritent plus ou moins de temps)
3. Ajoutez des transitions subtiles (dissolves courts : 8-12 frames)
4. Insérez la voix off ou les dialogues de référence
5. Ajoutez une musique de temp (musique temporaire pour les présentations client)

**Pour la présentation client :** Exportez en 1080p avec sous-titres indiquant le numéro de plan (SC01, SC02, etc.) et le type de plan (WS, MS, CU).

**Durée totale estimée pour 30 plans :** 4-6 heures de travail, vs 3-5 jours pour une animatique traditionnelle.`,
      },
      {
        heading: 'Outils alternatifs à connaître',
        content: `**Si Runway Gen-3 est trop coûteux :**
- **Kling** (version gratuite disponible) : qualité similaire, parfois meilleure sur les mouvements de personnages
- **Pika Labs** : bon pour les animations stylisées
- **Stable Video Diffusion** : open-source, à héberger vous-même

**Pour les storyboards plus artistiques :**
- **Krea.ai** : excellent pour les styles illustratifs
- **Leonardo.ai** : bonne cohérence stylistique sur plusieurs images

**Pour l'assemblage :**
- **CapCut** : gratuit, intuitif, suffisant pour la préviz
- **DaVinci Resolve** (gratuit) : pour les projets nécessitant plus de contrôle`,
      },
    ],
    conclusion: `Ce workflow image-to-video a transformé ma façon de préparer les tournages. Ce qui prenait une semaine se fait maintenant en une journée, avec un résultat souvent plus communicant qu\'un storyboard statique. La clé est d\'investir du temps sur les images sources : une bonne image Midjourney produit une bien meilleure animation. Je l\'utilise maintenant systématiquement pour tous mes projets avant de soumettre un budget de production.`,
    relatedSlugs: ['structurer-storyboard-midjourney', '5-outils-ia-cineaste-2025', 'test-veo-48h-plan-cinema'],
  },
  {
    slug: 'analyse-limites-modeles-video-ia',
    title: 'Analyse des limites des modèles vidéo IA',
    metaTitle: 'Les vraies limites des modèles vidéo IA en 2025 : analyse critique',
    metaDescription: 'Au-delà du marketing : analyse honnête des limitations techniques et créatives des modèles vidéo IA (Runway, Kling, Veo, Sora) pour la production professionnelle.',
    intro: 'Les annonces marketing autour des modèles vidéo IA sont euphoriques. Dans la pratique, les limitations sont nombreuses et souvent passées sous silence. Après des mois d\'utilisation intensive, voici mon analyse honnête de ce que ces outils ne peuvent pas encore faire — et pourquoi c\'est important pour les cinéastes professionnels.',
    category: 'opinions',
    tags: ['opinion', 'limites', 'runway', 'sora', 'veo', 'kling', 'analyse', 'critique'],
    authorSlug: 'charly',
    publishedAt: '2025-02-05',
    coverImageAlt: 'Analyse critique des modèles vidéo IA pour la production cinématographique',
    sections: [
      {
        heading: 'Le fossé entre la démo et la production',
        content: `Chaque sortie d'un nouveau modèle vidéo IA s'accompagne de clips soigneusement sélectionnés. Ce que les équipes marketing ne montrent pas : les centaines de tentatives ratées, les artefacts corrigés en post-production, et les heures passées à trouver le bon prompt.

En production professionnelle, on ne peut pas se permettre de "cherry-picker" les meilleurs résultats. On a besoin de cohérence, de répétabilité et de contrôle. Et c'est précisément là que les modèles actuels montrent leurs limites.`,
      },
      {
        heading: 'Limite #1 : La cohérence des personnages',
        content: `**Le problème le plus critique pour la narration.**

Aucun modèle actuel — ni Runway, ni Kling, ni Veo, ni Sora — ne peut maintenir la cohérence d'un personnage entre deux plans générés séparément. Le même "personnage" décrit identiquement aura un visage différent, une taille différente, des vêtements légèrement modifiés.

Cela rend impossible la production de tout contenu narratif avec des personnages identifiables : fiction, publicité, clip musical avec protagoniste récurrent.

**Workarounds partiels :**
- Utiliser des personnages masqués, de dos, ou en silhouette
- Image-to-video depuis une photo de référence (résultats inégaux)
- Accepter la variabilité comme choix esthétique (style documentaire)`,
      },
      {
        heading: 'Limite #2 : La durée et la continuité',
        content: `**Les clips font 5-10 secondes. Un film dure 90 minutes.**

Au-delà de la durée limitée des clips, le problème fondamental est la continuité : lumière, décor, costumes, météo doivent rester cohérents à travers des centaines de plans. Avec la génération probabiliste actuelle, c'est impossible à garantir.

Même en fixant un seed identique et des prompts ultra-détaillés, deux générations successives produiront des résultats visuellement différents sur des détails qui cassent la continuité.

**Ce que ça change :** Pour l'instant, les modèles vidéo IA sont des outils de plans isolés, pas de séquences narratives longues.`,
      },
      {
        heading: 'Limite #3 : Le contrôle fin de la mise en scène',
        content: `Un réalisateur dit à un acteur : "Lève légèrement le sourcil gauche à 2:14". Avec un modèle IA, cette précision est impossible.

**Ce qu'on ne peut pas contrôler aujourd'hui :**
- Les micro-expressions faciales
- La chorégraphie précise d'un mouvement
- La position exacte d'un objet dans le cadre
- La synchronisation lèvres/dialogue (lipsync reste médiocre)
- Le cadrage exact quand un personnage est impliqué

On peut orienter, suggérer, contraindre — mais pas diriger au sens cinématographique du terme. Le modèle interprète toujours, même avec les prompts les plus détaillés.`,
      },
      {
        heading: 'Limite #4 : Le coût réel et la scalabilité',
        content: `**Le calcul économique est moins favorable qu'il n'y paraît.**

Pour produire 2 minutes de contenu vidéo utilisable avec Runway Gen-3 :
- Estimation : 50-150 générations (en comptant les rejets)
- Coût crédits Runway : 30-90€
- Temps de travail : 4-8 heures
- Post-production supplémentaire : 2-4 heures

Pour comparaison, 2 minutes de prises de vue professionnelles avec une petite équipe peuvent être plus économiques sur certains types de contenu, tout en offrant un contrôle total.

**L'IA est économiquement pertinente pour :** les plans impossibles ou très coûteux à tourner (décors spéciaux, effets atmosphériques, plans drone), pas nécessairement pour le contenu standard.`,
      },
      {
        heading: 'Ce que les modèles font très bien (et qu\'on oublie trop vite)',
        content: `Pour équilibrer ce tableau critique, les modèles vidéo IA excellent dans des domaines spécifiques :

**Points forts réels :**
- Plans d'ambiance et d'atmosphère sans personnages
- Effets visuels et transitions stylisées
- Contenu de remplissage (B-roll abstrait, visualisations de concepts)
- Pré-visualisation et développement créatif
- Prototypage rapide d'idées visuelles

Ces cas d'usage représentent un gain de temps et d'argent réel, et c'est là que l'intégration professionnelle est déjà pertinente aujourd'hui.`,
      },
    ],
    conclusion: `Les modèles vidéo IA sont des outils puissants avec des limitations fondamentales qui ne disparaîtront pas dans les prochains mois. La clé pour le cinéaste professionnel est de comprendre précisément ces limites pour utiliser ces outils là où ils apportent de la valeur — sans attendre qu\'ils remplacent un tournage classique pour la narration. La révolution viendra, mais elle n\'est pas encore là.`,
    relatedSlugs: ['test-veo-48h-plan-cinema', 'ia-generative-remplacera-equipes-tournage', 'runway-gen3-vs-kling-comparatif'],
  },
  {
    slug: '5-outils-ia-cineaste-2025',
    title: '5 outils IA incontournables pour les cinéastes en 2025',
    metaTitle: '5 meilleurs outils IA pour cinéastes en 2025 : guide complet',
    metaDescription: 'Sélection des 5 outils IA essentiels pour les cinéastes en 2025 : génération vidéo, storyboard, voice-over, color grading et VFX. Comparatif prix et fonctionnalités.',
    intro: 'L\'écosystème des outils IA pour la création vidéo explose. Entre les nouveaux entrants et les mises à jour majeures, il est difficile de s\'y retrouver. Voici ma sélection des 5 outils que j\'utilise réellement en production, avec une évaluation honnête de leur rapport qualité/prix.',
    category: 'tools',
    tags: ['outils', 'runway', 'midjourney', 'elevenlabs', 'topaz', 'comparatif', '2025'],
    authorSlug: 'charly',
    publishedAt: '2025-02-12',
    coverImageAlt: 'Les 5 meilleurs outils IA pour cinéastes en 2025',
    sections: [
      {
        heading: '1. Runway Gen-3 Alpha — La référence vidéo générative',
        content: `**Prix :** 12$/mois (Standard) à 76$/mois (Pro)
**Cas d'usage :** Génération vidéo text-to-video et image-to-video

Runway reste la référence pour la qualité de génération vidéo cinématographique. Gen-3 Alpha offre un niveau de détail et de cohérence visuelle difficile à égaler.

**Ce que j'utilise :** Principalement image-to-video pour animer mes storyboards Midjourney. La fonction Motion Brush permet un contrôle précis des zones à animer.

**Pour ou contre :**
+ Meilleure qualité globale du marché
+ Outils professionnels (upscaling, remove background)
- Coût élevé (les crédits s'épuisent vite)
- Temps de génération parfois long

**Note : 8.5/10**`,
      },
      {
        heading: '2. Midjourney v6 — L\'indispensable pour les storyboards',
        content: `**Prix :** 10$/mois (Basic) à 60$/mois (Pro)
**Cas d'usage :** Génération d'images, storyboard, concept art, références visuelles

Midjourney reste l'outil de référence pour la création d'images cinématographiques. La version 6 a considérablement amélioré la cohérence des visages et la compréhension des prompts techniques.

**Mon usage quotidien :** Génération de références visuelles pour les réunions de production, création de storyboards, conception de décors et d'atmosphères.

**Astuces pro :**
- Utilisez "--cref" (character reference) pour maintenir une cohérence sur un personnage
- "--sref" (style reference) pour uniformiser le style visuel d'un projet
- "--ar 21:9" pour le format cinémascope

**Note : 9/10**`,
      },
      {
        heading: '3. ElevenLabs — La voix IA la plus convaincante',
        content: `**Prix :** Gratuit (limité) à 22$/mois (Creator)
**Cas d'usage :** Voice-over, doublage, narration, dialogues de référence

Pour la pré-production, ElevenLabs me permet de créer des voice-overs de référence convaincants sans faire appel à un comédien. La qualité est suffisamment bonne pour les présentations client et la synchronisation labiale de référence.

**Fonctionnalité phare :** Voice Cloning — avec quelques minutes d'audio, on peut créer une voix synthétique cohérente pour tout un projet.

**Attention :** L'utilisation de voix clonées requiert le consentement de la personne originale. Pour la production commerciale, utilisez exclusivement les voix sous licence.

**Note : 8/10**`,
      },
      {
        heading: '4. Topaz Video AI — Le secret du post-production IA',
        content: `**Prix :** 299$ (licence perpétuelle) ou 99$/an
**Cas d'usage :** Upscaling vidéo, débruitage, interpolation d'images, stabilisation

Moins glamour que les outils génératifs, Topaz Video AI est pourtant l'un des plus utiles au quotidien. Il permet d'améliorer drastiquement la qualité des vidéos basse résolution et de supprimer le bruit numérique.

**Cas d'usage concrets :**
- Upscale des clips IA génératifs de 720p à 4K
- Restauration de vieilles archives
- Conversion 24fps → 60fps avec interpolation d'images
- Débruitage des tournages en basse lumière

**Note : 9/10** — Rapport qualité/prix imbattable pour la post-production.`,
      },
      {
        heading: '5. Kling — L\'alternative économique à Runway',
        content: `**Prix :** Gratuit (limited) à 66$/mois
**Cas d'usage :** Génération vidéo, concurrent direct de Runway

Développé par Kuaishou, Kling a émergé en 2024 comme la meilleure alternative à Runway. Sa version gratuite (avec filigrane) permet de tester extensivement avant de s'abonner.

**Avantages sur Runway :**
- Plan gratuit généreux
- Meilleur rendu des mouvements humains dans certaines scènes
- Moins d'artefacts sur les mains

**Inconvénients :**
- Interface moins mature que Runway
- Moins de fonctionnalités avancées
- Cohérence stylistique légèrement inférieure sur les plans complexes

**Note : 7.5/10** — Idéal pour débuter ou comme complément à Runway.`,
      },
    ],
    conclusion: `Ces 5 outils forment l\'ossature de mon pipeline de production IA. L\'investissement mensuel total est d\'environ 100-150€ pour des plans Standard/Creator sur chaque outil — un coût dérisoire comparé à ce qu\'il permet d\'économiser en temps et en ressources humaines pour certaines phases de production. La clé est de comprendre précisément ce que chaque outil fait bien pour l\'utiliser au bon moment.`,
    relatedSlugs: ['runway-gen3-vs-kling-comparatif', 'workflow-image-to-video-storyboard', 'structurer-storyboard-midjourney'],
  },
  {
    slug: 'etude-cas-court-metrage-ia-72h',
    title: 'Étude de cas : Court-métrage 100% IA en 72h',
    metaTitle: 'Étude de cas : produire un court-métrage 100% IA en 72h — résultats et enseignements',
    metaDescription: 'Comment j\'ai produit un court-métrage expérimental de 3 minutes 100% IA en 72 heures : pipeline complet, coût total, résultats et enseignements.',
    intro: 'En février 2025, je me suis lancé un défi : produire un court-métrage narratif de 3 minutes en utilisant exclusivement des outils IA, en 72 heures chrono. Voici le compte-rendu complet : le pipeline utilisé, les problèmes rencontrés, le coût total et les enseignements à retenir.',
    category: 'case-studies',
    tags: ['étude-de-cas', 'court-métrage', 'ia', 'workflow', 'production', 'défi'],
    authorSlug: 'charly',
    publishedAt: '2025-02-20',
    coverImageAlt: 'Court-métrage 100% IA : étude de cas complète',
    sections: [
      {
        heading: 'Le projet : "Fenêtre" — synopsis et contraintes',
        content: `**Synopsis :** Un homme découvre que sa fenêtre donne sur une ville différente chaque matin. 3 minutes, pas de dialogue, musique originale.

**Contraintes self-imposées :**
- 100% IA générée (images, vidéo, musique, son)
- Budget maximum : 100€ de crédits
- Durée : 72 heures de travail effectif
- Format final : 1080p, 3 minutes, pas de métrage tourné

**Choix narratifs liés aux contraintes IA :**
J'ai délibérément choisi un personnage filmé de dos ou en silhouette pour éviter le problème de cohérence des visages. La structure de "ville différente chaque matin" permettait une discontinuité visuelle justifiée scénaristiquement.`,
      },
      {
        heading: 'Pipeline complet : les 12 étapes',
        content: `**Phases de pré-production (heures 1-16) :**
1. Écriture du scénario et découpage technique (2h)
2. Génération des références visuelles avec Midjourney (4h, ~80 images)
3. Sélection et organisation en storyboard (2h)
4. Animatique rapide avec Runway (4h)
5. Révision du découpage en fonction des contraintes IA (4h)

**Production (heures 17-52) :**
6. Génération des images finales Midjourney (6h, ~120 images)
7. Animation image-to-video avec Runway Gen-3 (12h, ~45 clips)
8. Génération de la musique originale avec Suno AI (3h)
9. Sound design avec ElevenLabs et Adobe Podcast (3h)

**Post-production (heures 53-72) :**
10. Montage et assemblage dans DaVinci Resolve (8h)
11. Color grading et uniformisation (4h)
12. Export, révisions finales (1h)`,
      },
      {
        heading: 'Les défis et solutions trouvées',
        content: `**Défi #1 : Cohérence visuelle des décors**
*Problème :* Les "villes différentes" devaient quand même être cohérentes stylistiquement.
*Solution :* J'ai créé un "style reference" Midjourney spécifique et l'ai utilisé sur toutes les images avec "--sref". Résultat : 80% de cohérence stylistique.

**Défi #2 : Le personnage principal**
*Problème :* Un homme de dos devant une fenêtre doit quand même rester "le même" d'un plan à l'autre.
*Solution :* Description très précise dans chaque prompt (silhouette, veste noire, cheveux courts, même taille) + rejet des clips où la silhouette était trop différente.

**Défi #3 : La durée des clips**
*Problème :* Clips de 5-8 secondes = gestion de ~25 clips pour 3 minutes.
*Solution :* Découpage créatif qui tire parti des coupes rapides. Le rythme du montage est devenu un choix esthétique.

**Défi #4 : La musique**
*Problème :* Synchronisation de la musique IA avec des images IA.
*Solution :* J'ai d'abord monté les images, puis généré la musique en décrivant précisément le rythme et les émotions de chaque séquence dans Suno.`,
      },
      {
        heading: 'Résultats et analyse',
        content: `**Le film terminé :**
Le court-métrage "Fenêtre" fait 2:54 minutes, comprend 23 plans générés, une musique originale de 3 minutes et un sound design complet.

**Bilan budget :**
- Runway Gen-3 : 38€ de crédits
- Midjourney : 10$ (plan mensuel)
- Suno AI : 10$ (plan Pro)
- ElevenLabs : 5$ de crédits
- **Total : ~63€** (bien en dessous du budget de 100€)

**Temps réel :** 74 heures (légèrement dépassé)

**Ce qui a fonctionné :**
- La stratégie "personnage de dos/silhouette" pour la cohérence
- Le style reference Midjourney
- La structure narrative qui accepte la discontinuité

**Ce qui n'a pas fonctionné :**
- 3 séquences entières ont dû être retravaillées (artefacts trop visibles)
- La synchronisation émotionnelle musique/image est approximative
- Certains plans se ressemblent trop entre eux (manque de variété)`,
      },
      {
        heading: 'Enseignements pour vos prochains projets IA',
        content: `**Règle #1 : Écrivez pour l'IA**
Scénarisez avec les contraintes IA à l'esprit : personnages non-identifiables, discontinuité acceptable, plans courts.

**Règle #2 : Investissez dans la pré-production**
Les 16 premières heures de storyboard et d'animatique ont sauvé des heures de génération inutile.

**Règle #3 : Le montage est votre superpouvoir**
Avec des clips de 5-8 secondes, le montage est ce qui transforme des fragments en film. Maîtrisez DaVinci Resolve ou Premiere.

**Règle #4 : Acceptez l'imperfection créativement**
Certains "défauts" des modèles IA (textures étranges, flous inhabituels) peuvent devenir des choix esthétiques assumés.

**Règle #5 : Anticipez le rejet**
Sur 45 clips générés, j'en ai utilisé 23. Comptez toujours un facteur de rejet de 40-60% dans votre budget crédit.`,
      },
    ],
    conclusion: `"Fenêtre" est un film imparfait mais cohérent, produit à un coût et dans un temps que seule l\'IA générative permet. L\'expérience m\'a convaincu que le format court (1-5 minutes) est le terrain de jeu idéal pour les productions 100% IA actuelles. Les films plus longs nécessitent des compromis narratifs trop importants pour être satisfaisants. La prochaine étape : intégrer de vraies prises de vue pour les plans "avec personnage visible" tout en gardant l\'IA pour les décors et atmosphères.`,
    relatedSlugs: ['workflow-image-to-video-storyboard', 'test-veo-48h-plan-cinema', 'analyse-limites-modeles-video-ia'],
  },
  {
    slug: 'runway-gen3-vs-kling-comparatif',
    title: 'Runway Gen-3 vs Kling : comparatif pour la production cinéma',
    metaTitle: 'Runway Gen-3 vs Kling 2025 : comparatif complet pour la production vidéo IA',
    metaDescription: 'Comparatif détaillé Runway Gen-3 vs Kling pour la production cinématographique : qualité, prix, vitesse, cas d\'usage. Quel outil choisir en 2025 ?',
    intro: 'Runway et Kling sont aujourd\'hui les deux principaux outils de génération vidéo IA pour les professionnels. Après des mois d\'utilisation intensive des deux plateformes, voici mon comparatif honnête sur 8 critères essentiels pour la production cinématographique.',
    category: 'tools',
    tags: ['runway', 'kling', 'comparatif', 'ia-video', 'outils', 'benchmark'],
    authorSlug: 'charly',
    publishedAt: '2025-03-01',
    coverImageAlt: 'Comparatif Runway Gen-3 vs Kling pour la production cinéma IA',
    sections: [
      {
        heading: 'Qualité visuelle brute',
        content: `**Runway Gen-3 Alpha :**
La qualité visuelle de Runway sur les scènes complexes est légèrement supérieure. Le rendu des textures, des éclairages complexes et des environnements détaillés est excellent. Les plans avec peu de mouvement et beaucoup de détails visuels donnent les meilleurs résultats.

**Kling 1.6 :**
Kling rivalise sérieusement sur les scènes avec des personnages en mouvement. Le modèle semble mieux comprendre la physique des corps humains, produisant des mouvements plus naturels.

**Verdict : Égalité (8/10 chacun)** — Runway gagne sur les plans statiques complexes, Kling sur les mouvements humains.`,
      },
      {
        heading: 'Prix et rapport valeur',
        content: `**Runway :**
- Standard : 12$/mois (125 crédits)
- Pro : 28$/mois (625 crédits)
- Unlimited : 76$/mois
- 1 clip de 5 secondes = 5 crédits environ

**Kling :**
- Gratuit : 66 crédits/mois (avec filigrane)
- Starter : 10$/mois (660 crédits)
- Pro : 36$/mois (3000 crédits)
- 1 clip de 5 secondes = 10 crédits environ

**Verdict : Kling gagne** — Le plan gratuit permet de tester sérieusement, et le plan Pro offre 3000 crédits vs 625 pour Runway au prix similaire.`,
      },
      {
        heading: 'Contrôle cinématographique',
        content: `**Runway :**
- Motion Brush : permet d'indiquer manuellement les zones à animer
- Camera controls : pan, tilt, zoom, rotation avec valeurs numériques
- Director mode : contrôle des mouvements de caméra plus précis
- Inpainting/outpainting vidéo

**Kling :**
- Camera controls disponibles (moins précis que Runway)
- Pas de Motion Brush équivalent
- Mode "professional" pour plus de contrôle

**Verdict : Runway gagne** — Les outils professionnels de contrôle cinématographique sont plus complets.`,
      },
      {
        heading: 'Cohérence et répétabilité',
        content: `Les deux outils souffrent du même problème fondamental : impossibilité de générer deux fois exactement le même résultat. Mais ils différent dans leur gestion des seeds.

**Runway :** Le seed garantit une répétabilité relative (même structure, variations mineures). Utile pour créer des variations d'un même plan.

**Kling :** Moins de contrôle sur la répétabilité, mais les résultats sont en moyenne plus consistants en termes de qualité (moins de clips complètement ratés).

**Verdict : Légère avance Kling** pour la production où on veut éviter les rejets.`,
      },
      {
        heading: 'Vitesse de génération',
        content: `**Runway :** 45 secondes à 3 minutes selon la charge des serveurs. Peut monter à 5-10 minutes aux heures de pointe.

**Kling :** 2 à 5 minutes en moyenne. Plus régulier, moins de pics de ralentissement.

**Verdict : Runway gagne** sur la vitesse en conditions normales, Kling est plus prévisible.`,
      },
      {
        heading: 'Verdict final : quel outil pour quel usage ?',
        content: `**Choisissez Runway si :**
- Vous avez besoin de contrôle cinématographique précis (Motion Brush, camera controls)
- Vous produisez des plans statiques avec beaucoup de détails visuels
- Vous utilisez l'écosystème Runway (Gen-2 images, upscaling, etc.)

**Choisissez Kling si :**
- Vous avez un budget limité (plan gratuit généreux)
- Vous produisez des scènes avec des personnages en mouvement
- Vous voulez un volume élevé de générations pour un prix raisonnable

**Ma recommandation :** Commencez avec Kling (gratuit) pour tester, puis ajoutez Runway pour les productions qui nécessitent plus de contrôle. Les deux sont complémentaires plutôt que substituables.`,
      },
    ],
    conclusion: `Runway et Kling sont les deux meilleurs outils du marché en 2025 pour la génération vidéo cinématographique. La vraie question n\'est pas "lequel est le meilleur" mais "lequel est le mieux adapté à mon usage". Pour ma part, j\'utilise Kling pour le volume et la préviz rapide, et Runway pour les plans finaux qui nécessitent un contrôle précis. L\'abonnement aux deux coûte moins de 50$/mois — un investissement raisonnable pour un cinéaste qui travaille avec l\'IA régulièrement.`,
    relatedSlugs: ['5-outils-ia-cineaste-2025', 'test-veo-48h-plan-cinema', 'workflow-image-to-video-storyboard'],
  },
  {
    slug: 'structurer-storyboard-midjourney',
    title: 'Comment structurer un storyboard avec Midjourney',
    metaTitle: 'Storyboard avec Midjourney : guide complet pour cinéastes 2025',
    metaDescription: 'Créez un storyboard professionnel avec Midjourney : prompts optimisés, gestion de la cohérence visuelle, astuces pro pour la pré-production cinématographique.',
    intro: 'Midjourney est devenu mon outil principal pour la création de storyboards. En quelques heures, on peut générer des références visuelles de qualité professionnelle qui communiquent clairement l\'intention cinématographique d\'un projet. Voici mon guide complet pour l\'utiliser efficacement en pré-production.',
    category: 'workflows',
    tags: ['midjourney', 'storyboard', 'pré-production', 'workflow', 'prompts', 'tutoriel'],
    authorSlug: 'charly',
    publishedAt: '2025-03-08',
    coverImageAlt: 'Storyboard professionnel créé avec Midjourney pour la pré-production cinéma',
    sections: [
      {
        heading: 'Pourquoi Midjourney pour le storyboard ?',
        content: `Avant Midjourney, les storyboards professionnels nécessitaient soit un illustrateur (coût : 1000-3000€ pour un court-métrage), soit des compétences en dessin qu'un réalisateur n'a pas forcément.

Midjourney permet de créer des images cinématographiques de haute qualité en décrivant précisément ce qu'on veut voir. Le résultat n'est pas un dessin d'animatique, mais une vraie référence visuelle photographique ou illustrée.

**Avantages pour la pré-production :**
- Communication claire avec les clients et l'équipe
- Exploration rapide de différents angles et ambiances
- Référence pour le directeur de la photographie
- Base pour les animatiques image-to-video`,
      },
      {
        heading: 'Structure d\'un prompt de storyboard optimal',
        content: `Un prompt Midjourney pour storyboard doit contenir 5 éléments :

**1. Type de plan** (nomenclature technique)
WS (Wide Shot), MS (Medium Shot), MCU (Medium Close Up), CU (Close Up), ECU (Extreme Close Up), OTS (Over the Shoulder)...

**2. Angle de caméra**
eye level, low angle, high angle, bird's eye, Dutch angle...

**3. Description de la scène**
Lieu, heure, conditions lumineuses, ambiance

**4. Sujet et action**
Qui, où, quoi

**5. Style visuel et références**
Film de référence, photographe, color grade

**Template complet :**
*"[TYPE DE PLAN], [ANGLE], [SCÈNE], [SUJET + ACTION], [STYLE], cinematic, film still --ar 16:9 --style raw --v 6"*

**Exemple :**
*"extreme close up, eye level, dimly lit office at night, hands typing frantically on keyboard, Michael Mann style, desaturated, teal and orange, film grain --ar 16:9 --style raw --v 6"*`,
      },
      {
        heading: 'Maintenir la cohérence visuelle sur tout le storyboard',
        content: `La cohérence est le plus grand défi du storyboard Midjourney. Voici comment la maintenir :

**Technique 1 : Style Reference (--sref)**
Générez une première image qui "capture" le style du film. Utilisez son URL avec "--sref" dans tous les prompts suivants pour une cohérence stylistique.

**Technique 2 : Character Reference (--cref)**
Avec Midjourney v6+, "--cref" permet de maintenir les caractéristiques d'un personnage d'une image à l'autre. Pas parfait, mais améliore significativement la cohérence.

**Technique 3 : Variations d'une même image**
Plutôt que de régénérer depuis zéro, utilisez les boutons de variation (V1-V4) pour créer des plans proches de la même scène.

**Technique 4 : Seeds consistants**
Notez les seeds (--seed) des images qui capturent bien l'esthétique recherchée. Réutilisez-les avec des modifications mineures du prompt pour d'autres plans.`,
      },
      {
        heading: 'Organisation et livrable professionnel',
        content: `Une fois vos images générées, voici comment les organiser en storyboard professionnel :

**Organisation dans Notion ou Google Slides :**
- Une page par scène
- Colonnes : N° plan / Image / Description / Dialogue / Durée estimée

**Annotations techniques sur l'image :**
Utilisez Canva ou Figma pour ajouter :
- Numéro du plan (ex: SC03 — PL12)
- Type de plan (WS, MS, CU...)
- Mouvement caméra (dolly, pan, static)
- Notes de mise en scène importantes

**Pour la présentation client :**
Exportez en PDF avec une page de couverture incluant le titre du projet, la date et la version. Clients et producteurs comprennent immédiatement l'intention visuelle sans avoir besoin de lire un scénario.

**Temps moyen :** Pour un court-métrage de 10 minutes (~80 plans), comptez 6-8 heures de travail Midjourney + 2-3 heures de mise en forme.`,
      },
    ],
    conclusion: `Le storyboard Midjourney est devenu un standard dans ma pratique de pré-production. La capacité à générer des références visuelles réalistes en quelques heures change radicalement la dynamique des réunions de développement. Les clients comprennent immédiatement, les équipes techniques ont des références claires, et le réalisateur peut tester des dizaines d\'options visuelles avant d\'engager le moindre budget de production. C\'est l\'investissement en temps/argent le plus rentable que j\'ai fait dans mes workflows de production.`,
    relatedSlugs: ['workflow-image-to-video-storyboard', '5-outils-ia-cineaste-2025', 'etude-cas-court-metrage-ia-72h'],
  },
  {
    slug: 'ia-generative-remplacera-equipes-tournage',
    title: 'L\'IA générative va-t-elle remplacer les équipes de tournage ?',
    metaTitle: 'L\'IA va-t-elle remplacer les équipes de tournage ? Analyse 2025',
    metaDescription: 'L\'IA générative menace-t-elle vraiment les équipes de tournage ? Analyse réaliste des emplois à risque, des métiers qui résistent et de l\'évolution de l\'industrie.',
    intro: 'La question revient sans cesse dans les discussions de l\'industrie audiovisuelle : l\'IA générative va-t-elle remplacer les cadreurs, chefs op, assistants et techniciens de plateau ? La réponse courte est non — mais la réponse longue est bien plus nuancée et mérite qu\'on s\'y attarde sérieusement.',
    category: 'opinions',
    tags: ['opinion', 'emploi', 'industrie', 'avenir', 'réflexion', 'équipe-tournage'],
    authorSlug: 'charly',
    publishedAt: '2025-03-10',
    coverImageAlt: 'IA et emplois dans l\'audiovisuel : analyse de l\'impact sur les équipes de tournage',
    sections: [
      {
        heading: 'Ce que l\'IA peut faire aujourd\'hui (honnêtement)',
        content: `Avant d'évaluer le risque, établissons ce que l'IA génère réellement en production vidéo aujourd'hui :

**Ce qu'elle fait bien :**
- Plans d'ambiance et de texture sans personnages identifiables
- Effets atmosphériques (brouillard, pluie, neige, couchers de soleil)
- Transitions et éléments graphiques
- Pré-visualisation et storyboard animé
- B-roll générique (cityscapes, natures, abstrait)

**Ce qu'elle ne sait pas faire :**
- Maintenir un personnage cohérent sur plusieurs plans
- Reproduire exactement une performance humaine
- Tourner "en direct" dans un environnement réel
- Gérer les interactions complexes entre personnages
- Créer de l'improvisation et de l'inattendu créatif`,
      },
      {
        heading: 'Les métiers véritablement menacés',
        content: `Soyons honnêtes : certains postes sont déjà impactés.

**Forte exposition au risque :**
- **Stock footage / B-roll générique** : Les agences de footage voient leurs ventes baisser. Un cinéaste peut générer son propre B-roll en quelques heures.
- **Illustration et story-board** : Les illustrateurs spécialisés en storyboard et concept art subissent une concurrence directe.
- **Petites productions institutionnelles** : Les vidéos d'entreprise simples (formations, présentations) peuvent désormais être produites sans équipe.

**Exposition modérée :**
- **VFX simples** : Les effets basiques (remplacement de ciel, extension de décor) peuvent être partiellement automatisés.
- **Caméraman 2e équipe pour le B-roll** : Certains tournages de B-roll classiques peuvent être remplacés par de la génération IA.`,
      },
      {
        heading: 'Les métiers qui résistent et pourquoi',
        content: `**Réalisateur :** Plus pertinent que jamais. L'IA génère des pixels, pas une vision artistique. Quelqu'un doit diriger, choisir, rejeter, orienter. Ce rôle devient même plus stratégique avec les outils IA.

**Directeur de la photographie :** La lumière et le regard d'un chef op sur un acteur réel ne sont pas remplaçables. L'IA peut générer une belle image, pas capturer une performance authentique.

**Acteurs et comédiens :** La performance humaine reste irremplaçable pour tout contenu narratif de qualité. Les deepfakes et avatars IA ne créent pas d'émotion authentique.

**Monteur :** Le montage est une intelligence narrative qui va bien au-delà de l'assemblage technique. Les outils IA aident mais ne remplacent pas.

**Producteur :** La gestion de projet, les relations humaines, la vision stratégique — tout cela est fondamentalement humain.`,
      },
      {
        heading: 'L\'évolution probable de l\'industrie',
        content: `La vraie question n'est pas "remplacement ou pas" mais "transformation de quoi ?"

**Ce qui va probablement changer :**
- Les équipes seront plus petites pour les productions moyennes
- Les budgets de post-production seront réduits sur certaines lignes
- Les délais de pré-production raccourciront
- De nouveaux rôles émergeront (prompt engineer cinématographique, superviseur IA)

**Ce qui ne changera pas :**
- Le besoin de raconter des histoires avec des émotions humaines authentiques
- La valeur des grandes productions avec moyens importants
- La place du cinéma d'auteur et de la vision personnelle
- L'importance des performances d'acteurs exceptionnels

**Ma prédiction :** Dans 5 ans, la question ne sera plus "IA ou humains ?" mais "comment les humains travaillent-ils avec l'IA ?" Les cinéastes qui maîtrisent ces outils auront un avantage compétitif énorme sur ceux qui les ignorent.`,
      },
      {
        heading: 'Ce que les cinéastes devraient faire maintenant',
        content: `Plutôt que de craindre ou d'ignorer l'IA, voici les actions concrètes que je recommande :

**1. Expérimenter sans attendre**
Créez un compte gratuit sur Kling et Runway, passez une journée à tester. La compréhension vient de la pratique, pas de la lecture.

**2. Identifier votre valeur ajoutée humaine**
Qu'est-ce que vous faites que l'IA ne peut pas faire ? Votre vision, votre sensibilité, votre réseau, votre expérience avec des acteurs ? Développez ces avantages.

**3. Intégrer les outils dans votre workflow existant**
Ne remplacez pas votre workflow, ajoutez l'IA là où elle apporte de la valeur (préviz, B-roll, concept art).

**4. Suivre l'évolution des modèles**
Le secteur évolue très vite. Consacrez quelques heures par mois à tester les nouveaux outils et à lire les retours d'expérience des autres cinéastes.`,
      },
    ],
    conclusion: `L\'IA générative est une révolution des outils, pas une révolution de la créativité. Elle change les moyens, pas les fins. Les cinéastes qui embrassent ces outils intelligemment — en comprenant leurs forces et leurs limites — seront mieux armés pour créer. Ceux qui choisissent de les ignorer se priveront d\'avantages compétitifs réels. Mais l\'histoire de l\'art nous montre une chose constante : les nouveaux outils n\'ont jamais tué le besoin de vision humaine.`,
    relatedSlugs: ['analyse-limites-modeles-video-ia', 'test-veo-48h-plan-cinema', '5-outils-ia-cineaste-2025'],
  },
];

export function getAllPublishedArticles(): Article[] {
  return ARTICLES
    .filter(a => a.published !== false)
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
}

export function getArticlesByCategory(category: Category): Article[] {
  return ARTICLES.filter(a => a.category === category && a.published !== false);
}

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find(a => a.slug === slug);
}

export function getAuthorBySlug(slug: string): Author | undefined {
  return AUTHORS.find(a => a.slug === slug);
}

export function getRelatedArticles(article: Article): Article[] {
  if (!article.relatedSlugs) return [];
  return article.relatedSlugs
    .map(slug => getArticleBySlug(slug))
    .filter((a): a is Article => a !== undefined);
}

export function getLatestArticles(count = 6): Article[] {
  return [...ARTICLES]
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, count);
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}
