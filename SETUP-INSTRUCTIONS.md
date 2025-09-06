# VegArt Database Setup Instructions

## Quick Setup Guide

### 1. Open Supabase Dashboard
1. Go to [supabase.com/dashboard](https://supabase.com/dashboard)
2. Select your VegArt project
3. Navigate to **SQL Editor** in the left sidebar

### 2. Run the Setup Script
1. Click **"New Query"**
2. Copy the entire contents of `scripts/setup-supabase-final.sql`
3. Paste it into the SQL editor
4. Click **"Run"** button

### 3. Verify Setup
You should see success messages like:
\`\`\`
VegArt database setup completed successfully! 🌱
Tables created: profiles, artworks, collections, likes, saved_artworks, follows
Storage bucket created: artwork-images
RLS policies enabled for all tables
\`\`\`

### 4. Test the Application
1. Refresh your VegArt application
2. The yellow database warning should disappear
3. Try signing up with a new account
4. Upload some artwork to test the full functionality

## What This Script Does

### ✅ **Creates Tables:**
- `profiles` - User profiles extending auth.users
- `artworks` - Art pieces with metadata
- `collections` - Curated art collections  
- `likes` - User likes on artworks
- `saved_artworks` - User saved artworks
- `follows` - User following system

### ✅ **Sets Up Security:**
- Row Level Security (RLS) policies
- Proper permissions for authenticated users
- Public read access for artworks and profiles

### ✅ **Creates Storage:**
- `artwork-images` bucket for uploaded files
- Secure upload policies
- Public read access for images

### ✅ **Adds Functions:**
- Like/unlike counter functions
- Download counter functions
- Automatic profile creation on signup

### ✅ **Performance Optimizations:**
- Database indexes for faster queries
- Optimized for search and filtering

## Troubleshooting

### ❌ **Permission Errors**
If you see permission errors, make sure you're running the script as the project owner in Supabase dashboard.

### ❌ **Table Already Exists**
The script uses `CREATE TABLE IF NOT EXISTS` so it's safe to run multiple times.

### ❌ **Storage Bucket Issues**
If storage bucket creation fails, you can create it manually:
1. Go to Storage in Supabase dashboard
2. Create new bucket named `artwork-images`
3. Make it public

### ❌ **RLS Policy Conflicts**
The script drops existing policies before creating new ones, so conflicts should be minimal.

## Test Users

After setup, you can create test users through the signup form or manually in Supabase Auth:

**Test Credentials:**
- Email: `artist@vegart.com`
- Password: `VegArt123!`

**Or create your own:**
- Any valid email
- Password with 6+ characters
- Username will be auto-generated from email

## Next Steps

1. **Upload Test Art** - Try uploading some artwork
2. **Test Features** - Like, save, and download artworks
3. **Create Collections** - Organize artworks into collections
4. **Invite Users** - Share the app with other vegan activists!

## Support

If you encounter any issues:
1. Check the browser console for error messages
2. Verify all environment variables are set correctly
3. Ensure your Supabase project is active and not paused
4. Try refreshing the application after database setup

Happy activism! 🌱✨
