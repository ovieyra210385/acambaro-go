# Project architecture

- Use TanStack Start file routes with shared layout in `__root`; this keeps navigation and legal pages server-rendered.
- Store public form submissions only through validated server functions into the private Supabase table `public.contact_submissions`; visitors must never read submitted data. Send owner notifications server-side through Resend (`RESEND_API_KEY`).
- Keep brand tokens in `src/styles.css` and static media in `public/images/` so presentation stays consistent and independent of external CDNs.
- Keep secrets out of the repository; configure all environment variables in `.env` (local) or Vercel Project Settings.
