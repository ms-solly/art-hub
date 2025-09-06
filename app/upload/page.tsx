"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Upload, ImageIcon, X, Sparkles, Palette, Zap, ArrowLeft, Check, AlertCircle } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { getCurrentUser, uploadArtwork } from "@/lib/supabase"

export default function UploadPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [dragActive, setDragActive] = useState(false)
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([])
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [tags, setTags] = useState("")
  const [isUploading, setIsUploading] = useState(false)
  const [errors, setErrors] = useState<string[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)

  const categories = [
    { name: "Animal Rights", color: "bg-purple-500", emoji: "🐾" },
    { name: "Environment", color: "bg-green-500", emoji: "🌱" },
    { name: "Health", color: "bg-blue-500", emoji: "💚" },
    { name: "Ethics", color: "bg-red-500", emoji: "❤️" },
    { name: "Lifestyle", color: "bg-pink-500", emoji: "✨" },
    { name: "Planet", color: "bg-teal-500", emoji: "🌍" },
  ]

  useEffect(() => {
    const checkUser = async () => {
      const currentUser = await getCurrentUser()
      if (!currentUser) {
        router.push("/")
        return
      }
      setUser(currentUser)
    }
    checkUser()
  }, [router])

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const files = Array.from(e.dataTransfer.files)
      const validFiles = files.filter((file) => {
        const isValidType = file.type.startsWith("image/")
        const isValidSize = file.size <= 10 * 1024 * 1024 // 10MB
        return isValidType && isValidSize
      })
      setUploadedFiles((prev) => [...prev, ...validFiles])

      if (validFiles.length !== files.length) {
        setErrors((prev) => [...prev, "Some files were rejected. Only images under 10MB are allowed."])
      }
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files)
      const validFiles = files.filter((file) => {
        const isValidType = file.type.startsWith("image/")
        const isValidSize = file.size <= 10 * 1024 * 1024 // 10MB
        return isValidType && isValidSize
      })
      setUploadedFiles((prev) => [...prev, ...validFiles])

      if (validFiles.length !== files.length) {
        setErrors((prev) => [...prev, "Some files were rejected. Only images under 10MB are allowed."])
      }
    }
  }

  const removeFile = (index: number) => {
    setUploadedFiles((prev) => prev.filter((_, i) => i !== index))
  }

  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category],
    )
  }

  const validateForm = () => {
    const newErrors: string[] = []

    if (!title.trim()) newErrors.push("Title is required")
    if (!description.trim()) newErrors.push("Description is required")
    if (uploadedFiles.length === 0) newErrors.push("At least one image is required")
    if (selectedCategories.length === 0) newErrors.push("At least one category must be selected")

    setErrors(newErrors)
    return newErrors.length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    setIsUploading(true)
    setErrors([])

    try {
      // Upload each file
      for (const file of uploadedFiles) {
        const { data, error } = await uploadArtwork({
          title,
          description,
          category: selectedCategories[0], // Use first selected category
          tags: tags
            .split(",")
            .map((tag) => tag.trim())
            .filter(Boolean),
          imageFile: file,
        })

        if (error) {
          console.error("Upload error:", error)
          throw new Error(error.message || "Upload failed")
        }
      }

      // Redirect to success page or back to gallery
      router.push("/?uploaded=true")
    } catch (error: any) {
      console.error("Upload error:", error)
      setErrors([error.message || "Upload failed. Please try again."])
    } finally {
      setIsUploading(false)
    }
  }

  const clearErrors = () => setErrors([])

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-pink-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white text-xl">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-gradient-to-r from-pink-400 to-rose-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-2000"></div>
        <div className="absolute bottom-20 left-40 w-72 h-72 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-4000"></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-50 p-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white/10 backdrop-blur-md rounded-full px-8 py-4 border border-white/20">
            <div className="flex items-center justify-between">
              <Link href="/" className="flex items-center space-x-3">
                <Button variant="ghost" className="text-white hover:bg-white/20 rounded-full p-2">
                  <ArrowLeft className="w-5 h-5" />
                </Button>
                <span className="text-xl font-bold text-white">Back to Gallery</span>
              </Link>

              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-green-400 via-emerald-500 to-teal-500 rounded-full flex items-center justify-center">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-white">Upload Art</span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="relative z-30 px-6 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-pink-500/20 to-purple-500/20 backdrop-blur-sm rounded-full px-6 py-3 border border-white/20 mb-6">
              <Sparkles className="w-5 h-5 text-pink-300" />
              <span className="text-pink-200 font-medium">Share Your Vision</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
              Upload Your
              <span className="bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent"> Art</span>
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Share your powerful vegan activism art with the world. Inspire others to join the movement for compassion.
            </p>
          </div>

          {/* Error Messages */}
          {errors.length > 0 && (
            <Card className="bg-red-500/20 backdrop-blur-md border border-red-500/30 mb-8">
              <CardContent className="p-6">
                <div className="flex items-start space-x-3">
                  <AlertCircle className="w-5 h-5 text-red-400 mt-0.5" />
                  <div className="flex-1">
                    <h4 className="text-red-200 font-medium mb-2">Please fix the following errors:</h4>
                    <ul className="text-red-300 text-sm space-y-1">
                      {errors.map((error, index) => (
                        <li key={index}>• {error}</li>
                      ))}
                    </ul>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-red-400 hover:bg-red-500/20 p-1"
                    onClick={clearErrors}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Upload Form */}
          <form onSubmit={handleSubmit}>
            <Card className="bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl">
              <CardContent className="p-8">
                {/* File Upload Area */}
                <div
                  className={`relative border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-300 ${
                    dragActive
                      ? "border-pink-400 bg-pink-400/10"
                      : "border-white/30 hover:border-white/50 hover:bg-white/5"
                  }`}
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleFileSelect}
                    className="hidden"
                  />

                  <div className="space-y-6">
                    <div className="w-20 h-20 mx-auto bg-gradient-to-br from-pink-500 to-purple-500 rounded-full flex items-center justify-center">
                      <Upload className="w-10 h-10 text-white" />
                    </div>

                    <div>
                      <h3 className="text-2xl font-bold text-white mb-2">Drop your art here</h3>
                      <p className="text-white/70 mb-6">or click to browse your files</p>

                      <Button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white rounded-full px-8 py-3"
                      >
                        <ImageIcon className="w-5 h-5 mr-2" />
                        Choose Files
                      </Button>
                    </div>

                    <p className="text-sm text-white/50">Supports JPG, PNG, GIF up to 10MB</p>
                  </div>
                </div>

                {/* Uploaded Files Preview */}
                {uploadedFiles.length > 0 && (
                  <div className="mt-8">
                    <h4 className="text-lg font-semibold text-white mb-4">Uploaded Files ({uploadedFiles.length})</h4>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {uploadedFiles.map((file, index) => (
                        <div key={index} className="relative group">
                          <div className="aspect-square bg-white/10 rounded-xl overflow-hidden border border-white/20">
                            <img
                              src={URL.createObjectURL(file) || "/placeholder.svg"}
                              alt={file.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <Button
                            type="button"
                            size="sm"
                            variant="ghost"
                            className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-red-500 hover:bg-red-600 text-white p-0"
                            onClick={() => removeFile(index)}
                          >
                            <X className="w-4 h-4" />
                          </Button>
                          <p className="text-xs text-white/70 mt-2 truncate">{file.name}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Form Fields */}
                <div className="mt-8 space-y-6">
                  <div>
                    <label className="block text-white font-medium mb-2">Title *</label>
                    <Input
                      placeholder="Give your art a powerful title..."
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/50 rounded-xl h-12"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-white font-medium mb-2">Description *</label>
                    <Textarea
                      placeholder="Tell the story behind your art. What message do you want to share?"
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/50 rounded-xl min-h-[120px]"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-white font-medium mb-4">Categories *</label>
                    <div className="flex flex-wrap gap-3">
                      {categories.map((category) => (
                        <Button
                          key={category.name}
                          type="button"
                          variant="outline"
                          className={`rounded-full border-2 transition-all duration-300 ${
                            selectedCategories.includes(category.name)
                              ? `${category.color} border-transparent text-white`
                              : "border-white/30 text-gray-200 hover:bg-white/10 bg-transparent hover:text-white"
                          }`}
                          onClick={() => toggleCategory(category.name)}
                        >
                          <span className="mr-2">{category.emoji}</span>
                          {category.name}
                          {selectedCategories.includes(category.name) && <Check className="w-4 h-4 ml-2" />}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-white font-medium mb-2">Tags</label>
                    <Input
                      placeholder="vegan, activism, compassion, environment (separate with commas)"
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/50 rounded-xl h-12"
                      value={tags}
                      onChange={(e) => setTags(e.target.value)}
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <div className="mt-10 text-center">
                  <Button
                    type="submit"
                    disabled={isUploading}
                    className="bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 hover:from-green-600 hover:via-emerald-600 hover:to-teal-600 text-white rounded-full px-12 py-4 text-lg font-semibold shadow-2xl disabled:opacity-50"
                  >
                    {isUploading ? (
                      <>
                        <div className="w-5 h-5 mr-2 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        Uploading...
                      </>
                    ) : (
                      <>
                        <Palette className="w-5 h-5 mr-2" />
                        Share Your Art
                      </>
                    )}
                  </Button>
                  <p className="text-white/60 text-sm mt-4">
                    By uploading, you agree to share your art for the vegan movement
                  </p>
                </div>
              </CardContent>
            </Card>
          </form>
        </div>
      </div>
    </div>
  )
}
