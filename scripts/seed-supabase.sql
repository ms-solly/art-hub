-- Insert demo profiles (you'll need to create these users through Supabase Auth first)
-- This is just sample data structure

-- Sample artworks (replace with actual data after users are created)
INSERT INTO artworks (title, description, category, tags, artist_id, artist_name, image_url, downloads, likes, views) VALUES
('Plant Power Revolution', 'A powerful poster promoting plant-based living and animal rights', 'Animal Rights', ARRAY['vegan', 'power', 'revolution', 'plant-based'], '00000000-0000-0000-0000-000000000001', 'GreenArtist', 'https://picsum.photos/400/600?random=1', 1240, 89, 2340),
('Compassionate Future', 'Envisioning a world where compassion guides our choices', 'Environment', ARRAY['compassion', 'future', 'earth', 'sustainability'], '00000000-0000-0000-0000-000000000002', 'VegWarrior', 'https://picsum.photos/400/500?random=2', 856, 156, 1890),
('Animals Are Friends', 'Celebrating the bond between humans and animals', 'Animal Rights', ARRAY['animals', 'friends', 'love', 'protection'], '00000000-0000-0000-0000-000000000003', 'KindHeart', 'https://picsum.photos/400/700?random=3', 2100, 234, 3456),
('Earth Healing', 'Art that promotes healing our planet through conscious choices', 'Planet', ARRAY['earth', 'healing', 'nature', 'conservation'], '00000000-0000-0000-0000-000000000004', 'EcoArtist', 'https://picsum.photos/400/550?random=4', 945, 78, 1567),
('Vegan Vibes Only', 'Spreading positive vibes about the vegan lifestyle', 'Lifestyle', ARRAY['vegan', 'vibes', 'lifestyle', 'positive'], '00000000-0000-0000-0000-000000000005', 'PlantBased', 'https://picsum.photos/400/650?random=5', 1567, 198, 2890);
