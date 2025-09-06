"use client"

import { useState, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Heart,
  Download,
  Share2,
  Search,
  Filter,
  Plus,
  Eye,
  Bookmark,
  Zap,
  Menu,
  X,
  Sparkles,
  Loader2,
  LogOut,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import {
  supabase,
  getArtworks,
  searchArtworks,
  likeArtwork,
  getUserLikes,
  getCurrentUser,
  signOut,
} from "@/lib/supabase"
import { AuthModal } from "@/components/auth/auth-modal"
import { DatabaseStatus } from "@/components/database-status"

export default function VeganArtFeed() {
  const [artworks, setArtworks] = useState<any[]>([])
  const [likedPosts, setLikedPosts] = useState<string[]>([])
  const [savedPosts, setSavedPosts] = useState<string[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  const [loadingMore, setLoadingMore] = useState(false)
  const [hoveredCard, setHoveredCard] = useState<string | null>(null)
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)
  const [user, setUser] = useState<any>(null)
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [showLoadMore, setShowLoadMore] = useState(false)

  const categories = ["All", "Animal Rights", "Environment", "Health", "Ethics", "Lifestyle", "Planet"]

  // Check authentication status (optional for viewing)
  useEffect(() => {
    const checkUser = async () => {
      try {
        const currentUser = await getCurrentUser()
        setUser(currentUser)

        if (currentUser) {
          const { data: likes } = await getUserLikes()
          setLikedPosts(likes || [])
        }
      } catch (error) {
        setUser(null)
        setLikedPosts([])
      }
    }

    checkUser()

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      try {
        if (session?.user) {
          setUser(session.user)
          const { data: likes } = await getUserLikes()
          setLikedPosts(likes || [])
        } else {
          setUser(null)
          setLikedPosts([])
        }
      } catch (error) {
        setUser(null)
        setLikedPosts([])
      }
    })

    return () => subscription.unsubscribe()
  }, [])

  // Load initial artworks
  useEffect(() => {
    const loadInitialArtworks = async () => {
      setLoading(true)
      try {
        const { data, error, hasMore: moreAvailable } = await getArtworks(1, 20, selectedCategory)

        setArtworks(data || [])
        setHasMore(moreAvailable || false)
        setPage(1)

        // Show load more button if there's more content after initial load
        setShowLoadMore(moreAvailable || false)
      } catch (error) {
        console.error("Error loading artworks:", error)
        setArtworks([])
        setShowLoadMore(false)
      } finally {
        setLoading(false)
      }
    }

    loadInitialArtworks()
  }, [selectedCategory])

  // Search functionality
  useEffect(() => {
    if (!searchQuery.trim()) return

    const performSearch = async () => {
      try {
        const { data } = await searchArtworks(searchQuery, selectedCategory)
        setArtworks(data || [])
        setHasMore(false)
      } catch (error) {
        console.error("Search error:", error)
      }
    }

    const debounceTimer = setTimeout(performSearch, 300)
    return () => clearTimeout(debounceTimer)
  }, [searchQuery, selectedCategory])

  // Infinite scroll functionality
  const loadMoreArtworks = useCallback(
    async (isManual = false) => {
      if (loadingMore || !hasMore || searchQuery.trim()) return

      setLoadingMore(true)

      try {
        const nextPage = page + 1
        const { data, hasMore: moreAvailable } = await getArtworks(nextPage, 20, selectedCategory)

        setArtworks((prev) => [...prev, ...(data || [])])
        setHasMore(moreAvailable || false)
        setPage(nextPage)

        // Show load more button after first manual load or when there's more content
        if (moreAvailable && (isManual || artworks.length > 20)) {
          setShowLoadMore(true)
        } else {
          setShowLoadMore(false)
        }
      } catch (error) {
        console.error("Error loading more artworks:", error)
      } finally {
        setLoadingMore(false)
      }
    },
    [loadingMore, hasMore, searchQuery, page, selectedCategory, artworks.length],
  )

  // Add manual load more function
  const handleLoadMore = () => {
    loadMoreArtworks(true)
  }

  // Update the infinite scroll to work alongside manual loading
  useEffect(() => {
    const handleScroll = () => {
      // Only auto-load if we haven't shown the manual load more button
      if (
        !showLoadMore &&
        window.innerHeight + document.documentElement.scrollTop >= document.documentElement.offsetHeight - 1000
      ) {
        loadMoreArtworks(false)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [loadMoreArtworks, showLoadMore])

  const toggleLike = async (artworkId: string) => {
    if (!user) {
      setShowAuthModal(true)
      return
    }

    const isLiked = likedPosts.includes(artworkId)

    // Optimistic update
    setLikedPosts((prev) => (isLiked ? prev.filter((id) => id !== artworkId) : [...prev, artworkId]))

    // Update artwork likes count optimistically
    setArtworks((prev) =>
      prev.map((art) => (art.id === artworkId ? { ...art, likes: art.likes + (isLiked ? -1 : 1) } : art)),
    )

    try {
      await likeArtwork(artworkId)
    } catch (error) {
      console.error("Error toggling like:", error)
      // Revert optimistic update on error
      setLikedPosts((prev) => (isLiked ? [...prev, artworkId] : prev.filter((id) => id !== artworkId)))
      setArtworks((prev) =>
        prev.map((art) => (art.id === artworkId ? { ...art, likes: art.likes + (isLiked ? 1 : -1) } : art)),
      )
    }
  }

  const toggleSave = (id: string) => {
    if (!user) {
      setShowAuthModal(true)
      return
    }

    setSavedPosts((prev) => (prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]))
  }

  const handleDownload = async (artwork: any) => {
    try {
      // Update download count optimistically
      setArtworks((prev) => prev.map((art) => (art.id === artwork.id ? { ...art, downloads: art.downloads + 1 } : art)))

      // Create download link
      const link = document.createElement("a")
      link.href = artwork.image_url
      link.download = `${artwork.title.replace(/\s+/g, "-").toLowerCase()}.jpg`
      link.target = "_blank"
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    } catch (error) {
      console.error("Download error:", error)
      alert("Download failed. Please try again.")
    }
  }

  const handleShare = async (art: any) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: art.title,
          text: `Check out this amazing vegan art: ${art.title} by ${art.artist_name}`,
          url: window.location.href,
        })
      } catch (err) {
        console.log("Error sharing:", err)
      }
    } else {
      navigator.clipboard.writeText(`${art.title} by ${art.artist_name} - ${window.location.href}`)
      alert("Link copied to clipboard!")
    }
  }

  const handleSignOut = async () => {
    try {
      await signOut()
      setUser(null)
      setLikedPosts([])
      setSavedPosts([])
    } catch (error) {
      console.error("Sign out error:", error)
    }
  }

  const handleUploadClick = () => {
    if (!user) {
      setShowAuthModal(true)
      return
    }
    // Navigate to upload page
    window.location.href = "/upload"
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-violet-900 via-purple-900 to-fuchsia-900 flex items-center justify-center px-4">
        <div className="text-center">
          <div className="w-12 h-12 sm:w-16 sm:h-16 border-4 border-pink-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white text-lg sm:text-xl font-medium">Loading amazing vegan art...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-900 via-purple-900 to-fuchsia-900 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -left-20 sm:-top-40 sm:-left-40 w-40 h-40 sm:w-80 sm:h-80 bg-gradient-to-r from-pink-400 to-rose-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
        <div className="absolute -top-20 -right-20 sm:-top-40 sm:-right-40 w-40 h-40 sm:w-80 sm:h-80 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-2000"></div>
        <div className="absolute -bottom-20 -left-20 sm:-bottom-40 sm:-left-40 w-40 h-40 sm:w-80 sm:h-80 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-4000"></div>
        <div className="absolute -bottom-20 -right-20 sm:-bottom-40 sm:-right-40 w-40 h-40 sm:w-80 sm:h-80 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-1000"></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-50 p-3 sm:p-6">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl sm:rounded-full px-4 sm:px-8 py-3 sm:py-4 border border-white/20 shadow-2xl hover:shadow-pink-500/20 transition-all duration-300">
            <div className="flex items-center justify-between">
              {/* Logo */}
              <div className="flex items-center space-x-2 sm:space-x-3">
                <div className="w-8 h-8 sm:w-12 sm:h-12 bg-gradient-to-br from-green-400 via-emerald-500 to-teal-500 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300">
                  <Zap className="w-4 h-4 sm:w-6 sm:h-6 text-white" />
                </div>
                <span className="text-lg sm:text-2xl font-bold text-white hover:text-pink-300 transition-colors duration-300">
                  Veg<span className="text-pink-300">Art</span>
                </span>
              </div>

              {/* Desktop Navigation */}
              <div className="hidden lg:flex items-center space-x-4 xl:space-x-6">
                <Link href="/">
                  <Button
                    variant="ghost"
                    className="text-white hover:text-pink-300 hover:bg-gradient-to-r hover:from-pink-500/20 hover:to-purple-500/20 rounded-full px-4 xl:px-6 py-2 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-pink-500/25 bg-white/10 border border-white/20 text-sm xl:text-base"
                  >
                    <span className="font-medium">Feed</span>
                  </Button>
                </Link>
                <Link href="/trending">
                  <Button
                    variant="ghost"
                    className="text-white hover:text-orange-300 hover:bg-gradient-to-r hover:from-orange-500/20 hover:to-red-500/20 rounded-full px-4 xl:px-6 py-2 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-orange-500/25 text-sm xl:text-base"
                  >
                    <span className="font-medium">Trending</span>
                  </Button>
                </Link>
                <Link href="/collections">
                  <Button
                    variant="ghost"
                    className="text-white hover:text-cyan-300 hover:bg-gradient-to-r hover:from-cyan-500/20 hover:to-blue-500/20 rounded-full px-4 xl:px-6 py-2 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/25 text-sm xl:text-base"
                  >
                    <span className="font-medium">Collections</span>
                  </Button>
                </Link>
                {user && (
                  <Link href="/profile">
                    <Button
                      variant="ghost"
                      className="text-white hover:text-emerald-300 hover:bg-gradient-to-r hover:from-emerald-500/20 hover:to-green-500/20 rounded-full px-4 xl:px-6 py-2 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-emerald-500/25 text-sm xl:text-base"
                    >
                      <span className="font-medium">Profile</span>
                    </Button>
                  </Link>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-2 sm:space-x-4">
                <Button
                  onClick={handleUploadClick}
                  className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white rounded-full px-3 sm:px-6 py-2 text-sm sm:text-base font-medium hover:scale-105 transition-all duration-300"
                >
                  <Plus className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                  <span className="hidden xs:inline">Upload</span>
                </Button>

                {user && (
                  <Button
                    variant="ghost"
                    onClick={handleSignOut}
                    className="hidden sm:flex text-white hover:bg-white/20 rounded-full px-4 text-sm"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign Out
                  </Button>
                )}

                <Button
                  variant="ghost"
                  className="lg:hidden text-white hover:bg-white/20 rounded-full p-2"
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                  {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </Button>
              </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
              <div className="lg:hidden mt-4 pt-4 border-t border-white/20">
                <div className="flex flex-col space-y-2">
                  <Link href="/" onClick={() => setIsMobileMenuOpen(false)}>
                    <Button
                      variant="ghost"
                      className="text-white hover:text-pink-300 hover:bg-gradient-to-r hover:from-pink-500/20 hover:to-purple-500/20 rounded-xl w-full justify-start px-4 py-3 transition-all duration-300"
                    >
                      <span className="font-medium">Feed</span>
                    </Button>
                  </Link>
                  <Link href="/trending" onClick={() => setIsMobileMenuOpen(false)}>
                    <Button
                      variant="ghost"
                      className="text-white hover:text-orange-300 hover:bg-gradient-to-r hover:from-orange-500/20 hover:to-red-500/20 rounded-xl w-full justify-start px-4 py-3 transition-all duration-300"
                    >
                      <span className="font-medium">Trending</span>
                    </Button>
                  </Link>
                  <Link href="/collections" onClick={() => setIsMobileMenuOpen(false)}>
                    <Button
                      variant="ghost"
                      className="text-white hover:text-cyan-300 hover:bg-gradient-to-r hover:from-cyan-500/20 hover:to-blue-500/20 rounded-xl w-full justify-start px-4 py-3 transition-all duration-300"
                    >
                      <span className="font-medium">Collections</span>
                    </Button>
                  </Link>
                  {user && (
                    <>
                      <Link href="/profile" onClick={() => setIsMobileMenuOpen(false)}>
                        <Button
                          variant="ghost"
                          className="text-white hover:text-emerald-300 hover:bg-gradient-to-r hover:from-emerald-500/20 hover:to-green-500/20 rounded-xl w-full justify-start px-4 py-3 transition-all duration-300"
                        >
                          <span className="font-medium">Profile</span>
                        </Button>
                      </Link>
                      <Button
                        variant="ghost"
                        onClick={() => {
                          handleSignOut()
                          setIsMobileMenuOpen(false)
                        }}
                        className="text-white hover:bg-white/20 rounded-xl w-full justify-start px-4 py-3"
                      >
                        <LogOut className="w-4 h-4 mr-2" />
                        Sign Out
                      </Button>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </nav>

      <div className="relative z-30 px-3 sm:px-6">
        <div className="max-w-7xl mx-auto">
          {/* Database Status Warning */}
          <DatabaseStatus />

          {/* Search & Filter Bar */}
          <div className="pb-6 sm:pb-8">
            <div className="max-w-4xl mx-auto">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 sm:p-6 border border-white/20 shadow-2xl">
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                  <div className="flex-1 relative group">
                    <Search className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-white/60 w-4 h-4 sm:w-5 sm:h-5" />
                    <Input
                      placeholder="Search for vegan art, activism posters..."
                      className="pl-10 sm:pl-12 bg-white/20 border-white/30 text-white placeholder:text-white/60 rounded-full h-10 sm:h-12 text-sm sm:text-base"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <Button
                    variant="outline"
                    className="border-white/30 text-white hover:bg-white/20 rounded-full px-4 sm:px-6 bg-transparent text-sm sm:text-base"
                    onClick={() => setIsFilterOpen(!isFilterOpen)}
                  >
                    <Filter className="w-4 h-4 mr-2" />
                    Filter
                  </Button>
                </div>

                {isFilterOpen && (
                  <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-white/20">
                    <h4 className="text-white font-medium mb-3 sm:mb-4 flex items-center text-sm sm:text-base">
                      <Sparkles className="w-4 h-4 mr-2" />
                      Categories
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {categories.map((category) => (
                        <Button
                          key={category}
                          variant="outline"
                          size="sm"
                          className={`rounded-full transition-all duration-300 text-xs sm:text-sm px-3 sm:px-4 py-1 sm:py-2 ${
                            selectedCategory === category
                              ? "bg-pink-500 border-pink-500 text-white"
                              : "border-white/30 text-gray-200 hover:bg-white/20 bg-transparent"
                          }`}
                          onClick={() => setSelectedCategory(category)}
                        >
                          {category}
                        </Button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Results Counter */}
          <div className="pb-4">
            <p className="text-white/70 text-center text-sm sm:text-base">
              Showing {artworks.length} {artworks.length === 1 ? "artwork" : "artworks"}
              {searchQuery && ` for "${searchQuery}"`}
              {selectedCategory !== "All" && ` in ${selectedCategory}`}
              {hasMore && !searchQuery && " • Scroll for more"}
            </p>
          </div>

          {/* Pinterest-style Masonry Gallery Grid */}
          <div className="pb-8 sm:pb-12">
            {artworks.length === 0 ? (
              <div className="text-center py-12 sm:py-16 px-4">
                <div className="w-16 h-16 sm:w-24 sm:h-24 mx-auto mb-4 sm:mb-6 bg-white/10 rounded-full flex items-center justify-center">
                  <Search className="w-8 h-8 sm:w-12 sm:h-12 text-white/50" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">No artworks found</h3>
                <p className="text-white/70 mb-4 sm:mb-6 text-sm sm:text-base">
                  Try adjusting your search or filter criteria
                </p>
                <Button
                  onClick={() => {
                    setSearchQuery("")
                    setSelectedCategory("All")
                    setIsFilterOpen(false)
                  }}
                  className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white rounded-full px-6 text-sm sm:text-base"
                >
                  Clear Filters
                </Button>
              </div>
            ) : (
              <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 2xl:columns-5 gap-3 sm:gap-6 space-y-3 sm:space-y-6">
                {artworks.map((art: any) => (
                  <Card
                    key={art.id}
                    className="break-inside-avoid group hover:scale-105 transition-all duration-500 border-0 overflow-hidden shadow-2xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md border border-white/20"
                    onMouseEnter={() => setHoveredCard(art.id)}
                    onMouseLeave={() => setHoveredCard(null)}
                  >
                    <CardContent className="p-0">
                      <div className="relative">
                        <div className="relative overflow-hidden bg-gray-200">
                          <Image
                            src={art.image_url || "/placeholder.svg"}
                            alt={art.title}
                            width={400}
                            height={600}
                            className="object-cover w-full h-auto group-hover:scale-110 transition-transform duration-700"
                            loading="lazy"
                            unoptimized
                          />

                          {/* Overlay */}
                          <div
                            className={`absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent transition-all duration-300 ${
                              hoveredCard === art.id ? "opacity-100" : "opacity-0"
                            }`}
                          >
                            <div className="absolute bottom-2 sm:bottom-4 left-2 sm:left-4 right-2 sm:right-4">
                              <h3 className="text-white font-bold text-sm sm:text-lg mb-1 sm:mb-2 line-clamp-2">
                                {art.title}
                              </h3>
                              <p className="text-white/80 text-xs sm:text-sm mb-2 sm:mb-3">by {art.artist_name}</p>
                              <div className="flex items-center justify-between">
                                <div className="flex space-x-1 sm:space-x-2">
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    className="text-white hover:bg-white/20 p-1 sm:p-2 rounded-full"
                                    onClick={() => toggleLike(art.id)}
                                  >
                                    <Heart
                                      className={`w-3 h-3 sm:w-4 sm:h-4 ${
                                        likedPosts.includes(art.id) ? "fill-red-500 text-red-500" : ""
                                      }`}
                                    />
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    className="text-white hover:bg-white/20 p-1 sm:p-2 rounded-full"
                                    onClick={() => toggleSave(art.id)}
                                  >
                                    <Bookmark
                                      className={`w-3 h-3 sm:w-4 sm:h-4 ${
                                        savedPosts.includes(art.id) ? "fill-yellow-400 text-yellow-400" : ""
                                      }`}
                                    />
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    className="text-white hover:bg-white/20 p-1 sm:p-2 rounded-full"
                                    onClick={() => handleShare(art)}
                                  >
                                    <Share2 className="w-3 h-3 sm:w-4 sm:h-4" />
                                  </Button>
                                </div>
                                <Button
                                  size="sm"
                                  className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white rounded-full px-2 sm:px-4 text-xs sm:text-sm"
                                  onClick={() => handleDownload(art)}
                                >
                                  <Download className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
                                  {art.downloads}
                                </Button>
                              </div>
                            </div>
                          </div>

                          {/* Category Badge */}
                          <div className="absolute top-2 sm:top-3 left-2 sm:left-3">
                            <Badge
                              className={`${
                                art.category === "Animal Rights"
                                  ? "bg-red-500/80"
                                  : art.category === "Environment"
                                    ? "bg-green-500/80"
                                    : art.category === "Ethics"
                                      ? "bg-purple-500/80"
                                      : art.category === "Planet"
                                        ? "bg-blue-500/80"
                                        : art.category === "Health"
                                          ? "bg-cyan-500/80"
                                          : "bg-pink-500/80"
                              } text-white border-0 backdrop-blur-sm text-xs px-2 py-1`}
                            >
                              {art.category}
                            </Badge>
                          </div>

                          {/* View count */}
                          <div className="absolute top-2 sm:top-3 right-2 sm:right-3 bg-black/50 backdrop-blur-sm rounded-full px-2 sm:px-3 py-1">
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
            )}

            {/* Load More Button and Loading Indicator */}
            {showLoadMore && hasMore && !searchQuery && (
              <div className="text-center mt-8 sm:mt-12 px-4">
                <Button
                  onClick={handleLoadMore}
                  disabled={loadingMore}
                  className="bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500 hover:from-purple-600 hover:via-pink-600 hover:to-rose-600 text-white rounded-full px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold shadow-2xl hover:shadow-purple-500/25 hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loadingMore ? (
                    <>
                      <Loader2 className="w-4 h-4 sm:w-5 sm:h-5 mr-2 animate-spin" />
                      Loading More Art...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                      Load More Amazing Art
                    </>
                  )}
                </Button>
                <p className="text-white/60 text-xs sm:text-sm mt-3 sm:mt-4">
                  Discover more incredible vegan activism art
                </p>
              </div>
            )}

            {/* Loading More Indicator for Infinite Scroll */}
            {loadingMore && !showLoadMore && (
              <div className="text-center mt-6 sm:mt-8">
                <div className="inline-flex items-center space-x-2 text-white/70">
                  <Loader2 className="w-4 h-4 sm:w-5 sm:h-5 animate-spin" />
                  <span className="text-sm sm:text-base">Loading more amazing art...</span>
                </div>
              </div>
            )}

            {/* End of Content Indicator */}
            {!hasMore && artworks.length > 0 && !searchQuery && (
              <div className="text-center mt-8 sm:mt-12 py-6 sm:py-8 px-4">
                <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-3 sm:mb-4 bg-white/10 rounded-full flex items-center justify-center">
                  <Sparkles className="w-6 h-6 sm:w-8 sm:h-8 text-white/50" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-2">You've seen it all!</h3>
                <p className="text-white/70 mb-4 sm:mb-6 text-sm sm:text-base">
                  Check back later for more amazing vegan art
                </p>
                <Button
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-full px-6 text-sm sm:text-base"
                >
                  Back to Top
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Auth Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onSuccess={() => {
          setShowAuthModal(false)
        }}
      />
    </div>
  )
}
