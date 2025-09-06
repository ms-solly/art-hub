"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, Download, Share2, ArrowLeft, User, Settings, Upload, Eye, Bookmark } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("uploads")
  const [likedPosts, setLikedPosts] = useState<number[]>([])

  const toggleLike = (id: number) => {
    setLikedPosts((prev) => (prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]))
  }

  const userStats = {
    uploads: 42,
    downloads: 15600,
    likes: 2340,
    followers: 892,
    following: 156,
  }

  const userArt = [
    { id: 1, title: "My Vegan Journey", category: "Lifestyle", downloads: 1240, likes: 89 },
    { id: 2, title: "Save the Animals", category: "Animal Rights", downloads: 856, likes: 156 },
    { id: 3, title: "Plant Power", category: "Health", downloads: 2100, likes: 234 },
    { id: 4, title: "Green Earth", category: "Environment", downloads: 945, likes: 78 },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-green-900 to-teal-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-gradient-to-r from-emerald-400 to-green-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-r from-teal-400 to-cyan-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-2000"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-4000"></div>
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
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 via-green-500 to-teal-500 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-white">My Profile</span>
              </div>

              <Button className="bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 text-white rounded-full px-6">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="relative z-30 px-6 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Profile Header */}
          <Card className="bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl mb-8">
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-8">
                <div className="w-32 h-32 bg-gradient-to-br from-emerald-400 to-green-500 rounded-full flex items-center justify-center shadow-2xl">
                  <User className="w-16 h-16 text-white" />
                </div>

                <div className="flex-1 text-center md:text-left">
                  <h1 className="text-4xl font-bold text-white mb-2">VeganArtist</h1>
                  <p className="text-white/70 text-lg mb-4">
                    Passionate about creating art for animal rights and environmental protection
                  </p>

                  <div className="flex flex-wrap justify-center md:justify-start gap-6 mb-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-white">{userStats.uploads}</div>
                      <div className="text-white/60 text-sm">Uploads</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-white">{userStats.downloads.toLocaleString()}</div>
                      <div className="text-white/60 text-sm">Downloads</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-white">{userStats.likes.toLocaleString()}</div>
                      <div className="text-white/60 text-sm">Likes</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-white">{userStats.followers}</div>
                      <div className="text-white/60 text-sm">Followers</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-white">{userStats.following}</div>
                      <div className="text-white/60 text-sm">Following</div>
                    </div>
                  </div>

                  <div className="flex flex-wrap justify-center md:justify-start gap-3">
                    <Link href="/upload">
                      <Button className="bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 text-white rounded-full px-6">
                        <Upload className="w-4 h-4 mr-2" />
                        Upload New Art
                      </Button>
                    </Link>
                    <Button
                      variant="outline"
                      className="border-white/30 text-white hover:bg-white/20 rounded-full px-6 bg-transparent"
                    >
                      Edit Profile
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tabs */}
          <div className="flex justify-center mb-8">
            <div className="bg-white/10 backdrop-blur-md rounded-full p-2 border border-white/20">
              {[
                { id: "uploads", label: "My Uploads", icon: Upload },
                { id: "liked", label: "Liked", icon: Heart },
                { id: "saved", label: "Saved", icon: Bookmark },
              ].map((tab) => (
                <Button
                  key={tab.id}
                  variant="ghost"
                  size="sm"
                  className={`rounded-full px-6 mx-1 transition-all duration-300 ${
                    activeTab === tab.id
                      ? "bg-gradient-to-r from-emerald-500 to-green-500 text-white"
                      : "text-white hover:bg-white/20"
                  }`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <tab.icon className="w-4 h-4 mr-2" />
                  {tab.label}
                </Button>
              ))}
            </div>
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {userArt.map((art, index) => (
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
                              className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white rounded-full px-4"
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

                    <div className="p-4">
                      <h3 className="text-white font-semibold mb-1">{art.title}</h3>
                      <div className="flex items-center justify-between text-sm text-white/60">
                        <span>{art.downloads} downloads</span>
                        <span>{art.likes} likes</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
