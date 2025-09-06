-- Supabase Database Setup Script
-- This script sets up all necessary tables and policies for the VegArt application

-- Create profiles table (extends auth.users)
CREATE TABLE IF NOT EXISTS profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  username TEXT UNIQUE,
  full_name TEXT,
  avatar_url TEXT,
  bio TEXT,
  followers INTEGER DEFAULT 0,
  following INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create artworks table
CREATE TABLE IF NOT EXISTS artworks (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  image_url TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('Animal Rights', 'Environment', 'Health', 'Ethics', 'Lifestyle', 'Planet')),
  tags TEXT[] DEFAULT '{}',
  artist_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  artist_name TEXT NOT NULL,
  downloads INTEGER DEFAULT 0,
  likes INTEGER DEFAULT 0,
  views INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create collections table
CREATE TABLE IF NOT EXISTS collections (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  cover_image_url TEXT,
  creator_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  creator_name TEXT NOT NULL,
  artwork_ids UUID[] DEFAULT '{}',
  followers INTEGER DEFAULT 0,
  views INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create likes table
CREATE TABLE IF NOT EXISTS likes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  artwork_id UUID REFERENCES artworks(id) ON DELETE CASCADE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, artwork_id)
);

-- Create saved_artworks table
CREATE TABLE IF NOT EXISTS saved_artworks (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  artwork_id UUID REFERENCES artworks(id) ON DELETE CASCADE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, artwork_id)
);

-- Create follows table
CREATE TABLE IF NOT EXISTS follows (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  follower_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  following_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(follower_id, following_id)
);

-- Create storage bucket for artwork images
INSERT INTO storage.buckets (id, name, public) 
VALUES ('artwork-images', 'artwork-images', true)
ON CONFLICT (id) DO NOTHING;

-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE artworks ENABLE ROW LEVEL SECURITY;
ALTER TABLE collections ENABLE ROW LEVEL SECURITY;
ALTER TABLE likes ENABLE ROW LEVEL SECURITY;
ALTER TABLE saved_artworks ENABLE ROW LEVEL SECURITY;
ALTER TABLE follows ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist (to avoid conflicts)
DROP POLICY IF EXISTS "Public profiles are viewable by everyone" ON profiles;
DROP POLICY IF EXISTS "Users can insert their own profile" ON profiles;
DROP POLICY IF EXISTS "Users can update their own profile" ON profiles;
DROP POLICY IF EXISTS "Artworks are viewable by everyone" ON artworks;
DROP POLICY IF EXISTS "Users can insert their own artworks" ON artworks;
DROP POLICY IF EXISTS "Users can update their own artworks" ON artworks;
DROP POLICY IF EXISTS "Users can delete their own artworks" ON artworks;
DROP POLICY IF EXISTS "Collections are viewable by everyone" ON collections;
DROP POLICY IF EXISTS "Users can insert their own collections" ON collections;
DROP POLICY IF EXISTS "Users can update their own collections" ON collections;
DROP POLICY IF EXISTS "Users can delete their own collections" ON collections;
DROP POLICY IF EXISTS "Users can view all likes" ON likes;
DROP POLICY IF EXISTS "Users can insert their own likes" ON likes;
DROP POLICY IF EXISTS "Users can delete their own likes" ON likes;
DROP POLICY IF EXISTS "Users can view their own saved artworks" ON saved_artworks;
DROP POLICY IF EXISTS "Users can insert their own saved artworks" ON saved_artworks;
DROP POLICY IF EXISTS "Users can delete their own saved artworks" ON saved_artworks;
DROP POLICY IF EXISTS "Users can view all follows" ON follows;
DROP POLICY IF EXISTS "Users can insert their own follows" ON follows;
DROP POLICY IF EXISTS "Users can delete their own follows" ON follows;

-- Profiles policies
CREATE POLICY "Public profiles are viewable by everyone" ON profiles
  FOR SELECT USING (true);

CREATE POLICY "Users can insert their own profile" ON profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update their own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

-- Artworks policies
CREATE POLICY "Artworks are viewable by everyone" ON artworks
  FOR SELECT USING (true);

CREATE POLICY "Users can insert their own artworks" ON artworks
  FOR INSERT WITH CHECK (auth.uid() = artist_id);

CREATE POLICY "Users can update their own artworks" ON artworks
  FOR UPDATE USING (auth.uid() = artist_id);

CREATE POLICY "Users can delete their own artworks" ON artworks
  FOR DELETE USING (auth.uid() = artist_id);

-- Collections policies
CREATE POLICY "Collections are viewable by everyone" ON collections
  FOR SELECT USING (true);

CREATE POLICY "Users can insert their own collections" ON collections
  FOR INSERT WITH CHECK (auth.uid() = creator_id);

CREATE POLICY "Users can update their own collections" ON collections
  FOR UPDATE USING (auth.uid() = creator_id);

CREATE POLICY "Users can delete their own collections" ON collections
  FOR DELETE USING (auth.uid() = creator_id);

-- Likes policies
CREATE POLICY "Users can view all likes" ON likes
  FOR SELECT USING (true);

CREATE POLICY "Users can insert their own likes" ON likes
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own likes" ON likes
  FOR DELETE USING (auth.uid() = user_id);

-- Saved artworks policies
CREATE POLICY "Users can view their own saved artworks" ON saved_artworks
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own saved artworks" ON saved_artworks
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own saved artworks" ON saved_artworks
  FOR DELETE USING (auth.uid() = user_id);

-- Follows policies
CREATE POLICY "Users can view all follows" ON follows
  FOR SELECT USING (true);

