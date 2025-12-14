-- Add values_section column to site_settings if it doesn't exist
ALTER TABLE site_settings 
ADD COLUMN IF NOT EXISTS values_section JSONB DEFAULT '{
  "title": "Pourquoi Studio JenIAL ?",
  "subtitle": "L''IA sans la boîte noire.",
  "cards": [
    { "title": "Transparence Totale", "text": "Nous livrons des pipelines, pas de la magie noire. Vous gardez le contrôle total sur vos assets et vos workflows." },
    { "title": "Production Hybride", "text": "Le meilleur des deux mondes : la vision artistique humaine sublimée par la puissance du code et de l''IA." },
    { "title": "Sur-Mesure", "text": "Pas de solutions toutes faites. Des workflows adaptés à votre charte, vos délais et vos contraintes de production." }
  ]
}';
