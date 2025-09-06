# 🌱 VegArt Demo Credentials & Setup

## 🔐 Demo User Accounts

### 👑 **Admin Account**
- **Email:** `admin@vegart.demo`
- **Password:** `VegArt2024!`
- **Role:** Administrator
- **Features:** Full access, moderation, analytics

### 🎨 **Artist Account**
- **Email:** `artist@vegart.demo`
- **Password:** `VegArt2024!`
- **Role:** Artist/Creator
- **Features:** Upload art, create collections, manage profile

### 🌱 **Activist Account**
- **Email:** `activist@vegart.demo`
- **Password:** `VegArt2024!`
- **Role:** Activist/User
- **Features:** Like, save, follow, comment on artworks

### 🎯 **Designer Account**
- **Email:** `designer@vegart.demo`
- **Password:** `VegArt2024!`
- **Role:** Designer/Creator
- **Features:** Upload designs, create collections

### 📸 **Photographer Account**
- **Email:** `photo@vegart.demo`
- **Password:** `VegArt2024!`
- **Role:** Photographer
- **Features:** Upload photos, document activism

## 🚀 Quick Setup Instructions

### Step 1: Run Database Setup
1. Go to your Supabase project dashboard
2. Navigate to **SQL Editor**
3. Copy and paste the entire `scripts/complete-setup-with-demo.sql`
4. Click **"Run"** to execute

### Step 2: Create Demo Users
You have two options:

#### Option A: Use Signup Form (Recommended)
1. Go to your VegArt application
2. Click **"Sign In"** button
3. Switch to **"Sign Up"** tab
4. Create accounts using the demo emails above
5. Use the passwords provided

#### Option B: Create via Supabase Dashboard
1. Go to **Authentication > Users** in Supabase
2. Click **"Add user"**
3. Enter email and password from above
4. Set **Email Confirm** to `true`
5. Click **"Create user"**
6. Repeat for all demo accounts

### Step 3: Test Features
- ✅ Sign in with demo accounts
- ✅ Browse artwork gallery
- ✅ Like and save artworks
- ✅ Upload new artwork (as artist/designer)
- ✅ Search and filter
- ✅ View trending content

## 📊 Demo Data Included

### 🎨 **12 Demo Artworks**
- Various categories: Animal Rights, Environment, Health, Ethics, Lifestyle, Planet
- Different artists and styles
- Realistic download/like counts
- High-quality placeholder images

### 📚 **3 Demo Collections**
- "Animal Rights Essentials"
- "Save Our Planet" 
- "Plant-Based Living"

### 🏷️ **Categories Available**
- Animal Rights
- Environment
- Health
- Ethics
- Lifestyle
- Planet

## 🔧 Troubleshooting

### ❌ **Can't Sign In?**
1. Make sure you created the user accounts first
2. Check email/password spelling
3. Verify email confirmation is enabled
4. Try refreshing the page

### ❌ **Database Errors?**
1. Ensure the SQL script ran completely
2. Check for any error messages in SQL Editor
3. Verify all tables were created
4. Try running the script again

### ❌ **Images Not Loading?**
1. Check your internet connection
2. Images use Picsum service (placeholder images)
3. Try refreshing the page
4. Images should load automatically

### ❌ **Upload Not Working?**
1. Make sure you're signed in as artist/designer
2. Check file size (max 10MB)
3. Use supported formats (JPG, PNG, GIF)
4. Verify storage bucket was created

## 🎯 Testing Checklist

### Authentication
- [ ] Sign up new account
- [ ] Sign in with demo credentials
- [ ] Sign out functionality
- [ ] Profile creation

### Gallery Features
- [ ] View artwork feed
- [ ] Search artworks
- [ ] Filter by category
- [ ] Like/unlike artworks
- [ ] Save/unsave artworks
- [ ] Download artworks

### Upload Features (Artist accounts)
- [ ] Upload new artwork
- [ ] Add title and description
- [ ] Select categories
- [ ] Add tags
- [ ] View uploaded art in profile

### Social Features
- [ ] View artist profiles
- [ ] Browse collections
- [ ] Share artworks
- [ ] Follow artists (if implemented)

## 🌟 Demo Scenarios

### Scenario 1: New Visitor
1. Browse gallery without signing in
2. Try to like artwork (should prompt to sign in)
3. Sign up for new account
4. Like and save artworks

### Scenario 2: Artist Workflow
1. Sign in as `artist@vegart.demo`
2. Upload new artwork
3. View your profile
4. Check artwork statistics

### Scenario 3: Activist Engagement
1. Sign in as `activist@vegart.demo`
2. Search for "animal rights" artworks
3. Like and save favorites
4. Download for activism use

## 🔒 Security Notes

⚠️ **Important:** These are demo credentials for testing only!

- Don't use in production
- Change passwords for real deployment
- Enable email verification for production
- Set up proper user roles and permissions
- Use environment variables for sensitive data

## 🆘 Need Help?

If you encounter issues:
1. Check browser console for errors
2. Verify Supabase project is active
3. Ensure environment variables are set
4. Try clearing browser cache
5. Check network connectivity

Happy testing! 🌱✨

---

**Made with 💚 for the vegan community**
