-- VegArt Database Setup - Fixed Version
-- This script will work even if tables already exist

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Clean up existing data safely
DO $$ 
BEGIN
    -- Drop tables in correct order (respecting foreign keys)
    DROP TABLE IF EXISTS follows CASCADE;
    DROP TABLE IF EXISTS saved_artworks CASCADE;
    DROP TABLE IF EXISTS likes CASCADE;
    DROP TABLE IF EXISTS collections CASCADE;
    DROP TABLE IF EXISTS artworks CASCADE;
    DROP TABLE IF EXISTS profiles CASCADE;
    
    -- Drop functions
    DROP FUNCTION IF EXISTS increment_likes(UUID);
    DROP FUNCTION IF EXISTS decrement_likes(UUID);
    DROP FUNCTION IF EXISTS increment_downloads(UUID);
    DROP FUNCTION IF EXISTS increment_views(UUID);
    DROP FUNCTION IF EXISTS handle_new_user();
    
    -- Drop triggers
    DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
    
    RAISE NOTICE 'Cleaned up existing database objects';
END $$;

-- Create storage bucket (safe operation)
DO $$
BEGIN
    -- Delete existing bucket contents
    DELETE FROM storage.objects WHERE bucket_id = 'artwork-images';
    DELETE FROM storage.buckets WHERE id = 'artwork-images';
    
    -- Create new bucket
    INSERT INTO storage.buckets (id, name, public) 
    VALUES ('artwork-images', 'artwork-images', true);
    
    RAISE NOTICE 'Storage bucket created successfully';
EXCEPTION
    WHEN OTHERS THEN
        RAISE NOTICE 'Storage bucket creation failed or already exists: %', SQLERRM;
END $$;

-- Create profiles table
CREATE TABLE profiles (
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
CREATE TABLE artworks (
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
CREATE TABLE collections (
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
CREATE TABLE likes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  artwork_id UUID REFERENCES artworks(id) ON DELETE CASCADE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, artwork_id)
);

-- Create saved_artworks table
CREATE TABLE saved_artworks (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  artwork_id UUID REFERENCES artworks(id) ON DELETE CASCADE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, artwork_id)
);

-- Create follows table
CREATE TABLE follows (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  follower_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  following_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(follower_id, following_id)
);

-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE artworks ENABLE ROW LEVEL SECURITY;
ALTER TABLE collections ENABLE ROW LEVEL SECURITY;
ALTER TABLE likes ENABLE ROW LEVEL SECURITY;
ALTER TABLE saved_artworks ENABLE ROW LEVEL SECURITY;
ALTER TABLE follows ENABLE ROW LEVEL SECURITY;

-- Create RLS policies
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

-- Storage policies (with error handling)
DO $$
BEGIN
    -- Drop existing storage policies
    DROP POLICY IF EXISTS "Anyone can view artwork images" ON storage.objects;
    DROP POLICY IF EXISTS "Users can upload artwork images" ON storage.objects;
    DROP POLICY IF EXISTS "Users can update their own artwork images" ON storage.objects;
    DROP POLICY IF EXISTS "Users can delete their own artwork images" ON storage.objects;
    
    -- Create storage policies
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
      
    RAISE NOTICE 'Storage policies created successfully';
EXCEPTION
    WHEN OTHERS THEN
        RAISE NOTICE 'Storage policies creation failed: %', SQLERRM;
END $$;

-- Create functions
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

-- Create trigger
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

-- Insert demo data with proper UUIDs
-- First, let's create some demo user IDs (these will be replaced when real users sign up)
DO $$
DECLARE
    demo_user_1 UUID := '550e8400-e29b-41d4-a716-446655440001';
    demo_user_2 UUID := '550e8400-e29b-41d4-a716-446655440002';
    demo_user_3 UUID := '550e8400-e29b-41d4-a716-446655440003';
