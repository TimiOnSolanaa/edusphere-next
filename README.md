# EduSphere — Next.js

AI-powered educational platform built with Next.js 14, Groq (Llama 3.3 70B), and Supabase.

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Set up environment variables
```bash
cp .env.example .env.local
```
Then edit `.env.local` and fill in:
- **GROQ_API_KEY** — get from [console.groq.com](https://console.groq.com) (free)
- **NEXT_PUBLIC_SUPABASE_URL** — from your Supabase project settings
- **NEXT_PUBLIC_SUPABASE_ANON_KEY** — from your Supabase project settings

### 3. Set up Supabase (optional, for saving history)
1. Go to [supabase.com](https://supabase.com) and create a free project
2. Open the SQL editor and paste the contents of `supabase-schema.sql`
3. Click Run

### 4. Run the dev server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Why Next.js?
- API routes run server-side, so your Groq API key is **never exposed** to the browser
- Better performance with server-side rendering
- Easy deployment to Vercel

## Deploying to Vercel (free)
1. Push to GitHub
2. Go to [vercel.com](https://vercel.com) and import your repo
3. Add your environment variables in Vercel dashboard
4. Deploy!
