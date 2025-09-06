"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, Download, Share2, Plus, ArrowLeft, Bookmark, Users, Eye } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function CollectionsPage() {
  const [likedCollections, setLikedCollections] = useState<number[]>([])

  const toggleLike = (id: number) => {
    setLikedCollections((prev) => (prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]))
  }

  const collections = [
    {
      id: 1,
      title: "Animal Rights Essentials",
      creator: "CompassionateArt",
      description: "Essential posters for animal rights activism",
      artworks: 24,
      followers: 1240,
      views: 15600,
      category: "Animal Rights",
      coverImage: "/placeholder.svg?height=400&width=600&text=Animal+Rights",
    },
    {
      id: 2,
      title: "Save Our Planet",
      creator: "EcoWarrior",
      description: "Environmental activism art collection",
      artworks: 18,
      followers: 892,
      views: 12300,
      category: "Environment",
      coverImage: "/placeholder.svg?height=400&width=600&text=Save+Planet",
    },
    {
      id: 3,
      title: "Plant-Based Living",
      creator: "VeganLife",
      description: "Inspiring healthy vegan lifestyle",
      artworks: 32,
      followers: 2100,
      views: 28900,
      category: "Lifestyle",
      coverImage: "/placeholder.svg?height=400&width=600&text=Plant+Based",
    },
    {
      id: 4,
      title: "Ocean Conservation",
      creator: "BlueActivist",
      description: "Protecting our marine ecosystems",
      artworks: 15,
      followers: 567,
      views: 8900,
      category: "Environment",
      coverImage: "/placeholder.svg?height=400&width=600&text=Ocean+Conservation",
    },
    {
      id: 5,
      title: "Ethical Choices",
      creator: "MoralCompass",
      description: "Making ethical decisions every day",
      artworks: 21,
      followers: 734,
      views: 11200,
      category: "Ethics",
      coverImage: "/placeholder.svg?height=400&width=600&text=Ethical+Choices",
    },
    {
      id: 6,
      title: "Health & Wellness",
      creator: "WellnessGuru",
      description: "Promoting plant-based health benefits",
      artworks: 27,
      followers: 1456,
      views: 19800,
      category: "Health",
      coverImage: "/placeholder.svg?height=400&width=600&text=Health+Wellness",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-900 via-cyan-900 to-blue-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-gradient-to-r from-teal-400 to-cyan-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-2000"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-4000"></div>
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
                <div className="w-10 h-10 bg-gradient-to-br from-teal-400 via-cyan-500 to-blue-500 rounded-full flex items-center justify-center">
                  <Bookmark className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-white">Collections</span>
              </div>

              <Button className="bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white rounded-full px-6">
                <Plus className="w-4 h-4 mr-2" />
                Create Collection
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="relative z-30 px-6 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-teal-500/20 to-cyan-500/20 backdrop-blur-sm rounded-full px-6 py-3 border border-white/20 mb-6">
              <Bookmark className="w-5 h-5 text-teal-300" />
              <span className="text-teal-200 font-medium">Curated Collections</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
              Art
              <span className="bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">
                {" "}
                Collections
              </span>
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Discover curated collections of vegan activism art organized by theme and purpose
            </p>
          </div>

          {/* Collections Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {collections.map((collection) => (
              <Card
                key={collection.id}
                className="group hover:scale-105 transition-all duration-500 border-0 overflow-hidden shadow-2xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md border border-white/20"
              >
                <CardContent className="p-0">
                  <div className="relative">
                    <div className="aspect-[4/3] relative overflow-hidden">
                      <Image
                        src={collection.coverImage || "/placeholder.svg"}
                        alt={collection.title}
                        width={600}
                        height={400}
                        className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700"
                      />

                      {/* Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300">
                        <div className="absolute bottom-4 left-4 right-4">
                          <div className="flex items-center justify-between">
                            <div className="flex space-x-2">
                              <Button
                                size="sm"
                                variant="ghost"
                                className="text-white hover:bg-white/20 p-2 rounded-full"
                                onClick={() => toggleLike(collection.id)}
                              >
                                <Heart
                                  className={`w-4 h-4 ${likedCollections.includes(collection.id) ? "fill-red-500 text-red-500" : ""}`}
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
                              className="bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-600 hover:to-cyan-700 text-white rounded-full px-4"
                            >
                              <Download className="w-4 h-4 mr-1" />
                              Download All
                            </Button>
                          </div>
                        </div>
                      </div>

                      {/* Category Badge */}
                      <div className="absolute top-4 left-4">
                        <Badge
                          className={`${
                            collection.category === "Animal Rights"
                              ? "bg-red-500/80"
                              : collection.category === "Environment"
                                ? "bg-green-500/80"
                                : collection.category === "Lifestyle"
                                  ? "bg-pink-500/80"
                                  : collection.category === "Ethics"
                                    ? "bg-purple-500/80"
                                    : "bg-blue-500/80"
                          } text-white border-0 backdrop-blur-sm`}
                        >
                          {collection.category}
                        </Badge>
                      </div>

                      {/* Stats */}
                      <div className="absolute top-4 right-4 flex space-x-2">
                        <div className="bg-black/50 backdrop-blur-sm rounded-full px-3 py-1">
                          <div className="flex items-center space-x-1 text-white text-xs">
                            <Eye className="w-3 h-3" />
                            <span>{collection.views.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="mb-4">
                        <h3 className="text-xl font-bold text-white mb-2">{collection.title}</h3>
                        <p className="text-white/70 text-sm mb-3">{collection.description}</p>
                        <p className="text-white/60 text-sm">by {collection.creator}</p>
                      </div>

                      <div className="flex items-center justify-between text-sm text-white/60">
                        <div className="flex items-center space-x-4">
                          <span>{collection.artworks} artworks</span>
                          <div className="flex items-center space-x-1">
                            <Users className="w-3 h-3" />
                            <span>{collection.followers.toLocaleString()}</span>
                          </div>
                        </div>
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-white/30 text-white hover:bg-white/20 rounded-full px-4 bg-transparent"
                        >
                          Follow
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <Button className="bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white rounded-full px-8 py-3 text-lg shadow-lg">
              <Bookmark className="w-5 h-5 mr-2" />
              Load More Collections
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
