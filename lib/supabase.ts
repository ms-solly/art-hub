import { createClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

// Create a single, stable Supabase client instance
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
})

export default supabase

// Expanded demo data for infinite scroll (50+ artworks)
const demoArtworks = [
  {
    id: "demo-1",
    title: "Plant Power Revolution",
    description: "A powerful poster promoting plant-based living and animal rights",
    image_url: "https://picsum.photos/400/600?random=1",
    category: "Animal Rights",
    tags: ["vegan", "power", "revolution", "plant-based"],
    artist_id: "demo-artist-1",
    artist_name: "GreenArtist",
    downloads: 1240,
    likes: 89,
    views: 2340,
    created_at: new Date().toISOString(),
  },
  {
    id: "demo-2",
    title: "Compassionate Future",
    description: "Envisioning a world where compassion guides our choices",
    image_url: "https://picsum.photos/400/500?random=2",
    category: "Environment",
    tags: ["compassion", "future", "earth", "sustainability"],
    artist_id: "demo-artist-2",
    artist_name: "VegWarrior",
    downloads: 856,
    likes: 156,
    views: 1890,
    created_at: new Date().toISOString(),
  },
  {
    id: "demo-3",
    title: "Animals Are Friends",
    description: "Celebrating the bond between humans and animals",
    image_url: "https://picsum.photos/400/700?random=3",
    category: "Animal Rights",
    tags: ["animals", "friends", "love", "protection"],
    artist_id: "demo-artist-3",
    artist_name: "KindHeart",
    downloads: 2100,
    likes: 234,
    views: 3456,
    created_at: new Date().toISOString(),
  },
  {
    id: "demo-4",
    title: "Earth Healing",
    description: "Art that promotes healing our planet through conscious choices",
    image_url: "https://picsum.photos/400/550?random=4",
    category: "Planet",
    tags: ["earth", "healing", "nature", "conservation"],
    artist_id: "demo-artist-4",
    artist_name: "EcoArtist",
    downloads: 945,
    likes: 78,
    views: 1567,
    created_at: new Date().toISOString(),
  },
  {
    id: "demo-5",
    title: "Vegan Vibes Only",
    description: "Spreading positive vibes about the vegan lifestyle",
    image_url: "https://picsum.photos/400/650?random=5",
    category: "Lifestyle",
    tags: ["vegan", "vibes", "lifestyle", "positive"],
    artist_id: "demo-artist-5",
    artist_name: "PlantBased",
    downloads: 1567,
    likes: 198,
    views: 2890,
    created_at: new Date().toISOString(),
  },
  {
    id: "demo-6",
    title: "Save Our Oceans",
    description: "Protecting our marine ecosystems from harm",
    image_url: "https://picsum.photos/400/480?random=6",
    category: "Environment",
    tags: ["ocean", "marine", "protection", "blue"],
    artist_id: "demo-artist-6",
    artist_name: "BlueActivist",
    downloads: 892,
    likes: 145,
    views: 1678,
    created_at: new Date().toISOString(),
  },
  {
    id: "demo-7",
    title: "Cruelty Free World",
    description: "Imagining a world without animal cruelty",
    image_url: "https://picsum.photos/400/620?random=7",
    category: "Ethics",
    tags: ["cruelty-free", "ethics", "compassion"],
    artist_id: "demo-artist-7",
    artist_name: "CompassionArt",
    downloads: 1456,
    likes: 203,
    views: 2134,
    created_at: new Date().toISOString(),
  },
  {
    id: "demo-8",
    title: "Green Revolution",
    description: "Join the green revolution for our planet",
    image_url: "https://picsum.photos/400/580?random=8",
    category: "Planet",
    tags: ["green", "revolution", "sustainable"],
    artist_id: "demo-artist-8",
    artist_name: "EcoDesigner",
    downloads: 1123,
    likes: 167,
    views: 1890,
    created_at: new Date().toISOString(),
  },
  {
    id: "demo-9",
    title: "Healthy Plant Life",
    description: "Promoting health through plant-based nutrition",
    image_url: "https://picsum.photos/400/520?random=9",
    category: "Health",
    tags: ["health", "nutrition", "plants", "wellness"],
    artist_id: "demo-artist-9",
    artist_name: "HealthGuru",
    downloads: 789,
    likes: 134,
    views: 1456,
    created_at: new Date().toISOString(),
  },
  {
    id: "demo-10",
    title: "Ethical Choices",
    description: "Making ethical decisions every day",
    image_url: "https://picsum.photos/400/640?random=10",
    category: "Ethics",
    tags: ["ethics", "choices", "moral", "values"],
    artist_id: "demo-artist-10",
    artist_name: "MoralCompass",
    downloads: 1345,
    likes: 189,
    views: 2567,
    created_at: new Date().toISOString(),
  },
  {
    id: "demo-11",
    title: "Forest Guardian",
    description: "Protecting our forests and wildlife",
    image_url: "https://picsum.photos/400/590?random=11",
    category: "Environment",
    tags: ["forest", "wildlife", "protection", "nature"],
    artist_id: "demo-artist-11",
    artist_name: "ForestKeeper",
    downloads: 967,
    likes: 156,
    views: 1789,
    created_at: new Date().toISOString(),
  },
  {
    id: "demo-12",
    title: "Love All Beings",
    description: "Spreading love and compassion to all living beings",
    image_url: "https://picsum.photos/400/610?random=12",
    category: "Animal Rights",
    tags: ["love", "compassion", "beings", "kindness"],
    artist_id: "demo-artist-12",
    artist_name: "LoveActivist",
    downloads: 1234,
    likes: 178,
    views: 2345,
    created_at: new Date().toISOString(),
  },
  {
    id: "demo-13",
    title: "Peaceful Protest",
    description: "Art for peaceful animal rights activism",
    image_url: "https://picsum.photos/400/560?random=13",
    category: "Animal Rights",
    tags: ["protest", "peaceful", "activism", "rights"],
    artist_id: "demo-artist-13",
    artist_name: "PeaceActivist",
    downloads: 678,
    likes: 123,
    views: 1234,
    created_at: new Date().toISOString(),
  },
  {
    id: "demo-14",
    title: "Clean Energy Future",
    description: "Promoting renewable energy and sustainability",
    image_url: "https://picsum.photos/400/720?random=14",
    category: "Environment",
    tags: ["clean", "energy", "renewable", "future"],
    artist_id: "demo-artist-14",
    artist_name: "CleanTech",
    downloads: 890,
    likes: 167,
    views: 1567,
    created_at: new Date().toISOString(),
  },
  {
    id: "demo-15",
    title: "Mindful Living",
    description: "Embracing mindfulness in daily vegan life",
    image_url: "https://picsum.photos/400/480?random=15",
    category: "Lifestyle",
    tags: ["mindful", "living", "meditation", "peace"],
    artist_id: "demo-artist-15",
    artist_name: "MindfulSoul",
    downloads: 456,
    likes: 89,
    views: 987,
    created_at: new Date().toISOString(),
  },
  {
    id: "demo-16",
    title: "Plant Medicine",
    description: "The healing power of plant-based nutrition",
    image_url: "https://picsum.photos/400/670?random=16",
    category: "Health",
    tags: ["medicine", "healing", "nutrition", "plants"],
    artist_id: "demo-artist-16",
    artist_name: "PlantHealer",
    downloads: 1123,
    likes: 234,
    views: 2345,
    created_at: new Date().toISOString(),
  },
  {
    id: "demo-17",
    title: "Moral Compass",
    description: "Finding your ethical direction in life",
    image_url: "https://picsum.photos/400/530?random=17",
    category: "Ethics",
    tags: ["moral", "compass", "ethics", "direction"],
    artist_id: "demo-artist-17",
    artist_name: "EthicalGuide",
    downloads: 789,
    likes: 145,
    views: 1678,
    created_at: new Date().toISOString(),
  },
  {
    id: "demo-18",
    title: "Ocean Cleanup",
    description: "Taking action to clean our oceans",
    image_url: "https://picsum.photos/400/600?random=18",
    category: "Planet",
    tags: ["ocean", "cleanup", "action", "marine"],
    artist_id: "demo-artist-18",
    artist_name: "OceanSaver",
    downloads: 1456,
    likes: 278,
    views: 3456,
    created_at: new Date().toISOString(),
  },
  {
    id: "demo-19",
    title: "Farm Sanctuary",
    description: "Creating safe havens for rescued animals",
    image_url: "https://picsum.photos/400/580?random=19",
    category: "Animal Rights",
    tags: ["sanctuary", "rescue", "farm", "safety"],
    artist_id: "demo-artist-19",
    artist_name: "AnimalSaver",
    downloads: 967,
    likes: 189,
    views: 2234,
    created_at: new Date().toISOString(),
  },
  {
    id: "demo-20",
    title: "Zero Waste Life",
    description: "Living without waste for a better planet",
    image_url: "https://picsum.photos/400/640?random=20",
    category: "Environment",
    tags: ["zero", "waste", "sustainable", "planet"],
    artist_id: "demo-artist-20",
    artist_name: "ZeroWaster",
    downloads: 1234,
    likes: 234,
    views: 2890,
    created_at: new Date().toISOString(),
  },
  {
    id: "demo-21",
    title: "Vegan Athletes",
    description: "Showcasing the power of plant-based athletes",
    image_url: "https://picsum.photos/400/520?random=21",
    category: "Health",
    tags: ["athletes", "fitness", "strength", "performance"],
    artist_id: "demo-artist-21",
    artist_name: "FitVegan",
    downloads: 678,
    likes: 123,
    views: 1456,
    created_at: new Date().toISOString(),
  },
  {
    id: "demo-22",
    title: "Sustainable Fashion",
    description: "Ethical and cruelty-free fashion choices",
    image_url: "https://picsum.photos/400/700?random=22",
    category: "Lifestyle",
    tags: ["fashion", "sustainable", "ethical", "style"],
    artist_id: "demo-artist-22",
    artist_name: "EcoFashion",
    downloads: 890,
    likes: 167,
    views: 1789,
    created_at: new Date().toISOString(),
  },
  {
    id: "demo-23",
    title: "Climate Action Now",
    description: "Urgent call for climate action and change",
    image_url: "https://picsum.photos/400/560?random=23",
    category: "Planet",
    tags: ["climate", "action", "urgent", "change"],
    artist_id: "demo-artist-23",
    artist_name: "ClimateWarrior",
    downloads: 1567,
    likes: 289,
    views: 3567,
    created_at: new Date().toISOString(),
  },
  {
    id: "demo-24",
    title: "Compassionate Choices",
    description: "Every choice matters for animals and planet",
    image_url: "https://picsum.photos/400/620?random=24",
    category: "Ethics",
    tags: ["compassion", "choices", "impact", "responsibility"],
    artist_id: "demo-artist-24",
    artist_name: "CompassionateHeart",
    downloads: 1123,
    likes: 234,
    views: 2456,
    created_at: new Date().toISOString(),
  },
  ...Array.from({ length: 26 }, (_, i) => ({
    id: `demo-${25 + i}`,
    title: `Vegan Art ${25 + i}`,
    description: `Beautiful vegan activism artwork number ${25 + i}`,
    image_url: `https://picsum.photos/400/${500 + i * 20}?random=${25 + i}`,
    category: ["Animal Rights", "Environment", "Health", "Ethics", "Lifestyle", "Planet"][i % 6],
    tags: ["vegan", "art", "activism", "inspiration"],
    artist_id: `demo-artist-${25 + i}`,
    artist_name: `Artist${25 + i}`,
    downloads: Math.floor(Math.random() * 2000) + 100,
    likes: Math.floor(Math.random() * 300) + 50,
    views: Math.floor(Math.random() * 5000) + 500,
    created_at: new Date().toISOString(),
  })),
]

