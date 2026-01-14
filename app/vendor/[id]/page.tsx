"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Star, MessageSquare } from "lucide-react"

const mockVendor = {
  id: "1",
  name: "Blessing's Organic Farms",
  avatar: "/vendor-profile-large.jpg",
  bio: "Bringing authentic Edo agricultural produce directly from our farms to your table. Over 15 years of excellence.",
  location: "Owan West, Edo State",
  followers: 1247,
  isFollowing: false,
  rating: 4.8,
  reviews: 342,
  verified: true,
}

const mockProducts = [
  {
    id: 1,
    name: "White Yam Tubers (10kg)",
    price: "₦8,500",
    category: "Agricultural Produce",
    rating: 4.9,
    image: "/yam-tubers.jpg",
  },
  {
    id: 2,
    name: "Cassava Tubers (Fresh)",
    price: "₦3,200",
    category: "Agricultural Produce",
    rating: 4.7,
    image: "/cassava-tubers.jpg",
  },
  {
    id: 3,
    name: "Red Palm Oil (Litre)",
    price: "₦2,800",
    category: "Agricultural Produce",
    rating: 4.8,
    image: "/red-palm-oil.jpg",
  },
  {
    id: 4,
    name: "Plantain Bunch (Ripe)",
    price: "₦4,200",
    category: "Agricultural Produce",
    rating: 4.6,
    image: "/plantain-bunch.jpg",
  },
]

const categories = ["All Products", "Agricultural Produce", "Traditional Foods", "Handicrafts"]

export default function VendorPage({ params }: { params: { id: string } }) {
  const [isFollowing, setIsFollowing] = useState(mockVendor.isFollowing)
  const [selectedCategory, setSelectedCategory] = useState("All Products")

  const filteredProducts =
    selectedCategory === "All Products" ? mockProducts : mockProducts.filter((p) => p.category === selectedCategory)

  return (
    <div className="min-h-screen bg-background">
      {/* Vendor Header */}
      <div className="bg-gradient-to-r from-primary/10 to-accent/10 border-b p-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-start gap-6 mb-6">
            <Avatar className="h-24 w-24 border-4 border-primary/20">
              <AvatarImage src={mockVendor.avatar || "/placeholder.svg"} alt={mockVendor.name} />
              <AvatarFallback>BO</AvatarFallback>
            </Avatar>

            <div className="flex-1">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h1 className="text-2xl font-serif font-bold">{mockVendor.name}</h1>
                  {mockVendor.verified && <Badge className="mt-2 bg-primary">Edo-Certified</Badge>}
                </div>
              </div>
              <p className="text-muted-foreground mb-2">{mockVendor.location}</p>
              <p className="text-sm mb-4">{mockVendor.bio}</p>

              <div className="flex gap-6 text-sm mb-4">
                <div>
                  <span className="font-bold text-primary">{mockVendor.followers}</span>
                  <span className="text-muted-foreground ml-1">Followers</span>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-primary text-primary" />
                  <span className="font-bold">{mockVendor.rating}</span>
                  <span className="text-muted-foreground">({mockVendor.reviews} reviews)</span>
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={() => setIsFollowing(!isFollowing)}
                  className={
                    isFollowing
                      ? "bg-muted text-foreground hover:bg-muted/80"
                      : "bg-primary text-primary-foreground hover:bg-primary/90"
                  }
                >
                  {isFollowing ? "✓ Following" : "+ Follow"}
                </Button>
                <Button variant="outline" className="gap-2 bg-transparent">
                  <MessageSquare className="w-4 h-4" />
                  Message
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Products Section */}
      <div className="max-w-6xl mx-auto p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-serif font-bold">Products</h2>
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {categories.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-square bg-muted overflow-hidden">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-4">
                <h3 className="font-semibold text-sm line-clamp-2 mb-2">{product.name}</h3>
                <p className="text-lg font-bold text-primary mb-2">{product.price}</p>
                <div className="flex items-center gap-1 mb-3">
                  <Star className="w-4 h-4 fill-primary text-primary" />
                  <span className="text-sm font-semibold">{product.rating}</span>
                </div>
                <Button size="sm" className="w-full bg-primary hover:bg-primary/90">
                  Add to Ekete
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
