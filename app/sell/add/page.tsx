"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Upload, ChevronRight } from "lucide-react"
import Link from "next/link"

const categories = [
  "Agricultural Produce",
  "Traditional Foods",
  "Handicrafts and Artifacts",
  "Herbal and Medicinal Products",
  "Local Services",
  "Cultural Items",
]

const dialectGuides = {
  "Agricultural Produce": "Ẹmwẹn-Ọka (Agricultural Products) - Essential for farm goods",
  "Traditional Foods": "Ọ'tua-Ihuan (Home Foods) - For traditional cuisine",
  "Handicrafts and Artifacts": "Ẹko-Ovbe (Hand Crafts) - For artisan items",
  "Herbal and Medicinal Products": "Egbo-Ihuan (Medicine Plants) - For herbal remedies",
  "Local Services": "Ẹkẹ-Ọrẹ (Service Offerings) - For services",
  "Cultural Items": "Edo-Ame (Edo Heritage) - For cultural artifacts",
}

export default function AddProductPage() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    category: "",
    title: "",
    description: "",
    price: "",
    location: "",
    photos: [] as string[],
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleCategoryChange = (value: string) => {
    setFormData((prev) => ({ ...prev, category: value }))
  }

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files) {
      const newPhotos = Array.from(files).map((file) => URL.createObjectURL(file))
      setFormData((prev) => ({ ...prev, photos: [...prev.photos, ...newPhotos] }))
    }
  }

  const removePhoto = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      photos: prev.photos.filter((_, i) => i !== index),
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Product submitted:", formData)
    // Handle submission
  }

  const canProceed = () => {
    if (step === 1) return formData.category
    if (step === 2) return formData.photos.length > 0
    if (step === 3) return formData.title && formData.description && formData.price && formData.location
    return true
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-2xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-serif font-bold">Add New Product</h1>
            <span className="text-sm text-muted-foreground">Step {step} of 4</span>
          </div>
          <div className="flex gap-2">
            {[1, 2, 3, 4].map((s) => (
              <div
                key={s}
                className={`flex-1 h-2 rounded-full transition-colors ${s <= step ? "bg-primary" : "bg-muted"}`}
              />
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Step 1: Category */}
          {step === 1 && (
            <Card>
              <CardHeader>
                <CardTitle>What are you selling?</CardTitle>
                <CardDescription>Choose the category that best describes your product</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  {categories.map((cat) => (
                    <div
                      key={cat}
                      onClick={() => handleCategoryChange(cat)}
                      className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                        formData.category === cat
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <p className="font-semibold">{cat}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {dialectGuides[cat as keyof typeof dialectGuides]}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 2: Photos */}
          {step === 2 && (
            <Card>
              <CardHeader>
                <CardTitle>Upload Photos</CardTitle>
                <CardDescription>Add clear, well-lit photos of your product (minimum 2)</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors">
                  <Upload className="w-12 h-12 mx-auto text-muted-foreground mb-3" />
                  <Label htmlFor="photos" className="cursor-pointer">
                    <p className="font-semibold">Drag and drop your photos here</p>
                    <p className="text-sm text-muted-foreground">or click to browse</p>
                  </Label>
                  <input
                    id="photos"
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                </div>

                {formData.photos.length > 0 && (
                  <div className="space-y-3">
                    <p className="text-sm font-semibold">Uploaded Photos ({formData.photos.length})</p>
                    <div className="grid grid-cols-4 gap-3">
                      {formData.photos.map((photo, index) => (
                        <div key={index} className="relative aspect-square">
                          <img
                            src={photo || "/placeholder.svg"}
                            alt={`Product ${index + 1}`}
                            className="w-full h-full object-cover rounded"
                          />
                          <button
                            type="button"
                            onClick={() => removePhoto(index)}
                            className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Step 3: Details */}
          {step === 3 && (
            <Card>
              <CardHeader>
                <CardTitle>Product Details</CardTitle>
                <CardDescription>Add information about your product</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Product Title</Label>
                  <Input
                    id="title"
                    name="title"
                    placeholder="e.g., White Yam Tubers (10kg)"
                    value={formData.title}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    name="description"
                    placeholder="Describe your product, its quality, origin, and any special features"
                    value={formData.description}
                    onChange={handleInputChange}
                    rows={4}
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="price">Price (₦)</Label>
                    <Input
                      id="price"
                      name="price"
                      type="number"
                      placeholder="8500"
                      value={formData.price}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="location">Your Location (LGA)</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select LGA" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="benin-city">Benin City</SelectItem>
                        <SelectItem value="owan-west">Owan West</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 4: Preview */}
          {step === 4 && (
            <Card>
              <CardHeader>
                <CardTitle>Review Your Listing</CardTitle>
                <CardDescription>Make sure everything looks good before submitting</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-4 gap-2">
                  {formData.photos.map((photo, index) => (
                    <img
                      key={index}
                      src={photo || "/placeholder.svg"}
                      alt={`Product ${index + 1}`}
                      className="w-full aspect-square object-cover rounded"
                    />
                  ))}
                </div>

                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-muted-foreground">Category</p>
                    <Badge className="mt-1">{formData.category}</Badge>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Product</p>
                    <p className="font-semibold text-lg">{formData.title}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Description</p>
                    <p className="text-sm">{formData.description}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Price</p>
                      <p className="font-bold text-primary text-lg">₦{formData.price}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Location</p>
                      <p className="font-semibold">{formData.location}</p>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-muted-foreground bg-muted p-3 rounded">
                  ℹ️ Your listing will be reviewed by our team within 24 hours to ensure it meets Edo Market standards.
                  You'll receive a notification once it's approved.
                </p>
              </CardContent>
            </Card>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-3 mt-6">
            {step > 1 && (
              <Button type="button" variant="outline" onClick={() => setStep(step - 1)} className="flex-1">
                Back
              </Button>
            )}
            {step < 4 ? (
              <Button
                type="button"
                onClick={() => setStep(step + 1)}
                disabled={!canProceed()}
                className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Next <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button type="submit" className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90">
                Submit for Approval
              </Button>
            )}
          </div>
        </form>

        {/* Help Section */}
        <Card className="mt-8 bg-primary/5 border-primary/20">
          <CardContent className="p-4">
            <p className="text-sm font-semibold mb-2">Need Help?</p>
            <p className="text-xs text-muted-foreground">
              Check the{" "}
              <Link href="/help" className="text-primary underline">
                Help Center
              </Link>{" "}
              for tips on taking great product photos and writing descriptions.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
