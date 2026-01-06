# Ky'Orda v7 - Complete Setup Guide

## What's Fixed in v7
1. **Text-to-Speech** - Fixed API endpoint with better error handling
2. **Orbital Visual** - Correct 1s² 2s² 2p² diagram with Hund's rule
3. **Hybridization** - Simpler paint-mixing analogy as main visual
4. **Admin Dashboard** - Verified included at /admin
5. **All files verified** - Complete package

## Step 1: Environment Variables in Vercel

Go to your Vercel project → Settings → Environment Variables

Add these 6 variables:

```
NEXT_PUBLIC_SUPABASE_URL = https://pilurzatovowhcjpltap.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY = sb_publishable_29g4u5BiXgGETz3iV-Sb9A_DSpX6MrY
SUPABASE_SERVICE_KEY = sb_secret_7HioadUjnDDSEQO0L1Cv6Q_89VJdPFG
ADMIN_SECRET_KEY = d8A27!2039
ANTHROPIC_API_KEY = [your Anthropic key]
OPENAI_API_KEY = [your OpenAI key - REQUIRED for voice!]
```

## Step 2: Deploy to Vercel

### Option A: Fresh Deployment (Recommended)
1. Create NEW GitHub repo (e.g., "kyorda-v7")
2. Upload ALL files from this zip
3. In Vercel: "Add New" → "Project" → Select your new repo
4. Add environment variables
5. Deploy

### Option B: Update Existing
1. DELETE all files in your GitHub repo
2. Upload ALL files from this zip (don't just overwrite - delete first!)
3. Vercel will auto-redeploy

## Step 3: Access the App

- **Student view**: https://your-app.vercel.app
- **Admin dashboard**: https://your-app.vercel.app/admin
  - Enter password: d8A27!2039

## Admin Dashboard Features

When you go to /admin and enter your password, you'll see:
- Total students enrolled
- Concept completions
- **Struggling Concepts Alert** - flags concepts with <70% scores, >30% help rate, or <3 confidence
- Per-concept table: completions, avg score, confidence, help rate, time spent
- Per-student table: email, progress bar, scores, last active

## How the Backend Works

1. **Students sign up/login** via the app
2. **Progress auto-saves** to Supabase after each concept
3. **You view analytics** at /admin with your password
4. **Raw data** available in Supabase dashboard → Table Editor

## Testing Text-to-Speech

1. Log in to the app
2. Go to any concept
3. Click the 🔊 button in the header
4. If it doesn't work, check:
   - Is OPENAI_API_KEY set in Vercel?
   - Check Vercel function logs for errors

## File Structure

```
kyorda-v7/
├── pages/
│   ├── index.tsx          # Main entry
│   ├── admin.tsx          # Admin dashboard  ← THIS WAS MISSING!
│   ├── _app.tsx
│   └── api/
│       ├── chat.ts        # Anthropic chat
│       ├── tts.ts         # OpenAI text-to-speech
│       ├── progress.ts    # Save/load progress
│       └── admin/
│           └── analytics.ts  # Admin data
├── components/
│   └── KyordaApp.tsx      # Main app (1400+ lines)
├── lib/
│   └── supabase.ts        # Supabase client
├── styles/
│   └── globals.css
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── postcss.config.js
└── next.config.js
```

## Troubleshooting

**404 on /admin?**
- admin.tsx file wasn't uploaded - make sure ALL files are in your repo

**TTS not working?**
- Check OPENAI_API_KEY is set in Vercel
- Check Vercel function logs: Vercel dashboard → your project → Logs

**Login not working?**
- Check Supabase URL and keys in Vercel
- Make sure you ran the SQL setup in Supabase

**Progress not saving?**
- Check SUPABASE_SERVICE_KEY is set
- Check Vercel function logs for errors
