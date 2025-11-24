# AI Studio - Déploiement Final

## 🚀 Étapes de déploiement

### 1. Exécuter la Migration SQL (CRITIQUE)

Ouvrez le **Supabase SQL Editor** et exécutez :

```sql
-- Migration 002: Extension experiences table
-- Copiez/collez le contenu de: migrations/002_extend_experiences.sql
```

### 2. Pusher sur Git

```bash
git add .
git commit -m "feat: AI Studio transformation - Milestones 1-3 complete"
git push
```

Vercel déploiera automatiquement (2-3 minutes).

### 3. Test en Production

#### Vidéos
1. Admin → Vidéos → Upload
2. Assigner rôles (Hero, BTS, Podcast)
3. Réordonner par drag & drop
4. Vérifier Hero homepage (multi-vidéos)

#### Expériences
1. Admin → Experiences → Éditer
2. Remplir les 5 onglets
3. Publier
4. Vérifier homepage (grille d'expériences)
5. Cliquer sur card → page détail
6. Tester démo + API gatekeeper

---

## ✅ Checklist de Validation

- [ ] Migration SQL exécutée
- [ ] Code pushé + déployé
- [ ] Hero multi-vidéos fonctionne
- [ ] Éditeur à onglets fonctionne
- [ ] Pages publiques accessibles
- [ ] API gatekeeper sécurisé
- [ ] Tout est clean ! 🎉

---

## 📁 Ressources

- [Walkthrough complet](file:///C:/Users/User/.gemini/antigravity/brain/5cb8e851-26b4-4b68-ad3e-96b718445f65/walkthrough.md)
- [Plan d'implémentation](file:///C:/Users/User/.gemini/antigravity/brain/5cb8e851-26b4-4b68-ad3e-96b718445f65/implementation_plan.md)
- [Checklist des tâches](file:///C:/Users/User/.gemini/antigravity/brain/5cb8e851-26b4-4b68-ad3e-96b718445f65/task.md)
