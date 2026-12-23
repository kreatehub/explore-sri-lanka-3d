# Deployment

**Vercel.** Import the repository; `vercel.json` has the settings. The site is static, about 24 MB of world data plus the app.

**Supabase (optional).** Create a project, then:

```bash
npx supabase link --project-ref <ref>
npx supabase db push --include-seed
```

Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in Vercel. To make an administrator, insert their user id into `admins` from the SQL editor. The database can change text and images; positions always come from the world build, so the map and the models cannot disagree.
