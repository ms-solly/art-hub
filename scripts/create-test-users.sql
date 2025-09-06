-- Test user credentials for development
-- After running the setup script, you can use these credentials to test the application

-- Test User 1: Artist
-- Email: artist@vegart.com
-- Password: VegArt123!
-- Username: greenartist
-- Full Name: Green Artist

-- Test User 2: Activist  
-- Email: activist@vegart.com
-- Password: VegArt123!
-- Username: vegwarrior
-- Full Name: Veg Warrior

-- Test User 3: Designer
-- Email: designer@vegart.com  
-- Password: VegArt123!
-- Username: ecodesigner
-- Full Name: Eco Designer

-- Test User 4: Photographer
-- Email: photo@vegart.com
-- Password: VegArt123!
-- Username: naturephoto
-- Full Name: Nature Photographer

-- Test User 5: Admin
-- Email: admin@vegart.com
-- Password: VegArt123!
-- Username: vegartadmin
-- Full Name: VegArt Admin

-- Note: These users need to be created through the Supabase Auth interface or signup form
-- The passwords meet Supabase's default requirements:
-- - At least 6 characters
-- - Contains uppercase and lowercase letters
-- - Contains numbers
-- - Contains special characters

-- After creating these users, you can insert sample artworks for them:

INSERT INTO artworks (title, description, category, tags, artist_id, artist_name, image_url, downloads, likes, views) VALUES
-- Sample artworks (replace artist_id with actual UUIDs after user creation)
('Plant Power Revolution', 'A powerful poster promoting plant-based living and animal rights', 'Animal Rights', ARRAY['vegan', 'power', 'revolution', 'plant-based'], 'USER_UUID_1', 'Green Artist', 'https://picsum.photos/400/600?random=1', 1240, 89, 2340),
('Compassionate Future', 'Envisioning a world where compassion guides our choices', 'Environment', ARRAY['compassion', 'future', 'earth', 'sustainability'], 'USER_UUID_2', 'Veg Warrior', 'https://picsum.photos/400/500?random=2', 856, 156, 1890),
('Animals Are Friends', 'Celebrating the bond between humans and animals', 'Animal Rights', ARRAY['animals', 'friends', 'love', 'protection'], 'USER_UUID_1', 'Green Artist', 'https://picsum.photos/400/700?random=3', 2100, 234, 3456),
('Earth Healing', 'Art that promotes healing our planet through conscious choices', 'Planet', ARRAY['earth', 'healing', 'nature', 'conservation'], 'USER_UUID_3', 'Eco Designer', 'https://picsum.photos/400/550?random=4', 945, 78, 1567),
('Vegan Vibes Only', 'Spreading positive vibes about the vegan lifestyle', 'Lifestyle', ARRAY['vegan', 'vibes', 'lifestyle', 'positive'], 'USER_UUID_2', 'Veg Warrior', 'https://picsum.photos/400/650?random=5', 1567, 198, 2890),
('Ocean Guardian', 'Protecting our marine ecosystems from harm', 'Environment', ARRAY['ocean', 'marine', 'protection', 'blue'], 'USER_UUID_4', 'Nature Photographer', 'https://picsum.photos/400/480?random=6', 892, 145, 1678),
('Cruelty Free World', 'Imagining a world without animal cruelty', 'Ethics', ARRAY['cruelty-free', 'ethics', 'compassion'], 'USER_UUID_1', 'Green Artist', 'https://picsum.photos/400/620?random=7', 1456, 203, 2134),
('Green Revolution', 'Join the green revolution for our planet', 'Planet', ARRAY['green', 'revolution', 'sustainable'], 'USER_UUID_3', 'Eco Designer', 'https://picsum.photos/400/580?random=8', 1123, 167, 1890);
