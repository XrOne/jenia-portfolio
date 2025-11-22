# Environment Variables Required on Vercel

## BACKEND (Server-side only)

These variables are used by the Node.js serverless functions and should NOT be exposed to the client:

- `SUPABASE_URL` - Your Supabase project URL
- `SUPABASE_SERVICE_ROLE_KEY` - **CRITICAL** - Service role key with admin privileges (bypasses RLS)
- `SUPABASE_ANON_KEY` - Anonymous public key (also safe for client-side use)
- `DATABASE_URL` - PostgreSQL connection string (optional, for direct DB access)

## FRONTEND (Client-side)

These variables are prefixed with `VITE_` and will be embedded in the client bundle:

- `VITE_SUPABASE_URL` - Your Supabase project URL (same as SUPABASE_URL)
- `VITE_SUPABASE_ANON_KEY` - Anonymous public key (same as SUPABASE_ANON_KEY)
- `VITE_APP_TITLE` - Application title (default: "Jenia")
- `VITE_APP_LOGO` - Logo path (default: "/logo.svg")

## How to Configure on Vercel

1. Go to Vercel Dashboard → Your Project → Settings → Environment Variables
2. Add each variable with its value
3. Select appropriate environments:
   - **Production**: For production deployments
   - **Preview**: For PR/branch previews
   - **Development**: For local development (optional)
4. **⚠️ IMPORTANT**: After adding/modifying environment variables, you MUST trigger a new deployment (they are not applied to existing builds)

## How to Trigger Redeploy

Option 1: Via Vercel Dashboard
- Go to Deployments → Latest deployment → ⋯ menu → "Redeploy"

Option 2: Via CLI
```bash
vercel --prod
```

Option 3: Push to main branch (automatic)
```bash
git commit --allow-empty -m "chore: trigger redeploy"
git push
```

## Troubleshooting

If you see 500 errors with message "SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY must be defined":
1. Verify variables are set in Vercel dashboard
2. Check Runtime Logs in Vercel deployment details
3. Look for `[Database] Current env check:` log to see which variable is missing
