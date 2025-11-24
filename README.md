# JENIA - Portfolio & Gen AI Studio

Site portfolio 100% frontend (SPA) avec React, Vite et Supabase.

## 🚀 Stack Technique

- **Frontend**: React + TypeScript + Vite
- **Routing**: React Router DOM
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Backend**: Supabase (Auth + Database + Storage)

## 📦 Installation Locale

```bash
cd jenia-new
npm install
npm run dev
```

Le site sera disponible sur `http://localhost:5173`

## 🔑 Variables d'Environnement

Créer un fichier `.env` à la racine :

```env
VITE_SUPABASE_URL=https://votre-projet.supabase.co
VITE_SUPABASE_ANON_KEY=votre-clé-anonyme
```

## 📊 Structure Supabase

### Tables

**`site_settings`** (1 seule ligne)
```sql
id (uuid, pk)
background_video_url (text)
hero_title (text)
hero_subtitle (text)
demo_reel_url (text)
linkedin_url (text)
email (text)
youtube_url (text)
```

**`experiences`**
```sql
id (uuid, pk)
slug (text unique)
title, subtitle, description (text)
tags (text[])
duration, difficulty (text)
notebook_title, notebook_url (text)
story_intro (text)
story_chapters (jsonb) -- format: [{time, title, content}]
placeholder_image_url (text)
app_mode ('embed' | 'link')
app_url (text)
required_api_key_name (text)
is_published (boolean)
created_at (timestamp)
```

### Storage

Bucket `videos` : stockage des vidéos de fond

### RLS (Row Level Security)

```sql
-- Lecture publique
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read site_settings" ON site_settings FOR SELECT USING (true);

ALTER TABLE experiences ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read published experiences" ON experiences FOR SELECT USING (is_published = true);

-- Écriture admin uniquement (configuré dans Supabase Auth)
```

## 🌐 Déploiement Vercel

### 1. Push vers GitHub

```bash
git init
git add .
git commit -m "Initial commit - JENIA SPA"
git branch -M main
git remote add origin https://github.com/votre-username/jenia-new.git
git push -u origin main
```

### 2. Déployer sur Vercel

1. Aller sur [vercel.com](https://vercel.com)
2. Cliquer sur "Import Project"
3. Sélectionner votre repository GitHub `jenia-new`
4. Configurer les variables d'environnement :
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. Cliquer sur "Deploy"

### 3. Configuration Build (détectée automatiquement)

Vercel détecte automatiquement Vite :
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

Aucun fichier `vercel.json` n'est nécessaire.

## 🎨 Fonctionnalités

### Page d'Accueil (`/`)
- Vidéo de fond en autoplay/loop (depuis Supabase Storage)
- Section projets/expériences
- Modal détaillée avec storytelling + workspace
- Liens CTA : LinkedIn, Email, YouTube (depuis Supabase)

### Page Admin (`/admin`)
- Login via Supabase Auth (email/password)
- Upload vidéo → met à jour automatiquement le background
- CRUD complet des expériences
- Gestion de la publication (draft/published)

## 🔒 Sécurité

- Authentification gérée par Supabase Auth
- RLS activé sur toutes les tables
- Les clés API utilisateur ne sont jamais stockées (saisie côté client uniquement)

## 📝 Notes Importantes

- **Pas de backend custom** : Toutes les opérations se font directement via Supabase client-side
- **Pas de Vercel Functions** : Aucun runtime Node nécessaire
- **100% SPA** : Application frontend pure

## 🛠️ Scripts Disponibles

```bash
npm run dev        # Dev server avec hot reload
npm run build      # Build de production
npm run preview    # Preview du build local
npm run lint       # Linter ESLint
```

## 📂 Structure du Projet

```
jenia-new/
├── src/
│   ├── components/      # Composants UI réutilisables
│   ├── pages/           # Pages Home + Admin
│   ├── lib/             # Supabase client + types
│   ├── App.tsx          # Routing
│   └── main.tsx         # Entry point
├── public/              # Assets statiques
├── .env                 # Variables d'environnement (local)
└── package.json
```

## 🎯 Prochaines Étapes

1. Configurer un compte admin dans Supabase
2. Uploader une vidéo de fond
3. Créer quelques expériences
4. Tester en local
5. Déployer sur Vercel

---

© 2025 JENIA Studio. Tous droits réservés.
