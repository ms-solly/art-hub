// Enhanced demo images with better fallbacks
export const demoImages = [
  {
    url: "https://picsum.photos/400/600?random=1",
    fallback: "https://source.unsplash.com/400x600/?nature,green",
    title: "Plant Power Revolution",
    artist: "GreenArtist",
    category: "Animal Rights",
  },
  {
    url: "https://picsum.photos/400/500?random=2",
    fallback: "https://source.unsplash.com/400x500/?plant,vegan",
    title: "Compassionate Future",
    artist: "VegWarrior",
    category: "Environment",
  },
  {
    url: "https://picsum.photos/400/700?random=3",
    fallback: "https://source.unsplash.com/400x700/?forest,nature",
    title: "Animals Are Friends",
    artist: "KindHeart",
    category: "Animal Rights",
  },
  {
    url: "https://picsum.photos/400/550?random=4",
    fallback: "https://source.unsplash.com/400x550/?earth,planet",
    title: "Earth Healing",
    artist: "EcoArtist",
    category: "Planet",
  },
  {
    url: "https://picsum.photos/400/650?random=5",
    fallback: "https://source.unsplash.com/400x650/?healthy,food",
    title: "Vegan Vibes Only",
    artist: "PlantBased",
    category: "Lifestyle",
  },
  {
    url: "https://picsum.photos/400/480?random=6",
    fallback: "https://source.unsplash.com/400x480/?ocean,water",
    title: "Save Our Oceans",
    artist: "BlueActivist",
    category: "Environment",
  },
  {
    url: "https://picsum.photos/400/620?random=7",
    fallback: "https://source.unsplash.com/400x620/?ethics,peace",
    title: "Cruelty Free World",
    artist: "CompassionArt",
    category: "Ethics",
  },
  {
    url: "https://picsum.photos/400/580?random=8",
    fallback: "https://source.unsplash.com/400x580/?green,sustainable",
    title: "Green Revolution",
    artist: "EarthLover",
    category: "Planet",
  },
]

export const getRandomImage = (index: number) => {
  const imageData = demoImages[index % demoImages.length]
  return {
    ...imageData,
    url: `https://picsum.photos/400/${500 + index * 20}?random=${index + 1}`,
    fallback: `https://source.unsplash.com/400x${500 + index * 20}/?nature,green,plant`,
  }
}

export const generateImageUrl = (id: number, width = 400, height = 500) => {
  return `https://picsum.photos/${width}/${height}?random=${id}&blur=0`
}

export const getFallbackImageUrl = (id: number, width = 400, height = 500) => {
  const themes = ["nature", "green", "plant", "forest", "earth", "ocean", "sustainable"]
  const theme = themes[id % themes.length]
  return `https://source.unsplash.com/${width}x${height}/?${theme}`
}