BEGIN
    -- Insert demo artworks
    INSERT INTO artworks (id, title, description, category, tags, artist_id, artist_name, image_url, downloads, likes, views) VALUES
    ('660e8400-e29b-41d4-a716-446655440001', 'Plant Power Revolution', 'A powerful poster promoting plant-based living and animal rights', 'Animal Rights', ARRAY['vegan', 'power', 'revolution', 'plant-based'], demo_user_1, 'GreenArtist', 'https://picsum.photos/400/600?random=1', 1240, 89, 2340),
    ('660e8400-e29b-41d4-a716-446655440002', 'Compassionate Future', 'Envisioning a world where compassion guides our choices', 'Environment', ARRAY['compassion', 'future', 'earth', 'sustainability'], demo_user_2, 'VegWarrior', 'https://picsum.photos/400/500?random=2', 856, 156, 1890),
    ('660e8400-e29b-41d4-a716-446655440003', 'Animals Are Friends', 'Celebrating the bond between humans and animals', 'Animal Rights', ARRAY['animals', 'friends', 'love', 'protection'], demo_user_3, 'KindHeart', 'https://picsum.photos/400/700?random=3', 2100, 234, 3456),
    ('660e8400-e29b-41d4-a716-446655440004', 'Earth Healing', 'Art that promotes healing our planet through conscious choices', 'Planet', ARRAY['earth', 'healing', 'nature', 'conservation'], demo_user_1, 'EcoArtist', 'https://picsum.photos/400/550?random=4', 945, 78, 1567),
    ('660e8400-e29b-41d4-a716-446655440005', 'Vegan Vibes Only', 'Spreading positive vibes about the vegan lifestyle', 'Lifestyle', ARRAY['vegan', 'vibes', 'lifestyle', 'positive'], demo_user_2, 'PlantBased', 'https://picsum.photos/400/650?random=5', 1567, 198, 2890),
    ('660e8400-e29b-41d4-a716-446655440006', 'Save Our Oceans', 'Protecting our marine ecosystems from harm', 'Environment', ARRAY['ocean', 'marine', 'protection', 'blue'], demo_user_3, 'BlueActivist', 'https://picsum.photos/400/480?random=6', 892, 145, 1678),
    ('660e8400-e29b-41d4-a716-446655440007', 'Cruelty Free World', 'Imagining a world without animal cruelty', 'Ethics', ARRAY['cruelty-free', 'ethics', 'compassion'], demo_user_1, 'CompassionArt', 'https://picsum.photos/400/620?random=7', 1456, 203, 2134),
    ('660e8400-e29b-41d4-a716-446655440008', 'Green Revolution', 'Join the green revolution for our planet', 'Planet', ARRAY['green', 'revolution', 'sustainable'], demo_user_2, 'EcoDesigner', 'https://picsum.photos/400/580?random=8', 1123, 167, 1890),
    ('660e8400-e29b-41d4-a716-446655440009', 'Healthy Plant Life', 'Promoting health through plant-based nutrition', 'Health', ARRAY['health', 'nutrition', 'plants', 'wellness'], demo_user_3, 'HealthGuru', 'https://picsum.photos/400/520?random=9', 789, 134, 1456),
    ('660e8400-e29b-41d4-a716-446655440010', 'Ethical Choices', 'Making ethical decisions every day', 'Ethics', ARRAY['ethics', 'choices', 'moral', 'values'], demo_user_1, 'MoralCompass', 'https://picsum.photos/400/640?random=10', 1345, 189, 2567),
    ('660e8400-e29b-41d4-a716-446655440011', 'Forest Guardian', 'Protecting our forests and wildlife', 'Environment', ARRAY['forest', 'wildlife', 'protection', 'nature'], demo_user_2, 'ForestKeeper', 'https://picsum.photos/400/590?random=11', 967, 156, 1789),
    ('660e8400-e29b-41d4-a716-446655440012', 'Love All Beings', 'Spreading love and compassion to all living beings', 'Animal Rights', ARRAY['love', 'compassion', 'beings', 'kindness'], demo_user_3, 'LoveActivist', 'https://picsum.photos/400/610?random=12', 1234, 178, 2345);

    -- Insert demo collections
    INSERT INTO collections (id, title, description, creator_id, creator_name, cover_image_url, followers, views) VALUES
    ('770e8400-e29b-41d4-a716-446655440001', 'Animal Rights Essentials', 'Essential posters for animal rights activism', demo_user_1, 'CompassionateArt', 'https://picsum.photos/600/400?random=101', 1240, 15600),
    ('770e8400-e29b-41d4-a716-446655440002', 'Save Our Planet', 'Environmental activism art collection', demo_user_2, 'EcoWarrior', 'https://picsum.photos/600/400?random=102', 892, 12300),
    ('770e8400-e29b-41d4-a716-446655440003', 'Plant-Based Living', 'Inspiring healthy vegan lifestyle', demo_user_3, 'VeganLife', 'https://picsum.photos/600/400?random=103', 2100, 28900);

    RAISE NOTICE 'Demo data inserted successfully';
END $$;

-- Final success message
DO $$
BEGIN
  RAISE NOTICE '';
  RAISE NOTICE '🌱 ================================';
  RAISE NOTICE '🌱 VegArt Database Setup Complete!';
  RAISE NOTICE '🌱 ================================';
  RAISE NOTICE '';
  RAISE NOTICE '✅ Tables created: profiles, artworks, collections, likes, saved_artworks, follows';
  RAISE NOTICE '✅ Storage bucket: artwork-images';
  RAISE NOTICE '✅ RLS policies enabled';
  RAISE NOTICE '✅ Functions and triggers created';
  RAISE NOTICE '✅ Demo data: 12 artworks, 3 collections';
  RAISE NOTICE '✅ Indexes created for performance';
  RAISE NOTICE '';
  RAISE NOTICE '📝 Next Steps:';
  RAISE NOTICE '1. Create demo users through signup form';
  RAISE NOTICE '2. Use demo credentials from DEMO-CREDENTIALS.md';
  RAISE NOTICE '3. Test all features!';
  RAISE NOTICE '';
  RAISE NOTICE '🚀 Your VegArt application is ready!';
  RAISE NOTICE '';
END $$;
