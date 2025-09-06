"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, Download, Share2, TrendingUp, ArrowLeft, FlameIcon as Fire, Star, Clock } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function TrendingPage() {
  const [timeFilter, setTimeFilter] = useState("week")
  const [likedPosts, setLikedPosts] = useState<number[]>([])

  const toggleLike = (id: number) => {
    setLikedPosts((prev) => (prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]))
  }

  const trendingArt = [
    {
      id: 1,
      title: "Save the Bees",
      artist: "BeeKeeper",
      category: "Environment",
      downloads: 5240,
      likes: 892,
      trend: "+234%",
    },
    {
      id: 2,
      title: "Plant Power",
      artist: "GreenWarrior",
      category: "Health",
      downloads: 4856,
      likes: 756,
      trend: "+189%",
    },
    {
      id: 3,
      title: "Ocean Guardian",
      artist: "SeaLover",
      category: "Planet",
      downloads: 4100,
      likes: 634,
      trend: "+156%",
    },
    {
      id: 4,
      title: "Compassion First",
      artist: "KindSoul",
      category: "Ethics",
      downloads: 3945,
      likes: 578,
      trend: "+145%",
    },
    {
      id: 5,
      title: "Green Future",
      artist: "EcoArtist",
      category: "Environment",
      downloads: 3567,
      likes: 498,
      trend: "+134%",
    },
    {
      id: 6,
      title: "Animal Liberation",
      artist: "FreedomFighter",
      category: "Animal Rights",
      downloads: 3234,
      likes: 445,
      trend: "+123%",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-900 via-red-900 to-pink-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-r from-red-400 to-pink-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-2000"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-r from-purple-400 to-indigo-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-4000"></div>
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
                <div className="w-10 h-10 bg-gradient-to-br from-orange-400 via-red-500 to-pink-500 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-white">Trending Art</span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="relative z-30 px-6 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-orange-500/20 to-red-500/20 backdrop-blur-sm rounded-full px-6 py-3 border border-white/20 mb-6">
              <Fire className="w-5 h-5 text-orange-300" />
              <span className="text-orange-200 font-medium">Hot Right Now</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
              <span className="bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
                Trending
              </span>{" "}
              Art
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Discover the most popular vegan activism art that's making waves in the community
            </p>
          </div>

          {/* Time Filter */}
          <div className="flex justify-center mb-8">
            <div className="bg-white/10 backdrop-blur-md rounded-full p-2 border border-white/20">
              {["day", "week", "month", "year"].map((period) => (
                <Button
                  key={period}
                  variant="ghost"
                  size="sm"
                  className={`rounded-full px-6 mx-1 transition-all duration-300 ${
                    timeFilter === period
                      ? "bg-gradient-to-r from-orange-500 to-red-500 text-white"
                      : "text-white hover:bg-white/20"
                  }`}
                  onClick={() => setTimeFilter(period)}
                >
                  <Clock className="w-4 h-4 mr-2" />
                  {period.charAt(0).toUpperCase() + period.slice(1)}
                </Button>
              ))}
            </div>
          </div>

          {/* Trending Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {trendingArt.map((art, index) => (
              <Card
                key={art.id}
                className="group hover:scale-105 transition-all duration-500 border-0 overflow-hidden shadow-2xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md border border-white/20"
              >
                <CardContent className="p-0">
                  <div className="relative">
                    {/* Rank Badge */}
                    <div className="absolute top-4 left-4 z-10">
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-white ${
                          index === 0
                            ? "bg-gradient-to-r from-yellow-400 to-orange-500"
                            : index === 1
                              ? "bg-gradient-to-r from-gray-300 to-gray-500"
                              : index === 2
                                ? "bg-gradient-to-r from-orange-400 to-red-500"
                                : "bg-gradient-to-r from-purple-400 to-pink-500"
                        }`}
                      >
                        {index < 3 ? <Star className="w-6 h-6" /> : index + 1}
                      </div>
                    </div>

                    {/* Trend Indicator */}
                    <div className="absolute top-4 right-4 z-10">
                      <Badge className="bg-green-500/80 text-white border-0 backdrop-blur-sm">
                        <TrendingUp className="w-3 h-3 mr-1" />
                        {art.trend}
                      </Badge>
                    </div>

                    <div className="aspect-[4/3] relative overflow-hidden">
                      <Image
                        src={`/placeholder.svg?height=400&width=600&text=${encodeURIComponent(art.title)}`}
                        alt={art.title}
                        width={600}
                        height={400}
                        className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700"
                      />

                      {/* Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300">
                        <div className="absolute bottom-4 left-4 right-4">
                          <div className="flex items-center justify-between mb-4">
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
                              className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white rounded-full px-4"
                            >
                              <Download className="w-4 h-4 mr-1" />
                              {art.downloads.toLocaleString()}
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-xl font-bold text-white mb-1">{art.title}</h3>
                          <p className="text-white/70">by {art.artist}</p>
                        </div>
                        <Badge
                          className={`${
                            art.category === "Environment"
                              ? "bg-green-500/80"
                              : art.category === "Health"
                                ? "bg-blue-500/80"
                                : art.category === "Planet"
                                  ? "bg-teal-500/80"
                                  : art.category === "Ethics"
                                    ? "bg-purple-500/80"
                                    : "bg-red-500/80"
                          } text-white border-0`}
                        >
                          {art.category}
                        </Badge>
                      </div>

                      <div className="flex items-center justify-between text-sm text-white/60">
                        <span>{art.likes.toLocaleString()} likes</span>
                        <span className="text-green-400 font-medium">
                          {art.trend} this {timeFilter}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <Button className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white rounded-full px-8 py-3 text-lg shadow-lg">
              <Fire className="w-5 h-5 mr-2" />
              Load More Trending
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
