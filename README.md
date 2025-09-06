# VegArt - Vegan Activism Art Gallery

A beautiful, modern web application for sharing and discovering vegan activism art.

## Features

- 🎨 **Beautiful Gallery** - Masonry layout with stunning visuals
- 🔍 **Smart Search** - Find art by title, artist, or tags
- 📱 **Responsive Design** - Works perfectly on all devices
- 💾 **PocketBase Integration** - Real-time database with file storage
- 🎯 **Category Filtering** - Filter by activism type
- ❤️ **Social Features** - Like, save, and share artwork
- 📥 **Download System** - High-quality downloads for printing
- 👥 **User Profiles** - Artist profiles and collections

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: PocketBase (SQLite database)
- **UI Components**: Radix UI, Lucide Icons
- **Styling**: Tailwind CSS with custom animations

## Getting Started

### Prerequisites

- Node.js 18+ 
- PocketBase binary

### Installation

1. **Clone the repository**
   \`\`\`bash
   git clone <your-repo-url>
   cd vegan-art-gallery
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Set up PocketBase**
   
   Download PocketBase from [https://pocketbase.io/docs/](https://pocketbase.io/docs/)
   
   \`\`\`bash
   # Extract PocketBase binary to your project root
   ./pocketbase serve
   \`\`\`
   
   This will start PocketBase on `http://127.0.0.1:8090`

4. **Create Admin Account**
   
   Visit `http://127.0.0.1:8090/_/` and create an admin account

5. **Set up Database Collections**
   
   \`\`\`bash
   npm run setup-db
   \`\`\`

6. **Seed Demo Data (Optional)**
   
   \`\`\`bash
   npm run seed-db
   \`\`\`

7. **Set Environment Variables**
   
   Create `.env.local`:
   \`\`\`env
   NEXT_PUBLIC_POCKETBASE_URL=http://127.0.0.1:8090
   \`\`\`

8. **Start Development Server**
   
   \`\`\`bash
   npm run dev
   \`\`\`

Visit `http://localhost:3000` to see your application!

## Database Schema

### Collections

- **users** (auth collection)
  - name, avatar, bio, followers, following

- **artworks** (base collection)  
  - title, description, image, category, tags, artist, downloads, likes, views

- **collections** (base collection)
  - title, description, cover_image, creator, artworks, followers, views

- **likes** (base collection)
  - user, artwork (for tracking user likes)

## API Usage

The app uses PocketBase's JavaScript SDK for all database operations:

\`\`\`javascript
import { pb } from '@/lib/pocketbase'

// Fetch artworks
const artworks = await pb.collection('artworks').getList(1, 20)

// Create new artwork
const artwork = await pb.collection('artworks').create(data)

// Update likes
await pb.collection('artworks').update(id, { likes: newCount })
\`\`\`

## Deployment

### PocketBase Deployment

1. Deploy PocketBase to your preferred hosting service
2. Update `NEXT_PUBLIC_POCKETBASE_URL` in your environment variables

### Frontend Deployment

Deploy to Vercel, Netlify, or any other hosting service that supports Next.js.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - feel free to use this project for your own vegan activism initiatives!

## Support

If you find this project helpful for spreading vegan awareness, consider:
- ⭐ Starring the repository
- 🐛 Reporting bugs
- 💡 Suggesting new features
- 🤝 Contributing code

Together we can make the world more compassionate! 🌱💚
