# 🌱 Complete VegArt Setup Guide

## 🚀 Quick Start (5 Minutes)

### Step 1: Database Setup
1. Open your **Supabase Dashboard**
2. Go to **SQL Editor**
3. Copy the entire `scripts/complete-setup-with-demo.sql` file
4. Paste and click **"Run"**
5. Wait for success message

### Step 2: Create Demo Users
Choose one method:

#### Method A: Use the App (Recommended)
1. Go to your VegArt application
2. Click **"Sign In"**
3. Switch to **"Sign Up"** tab
4. Create accounts with these emails:
   - `admin@vegart.demo`
   - `artist@vegart.demo`
   - `activist@vegart.demo`
   - `designer@vegart.demo`
   - `photo@vegart.demo`
5. Use password: `VegArt2024!` for all

#### Method B: Supabase Dashboard
1. Go to **Authentication > Users**
2. Click **"Add user"**
3. Enter email and password from above
4. Set **Email Confirm** to `true`
5. Repeat for all accounts

### Step 3: Test Everything
1. Sign in with any demo account
2. Browse the gallery (12 demo artworks included!)
3. Like, save, and download artworks
4. Try uploading new art (as artist/designer)
5. Search and filter content

## 🎯 What You Get

### ✅ **Database Tables**
- `profiles` - User profiles
- `artworks` - Art pieces with metadata
- `collections` - Curated art collections
- `likes` - User likes system
- `saved_artworks` - User saves
- `follows` - User following system

### ✅ **Demo Content**
- **12 Demo Artworks** across all categories
- **3 Demo Collections** 
- **Realistic data** with likes, downloads, views
- **Beautiful placeholder images**

### ✅ **Security Setup**
- Row Level Security (RLS) enabled
- Proper user permissions
- Secure file upload policies
- Authentication triggers

### ✅ **Storage**
- `artwork-images` bucket created
- Public read access for images
- Secure upload policies

## 🔧 Features Ready to Test

### 🔐 **Authentication**
- [x] Sign up new users
- [x] Sign in with demo accounts
- [x] Sign out functionality
- [x] Automatic profile creation

### 🎨 **Gallery**
- [x] Browse artwork feed
- [x] Masonry grid layout
- [x] Category filtering
- [x] Search functionality
- [x] Like/unlike artworks
- [x] Save/unsave artworks
- [x] Download artworks

### 📤 **Upload (Artist Accounts)**
- [x] Upload new artwork
- [x] Add titles and descriptions
- [x] Select categories
- [x] Add tags
- [x] File validation

### 👥 **Social Features**
- [x] View artist profiles
- [x] Browse collections
- [x] Share artworks
- [x] Real-time like counts

## 🎭 Demo Accounts & Roles

### 👑 **Admin** (`admin@vegart.demo`)
- Full access to all features
- Can moderate content
- View analytics

### 🎨 **Artist** (`artist@vegart.demo`)
- Upload artwork
- Create collections
- Manage profile
- View upload statistics

### 🌱 **Activist** (`activist@vegart.demo`)
- Browse and discover art
- Like and save favorites
- Download for activism
- Follow artists

### 🎯 **Designer** (`designer@vegart.demo`)
- Upload design work
- Create design collections
- Professional portfolio

### 📸 **Photographer** (`photo@vegart.demo`)
- Upload photography
- Document activism events
- Share visual stories

## 🐛 Troubleshooting

### ❌ **SQL Script Errors**
\`\`\`sql
-- If you see errors, try running this first:
DROP SCHEMA public CASCADE;
CREATE SCHEMA public;
-- Then run the main script again
\`\`\`

### ❌ **Can't Sign In**
1. Verify user was created in **Authentication > Users**
2. Check email spelling exactly: `admin@vegart.demo`
3. Check password: `VegArt2024!`
4. Try refreshing the page

### ❌ **No Demo Data Showing**
1. Check if SQL script completed successfully
2. Look for success message in SQL Editor
3. Verify tables exist in **Table Editor**
4. Try refreshing the application

### ❌ **Upload Not Working**
1. Sign in as artist or designer account
2. Check file size (max 10MB)
3. Use supported formats (JPG, PNG, GIF)
4. Verify storage bucket exists

### ❌ **Images Not Loading**
1. Check internet connection
2. Images use Picsum service
3. Try different browser
4. Check browser console for errors

## 🔍 Testing Scenarios

### Scenario 1: New User Experience
1. Visit app without signing in
2. Browse gallery and try to like (should prompt login)
3. Sign up for new account
4. Like and save artworks
5. Download artwork for activism

### Scenario 2: Artist Workflow
1. Sign in as `artist@vegart.demo`
2. Upload new artwork with details
3. View your profile page
4. Check artwork statistics
5. Create a collection

### Scenario 3: Content Discovery
1. Sign in as `activist@vegart.demo`
2. Search for "animal rights"
3. Filter by different categories
4. Save favorites to collections
5. Share artwork on social media

## 📊 Database Schema

\`\`\`sql
-- Key tables and relationships
profiles (extends auth.users)
├── artworks (artist_id → profiles.id)
├── collections (creator_id → profiles.id)
├── likes (user_id → profiles.id, artwork_id → artworks.id)
├── saved_artworks (user_id → profiles.id, artwork_id → artworks.id)
└── follows (follower_id → profiles.id, following_id → profiles.id)
\`\`\`

## 🚀 Next Steps

### For Development
1. Customize the demo data
2. Add more artwork categories
3. Implement additional features
4. Style customizations

### For Production
1. Replace demo users with real accounts
2. Set up email verification
3. Configure custom domain
4. Add analytics tracking
5. Set up backup procedures

## 🆘 Need Help?

If you encounter issues:

1. **Check Browser Console** for JavaScript errors
2. **Check Supabase Logs** in your dashboard
3. **Verify Environment Variables** are set correctly
4. **Test Database Connection** in SQL Editor
5. **Clear Browser Cache** and try again

## 🌟 Success Indicators

You'll know everything is working when:

- ✅ You can sign in with demo accounts
- ✅ Gallery shows 12 demo artworks
- ✅ You can like and save artworks
- ✅ Upload works for artist accounts
- ✅ Search and filtering work
- ✅ No database warning banner appears

**Congratulations! Your VegArt platform is ready! 🎉**

---

*Made with 💚 for the vegan activism community*
