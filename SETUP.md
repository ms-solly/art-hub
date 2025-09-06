# VegArt Setup Guide

## Quick Setup Steps

### 1. Install Dependencies
\`\`\`bash
npm install
\`\`\`

### 2. Set up Supabase
1. Go to [supabase.com](https://supabase.com) and create a new project
2. Copy your project URL and anon key from Settings > API
3. Create `.env.local` file:
\`\`\`env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
\`\`\`

### 3. Set up Database
1. Go to your Supabase project dashboard
2. Navigate to SQL Editor
3. Run the `scripts/setup-supabase.sql` script
4. Optionally run `scripts/seed-supabase.sql` for sample data

### 4. Create Test Users
Use these credentials to test the application:

**Test User 1 - Artist**
- Email: `artist@vegart.com`
- Password: `VegArt123!`
- Username: `greenartist`

**Test User 2 - Activist**
- Email: `activist@vegart.com`
- Password: `VegArt123!`
- Username: `vegwarrior`

**Test User 3 - Designer**
- Email: `designer@vegart.com`
- Password: `VegArt123!`
- Username: `ecodesigner`

**Test User 4 - Admin**
- Email: `admin@vegart.com`
- Password: `VegArt123!`
- Username: `vegartadmin`

### 5. Create Test Users in Supabase
1. Go to Authentication > Users in your Supabase dashboard
2. Click "Add user" 
3. Create users with the emails and passwords above
4. Or use the signup form in the app

### 6. Start Development Server
\`\`\`bash
npm run dev
\`\`\`

Visit `http://localhost:3000` and sign in with any of the test credentials!

## Features Available

✅ **Authentication** - Sign up, sign in, sign out
✅ **Gallery Feed** - Browse vegan activism art
✅ **Search & Filter** - Find art by category and keywords  
✅ **Like System** - Like and save artworks (requires login)
✅ **Upload** - Share your own art (requires login)
✅ **Download** - Download high-quality images
✅ **Responsive Design** - Works on all devices
✅ **Real-time Updates** - Live likes and interactions

## Database Schema

- **profiles** - User profiles extending auth.users
- **artworks** - Art pieces with metadata
- **likes** - User likes on artworks
- **saved_artworks** - User saved artworks
- **collections** - Curated art collections
- **follows** - User following system

## Storage

- **artwork-images** bucket for uploaded art files
- Automatic image optimization and CDN delivery
- Secure file uploads with RLS policies

## Troubleshooting

**Build Errors:**
- Make sure all environment variables are set
- Check that Supabase project is active
- Verify all dependencies are installed

**Authentication Issues:**
- Confirm email verification is disabled for testing
- Check Supabase Auth settings
- Verify environment variables are correct

**Database Errors:**
- Ensure RLS policies are properly set up
- Check that all tables exist
- Verify user permissions

Need help? Check the Supabase documentation or create an issue!