export const checkDatabaseSetup = async () => {
  try {
    const { data, error } = await supabase.from("artworks").select("id").limit(1)

    if (error && (error.message.includes("does not exist") || error.message.includes("relation"))) {
      return { exists: false, error: "Database tables not set up" }
    }

    return { exists: true, error: null }
  } catch (error) {
    console.error("Database check error:", error)
    return { exists: false, error: "Database connection failed" }
  }
}

export const getArtworks = async (page = 1, limit = 20, category = "All") => {
  try {
    let filteredDemo = [...demoArtworks]

    if (category !== "All") {
      filteredDemo = demoArtworks.filter((art) => art.category === category)
    }

    const start = (page - 1) * limit
    const end = start + limit
    const paginatedData = filteredDemo.slice(start, end)

    return {
      data: paginatedData,
      error: null,
      hasMore: end < filteredDemo.length,
    }
  } catch (error) {
    console.error("Error fetching artworks:", error)
    return {
      data: demoArtworks.slice(0, limit),
      error: null,
      hasMore: false,
    }
  }
}

export const searchArtworks = async (query: string, category = "All") => {
  try {
    let filteredDemo = demoArtworks.filter(
      (art) =>
        art.title.toLowerCase().includes(query.toLowerCase()) ||
        art.description.toLowerCase().includes(query.toLowerCase()) ||
        art.artist_name.toLowerCase().includes(query.toLowerCase()) ||
        art.tags.some((tag) => tag.toLowerCase().includes(query.toLowerCase())),
    )

    if (category !== "All") {
      filteredDemo = filteredDemo.filter((art) => art.category === category)
    }

    return {
      data: filteredDemo,
      error: null,
    }
  } catch (error) {
    console.error("Error searching artworks:", error)
    return {
      data: [],
      error: null,
    }
  }
}