CREATE POLICY "Users can insert their own follows" ON follows
  FOR INSERT WITH CHECK (auth.uid() = follower_id);

CREATE POLICY "Users can delete their own follows" ON follows
  FOR DELETE USING (auth.uid() = follower_id);

-- Storage policies (drop existing first)
DROP POLICY IF EXISTS "Anyone can view artwork images" ON storage.objects;
DROP POLICY IF EXISTS "Users can upload artwork images" ON storage.objects;
DROP POLICY IF EXISTS "Users can update their own artwork images" ON storage.objects;
DROP POLICY IF EXISTS "Users can delete their own artwork images" ON storage.objects;

CREATE POLICY "Anyone can view artwork images" ON storage.objects
  FOR SELECT USING (bucket_id = 'artwork-images');

CREATE POLICY "Users can upload artwork images" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'artwork-images' 
    AND auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "Users can update their own artwork images" ON storage.objects
  FOR UPDATE USING (
    bucket_id = 'artwork-images' 
    AND auth.uid()::text = (storage.foldername(name))[1]
  );

CREATE POLICY "Users can delete their own artwork images" ON storage.objects
  FOR DELETE USING (
    bucket_id = 'artwork-images' 
    AND auth.uid()::text = (storage.foldername(name))[1]
  );

-- Drop existing functions if they exist
DROP FUNCTION IF EXISTS increment_likes(UUID);
DROP FUNCTION IF EXISTS decrement_likes(UUID);
DROP FUNCTION IF EXISTS increment_downloads(UUID);
DROP FUNCTION IF EXISTS increment_views(UUID);
DROP FUNCTION IF EXISTS handle_new_user();

-- Functions for incrementing/decrementing counters
CREATE OR REPLACE FUNCTION increment_likes(artwork_id UUID)
RETURNS void AS $$
BEGIN
  UPDATE artworks SET likes = likes + 1 WHERE id = artwork_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE FUNCTION decrement_likes(artwork_id UUID)
RETURNS void AS $$
BEGIN
  UPDATE artworks SET likes = GREATEST(likes - 1, 0) WHERE id = artwork_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE FUNCTION increment_downloads(artwork_id UUID)
RETURNS void AS $$
BEGIN
  UPDATE artworks SET downloads = downloads + 1 WHERE id = artwork_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE FUNCTION increment_views(artwork_id UUID)
RETURNS void AS $$
BEGIN
  UPDATE artworks SET views = views + 1 WHERE id = artwork_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to handle new user signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO profiles (id, username, full_name, avatar_url)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'username', split_part(NEW.email, '@', 1)),
    COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
    NEW.raw_user_meta_data->>'avatar_url'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Drop existing trigger if it exists
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

-- Trigger for new user signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_artworks_category ON artworks(category);
CREATE INDEX IF NOT EXISTS idx_artworks_artist_id ON artworks(artist_id);
CREATE INDEX IF NOT EXISTS idx_artworks_created_at ON artworks(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_likes_user_id ON likes(user_id);
CREATE INDEX IF NOT EXISTS idx_likes_artwork_id ON likes(artwork_id);
CREATE INDEX IF NOT EXISTS idx_profiles_username ON profiles(username);

-- Insert some sample data (optional)
-- You can uncomment this section if you want some initial data

/*
-- Sample profiles (these will be created automatically when users sign up)
-- Sample artworks (replace with actual user IDs after users are created)
INSERT INTO artworks (title, description, category, tags, artist_id, artist_name, image_url, downloads, likes, views) VALUES
('Plant Power Revolution', 'A powerful poster promoting plant-based living and animal rights', 'Animal Rights', ARRAY['vegan', 'power', 'revolution', 'plant-based'], '00000000-0000-0000-0000-000000000001', 'Green Artist', 'https://picsum.photos/400/600?random=1', 1240, 89, 2340),
('Compassionate Future', 'Envisioning a world where compassion guides our choices', 'Environment', ARRAY['compassion', 'future', 'earth', 'sustainability'], '00000000-0000-0000-0000-000000000002', 'Veg Warrior', 'https://picsum.photos/400/500?random=2', 856, 156, 1890),
('Animals Are Friends', 'Celebrating the bond between humans and animals', 'Animal Rights', ARRAY['animals', 'friends', 'love', 'protection'], '00000000-0000-0000-0000-000000000003', 'Kind Heart', 'https://picsum.photos/400/700?random=3', 2100, 234, 3456),
('Earth Healing', 'Art that promotes healing our planet through conscious choices', 'Planet', ARRAY['earth', 'healing', 'nature', 'conservation'], '00000000-0000-0000-0000-000000000004', 'Eco Artist', 'https://picsum.photos/400/550?random=4', 945, 78, 1567),
('Vegan Vibes Only', 'Spreading positive vibes about the vegan lifestyle', 'Lifestyle', ARRAY['vegan', 'vibes', 'lifestyle', 'positive'], '00000000-0000-0000-0000-000000000005', 'Plant Based', 'https://picsum.photos/400/650?random=5', 1567, 198, 2890);
*/

-- Success message
DO $$
BEGIN
  RAISE NOTICE 'VegArt database setup completed successfully! 🌱';
  RAISE NOTICE 'Tables created: profiles, artworks, collections, likes, saved_artworks, follows';
  RAISE NOTICE 'Storage bucket created: artwork-images';
  RAISE NOTICE 'RLS policies enabled for all tables';
  RAISE NOTICE 'Functions created for like/download counters';
  RAISE NOTICE 'Trigger created for automatic profile creation';
  RAISE NOTICE 'You can now use the VegArt application!';
END $$;
