# TwoSoul — real-time stranger chat MVP

This is a real application starter, not a static mockup. It uses:
- React + Vite frontend
- Supabase Anonymous Auth
- Supabase Postgres + Row Level Security
- Atomic SQL matchmaking RPC
- Realtime chat messages and WebRTC signaling
- Browser WebRTC camera/microphone (HTTPS required)

## 1. Create Supabase project
1. Create a free project at https://supabase.com/dashboard
2. In Authentication → Providers, enable **Anonymous Sign-Ins**.
3. Open SQL Editor, paste and run all of `supabase/schema.sql`.
4. In Project Settings → API, copy Project URL and anon/publishable key.
5. Copy `.env.example` to `.env` and fill in the values. Never put a `service_role` key in the browser.

## 2. Run locally
```bash
npm install
npm run dev
```

## 3. Deploy to Cloudflare Pages
Build command: `npm run build`
Build output directory: `dist`
Set these environment variables in Cloudflare Pages:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

Connect the GitHub repository and deploy.

## Important production notes
- Anonymous sessions are device/browser based; clearing browser data can lose the session.
- This MVP uses Google's public STUN server. For reliable calls across restrictive networks, add a TURN provider and configure its credentials in the `RTCPeerConnection` `iceServers` list. TURN usually has usage costs.
- WebRTC offer/answer currently supports a basic one-to-one call flow. Simultaneous call initiation can collide; production should add explicit caller negotiation and reconnect handling.
- Add rate limits, abuse detection, moderation workflows, age policy, privacy policy, terms, and a secure admin-only backend before public launch.
- Reports are stored, but no admin dashboard is included yet. Never expose a Supabase service-role key in frontend code.
- Supabase free-tier quotas and platform policies apply.
