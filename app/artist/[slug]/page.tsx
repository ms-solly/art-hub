"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, Download, Share2, ArrowLeft, User, UserPlus, Eye } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function ArtistPage({ params }: { params: { slug: string } }) {
  const [isFollowing, setIsFollowing] = useState(false)
  const [likedPosts, setLikedPosts] = useState<number[]>([])

  const toggleLike = (id: number) => {
    setLikedPosts((prev) => (prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]))
  }

  const artistName = params.slug.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())

  const artistData = {
    name: artistName,
    bio: "Passionate vegan activist creating powerful visual content to inspire change and promote compassion for all living beings.",
    uploads: 28,
    downloads: 12400,
    likes: 1890,
    followers: 567,
    following: 89,
    joinDate: "March 2023",
  }

  const artistArt = [
    { id: 1, title: "Compassionate World", category: "Animal Rights", downloads: 1240, likes: 89 },
    { id: 2, title: "Green Future", category: "Environment", downloads: 856, likes: 156 },
    { id: 3, title: "Plant Power", category: "Health", downloads: 2100, likes: 234 },
    { id: 4, title: "Save Earth", category: "Planet", downloads: 945, likes: 78 },
    { id: 5, title: "Ethical Living", category: "Ethics", downloads: 1567, likes: 198 },
    { id: 6, title: "Ocean Life", category: "Environment", downloads: 1890, likes: 267 },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-2000"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-r from-pink-400 to-rose-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-4000"></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-50 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white/10 backdrop-blur-md rounded-full px-8 py-4 border border-white/20">
            <div className="flex items-center justify-between">
              <Link href="/" className="flex items-center space-x-3">
                <Button variant="ghost" className="text-white hover:bg-white/20 rounded-full p-2">
                  <ArrowLeft className="w-5 h-5" />
                </Button>
                <span className="text-xl font-bold text-white">Back to Gallery</span>
              </Link>

              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-indigo-400 via-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-white">Artist Profile</span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="relative z-30 px-6 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Artist Header */}
          <Card className="bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl mb-8">
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-8">
                <div className="w-32 h-32 bg-gradient-to-br from-indigo-400 to-pink-500 rounded-full flex items-center justify-center shadow-2xl">
                  <User className="w-16 h-16 text-white" />
                </div>

                <div className="flex-1 text-center md:text-left">
                  <h1 className="text-4xl font-bold text-white mb-2">{artistData.name}</h1>
                  <p className="text-white/70 text-lg mb-4">{artistData.bio}</p>
                  <p className="text-white/60 mb-6">Member since {artistData.joinDate}</p>

                  <div className="flex flex-wrap justify-center md:justify-start gap-6 mb-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-white">{artistData.uploads}</div>
                      <div className="text-white/60 text-sm">Uploads</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-white">{artistData.downloads.toLocaleString()}</div>
                      <div className="text-white/60 text-sm">Downloads</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-white">{artistData.likes.toLocaleString()}</div>
                      <div className="text-white/60 text-sm">Likes</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-white">{artistData.followers}</div>
                      <div className="text-white/60 text-sm">Followers</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-white">{artistData.following}</div>
                      <div className="text-white/60 text-sm">Following</div>
                    </div>
                  </div>

                  <div className="flex flex-wrap justify-center md:justify-start gap-3">
                    <Button
                      className={`rounded-full px-6 transition-all duration-300 ${
                        isFollowing
                          ? "bg-white/20 text-white border border-white/30"
                          : "bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white"
                      }`}
                      onClick={() => setIsFollowing(!isFollowing)}
                    >
                      <UserPlus className="w-4 h-4 mr-2" />
                      {isFollowing ? "Following" : "Follow"}
                    </Button>
                    <Button
                      variant="outline"
                      className="border-white/30 text-white hover:bg-white/20 rounded-full px-6 bg-transparent"
                    >
                      <Share2 className="w-4 h-4 mr-2" />
                      Share Profile
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Artist's Artwork */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-white mb-6 text-center">
              Artwork by{" "}
              <span className="bg-gradient-to-r from-indigo-400 to-pink-400 bg-clip-text text-transparent">
                {artistData.name}
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {artistArt.map((art, index) => (
              <Card
                key={art.id}
                className="group hover:scale-105 transition-all duration-500 border-0 overflow-hidden shadow-2xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md border border-white/20"
              >
                <CardContent className="p-0">
                  <div className="relative">
                    <div className="aspect-square relative overflow-hidden">
                      <Image
                        src={`/placeholder.svg?height=300&width=300&text=${encodeURIComponent(art.title)}`}
                        alt={art.title}
                        width={300}
                        height={300}
                        className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700"
                      />

                      {/* Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300">
                        <div className="absolute bottom-4 left-4 right-4">
                          <h3 className="text-white font-bold text-lg mb-2">{art.title}</h3>
                          <div className="flex items-center justify-between">
                            <div className="flex space-x-2">
                              <Button
                                size="sm"
                                variant="ghost"
                                className="text-white hover:bg-white/20 p-2 rounded-full"
                                onClick={() => toggleLike(art.id)}
                              >
                                <Heart
                                  className={`w-4 h-4 ${likedPosts.includes(art.id) ? "fill-red-500 text-red-500" : ""}`}
                                />
                              </Button>
                              <Button
                                size="sm"
                                variant="ghost"
                                className="text-white hover:bg-white/20 p-2 rounded-full"
                              >
                                <Share2 className="w-4 h-4" />
                              </Button>
                            </div>
                            <Button
                              size="sm"
                              className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white rounded-full px-4"
                            >
                              <Download className="w-4 h-4 mr-1" />
                              {art.downloads}
                            </Button>
                          </div>
                        </div>
                      </div>

                      {/* Category Badge */}
                      <div className="absolute top-3 left-3">
                        <Badge
                          className={`${
                            art.category === "Animal Rights"
                              ? "bg-red-500/80"
                              : art.category === "Environment"
                                ? "bg-green-500/80"
                                : art.category === "Health"
                                  ? "bg-blue-500/80"
                                  : art.category === "Planet"
                                    ? "bg-teal-500/80"
                                    : art.category === "Ethics"
                                      ? "bg-purple-500/80"
                                      : "bg-pink-500/80"
                          } text-white border-0 backdrop-blur-sm`}
                        >
                          {art.category}
                        </Badge>
                      </div>

                      {/* Stats */}
                      <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1">
                        <div className="flex items-center space-x-1 text-white text-xs">
                          <Eye className="w-3 h-3" />
                          <span>{art.likes}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <Button className="bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white rounded-full px-8 py-3 text-lg shadow-lg">
              Load More Artwork
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