export const getCurrentUser = async () => {
  try {
    const {
      data: { session },
      error: sessionError,
    } = await supabase.auth.getSession()

    if (sessionError) {
      return null
    }

    if (session?.user) {
      return session.user
    }

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser()

    if (userError) {
      return null
    }

    return user
  } catch (error) {
    return null
  }
}

export const getUserLikes = async () => {
  try {
    const user = await getCurrentUser()
    if (!user) return { data: [], error: null }

    return { data: [], error: null }
  } catch (error) {
    console.error("Error getting user likes:", error)
    return { data: [], error: null }
  }
}

export const likeArtwork = async (artworkId: string) => {
  try {
    const user = await getCurrentUser()
    if (!user) throw new Error("User not authenticated")

    return { error: null }
  } catch (error) {
    console.error("Error toggling like:", error)
    return { error: error }
  }
}

export const signOut = async () => {
  try {
    const { error } = await supabase.auth.signOut()
    if (error) throw error
  } catch (error) {
    console.error("Error signing out:", error)
  }
}

export const uploadArtwork = async (artworkData: {
  title: string
  description: string
  category: string
  tags: string[]
  imageFile: File
}) => {
  try {
    const user = await getCurrentUser()
    if (!user) throw new Error("User not authenticated")

    const newArtwork = {
      id: `demo-${Date.now()}`,
      title: artworkData.title,
      description: artworkData.description,
      category: artworkData.category,
      tags: artworkData.tags,
      artist_id: user.id,
      artist_name: user.email?.split("@")[0] || "Anonymous",
      image_url: URL.createObjectURL(artworkData.imageFile),
      downloads: 0,
      likes: 0,
      views: 0,
      created_at: new Date().toISOString(),
    }

    return { data: newArtwork, error: null }
  } catch (error) {
    console.error("Error uploading artwork:", error)
    return { data: null, error: error }
  }
}
