"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

const mockUser = {
  name: "Blessing Okafor",
  email: "blessing@edomarket.com",
  location: "Benin City",
  avatar: "/vendor-profile-avatar.jpg",
  isVendor: true,
  followers: 247,
  following: 31,
}

const mockPurchases = [
  {
    id: 1,
    product: "Handwoven Igbu Ododo Cloth",
    seller: "Amina Textiles",
    price: "₦15,000",
    date: "Jan 10, 2025",
    status: "Delivered",
  },
  {
    id: 2,
    product: "Bronze Leopard Sculpture",
    seller: "Edo Bronze Works",
    price: "₦45,000",
    date: "Jan 5, 2025",
    status: "Delivered",
  },
]

const mockSales = [
  { id: 1, product: "Ogbono Soup Mix", price: "₦3,500", views: 234, sales: 18, status: "Active" },
  { id: 2, product: "Red Palm Oil (Litre)", price: "₦2,800", views: 156, sales: 12, status: "Active" },
]

const mockFollowers = [
  { id: 1, name: "Chioma Adeyemi", role: "Buyer", avatar: "/follower-1.jpg" },
  { id: 2, name: "Emeka Eze", role: "Buyer", avatar: "/follower-2.jpg" },
]

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("purchases")

  return (
    <div className="min-h-screen bg-background">
      {/* Profile Header */}
      <div className="bg-gradient-to-r from-primary/10 to-accent/10 border-b p-6">
        <div className="max-w-6xl mx-auto flex items-start gap-6">
          <Avatar className="h-20 w-20 border-4 border-primary/20">
            <AvatarImage src={mockUser.avatar || "/placeholder.svg"} alt={mockUser.name} />
            <AvatarFallback>BO</AvatarFallback>
          </Avatar>

          <div className="flex-1">
            <h1 className="text-2xl font-serif font-bold">{mockUser.name}</h1>
            <p className="text-muted-foreground">{mockUser.location}</p>
            {mockUser.isVendor && <Badge className="mt-2 bg-primary">Verified Seller</Badge>}

            <div className="flex gap-6 mt-4 text-sm">
              <div>
                <span className="font-bold text-primary">{mockUser.followers}</span>
                <span className="text-muted-foreground ml-1">Followers</span>
              </div>
              <div>
                <span className="font-bold text-primary">{mockUser.following}</span>
                <span className="text-muted-foreground ml-1">Following</span>
              </div>
            </div>
          </div>

          <Button asChild className="bg-primary hover:bg-primary/90">
            <Link href="/profile/edit">Edit Profile</Link>
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="max-w-6xl mx-auto p-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 border-b rounded-none bg-transparent p-0">
            <TabsTrigger
              value="purchases"
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
            >
              My Purchases
            </TabsTrigger>
            <TabsTrigger
              value="sales"
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
            >
              My Sales
            </TabsTrigger>
            <TabsTrigger
              value="followers"
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
            >
              Followers
            </TabsTrigger>
            <TabsTrigger
              value="settings"
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
            >
              Settings
            </TabsTrigger>
          </TabsList>

          {/* My Purchases */}
          <TabsContent value="purchases" className="mt-6">
            <div className="space-y-4">
              {mockPurchases.map((purchase) => (
                <Card key={purchase.id}>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold">{purchase.product}</h3>
                        <p className="text-sm text-muted-foreground">from {purchase.seller}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-primary">{purchase.price}</p>
                        <p className="text-xs text-muted-foreground">{purchase.date}</p>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <Badge variant="outline">{purchase.status}</Badge>
                      <Button variant="ghost" size="sm">
                        View Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* My Sales */}
          <TabsContent value="sales" className="mt-6">
            <div className="flex justify-end mb-4">
              <Button asChild className="bg-primary hover:bg-primary/90">
                <Link href="/sell/add">+ Add New Product</Link>
              </Button>
            </div>
            <div className="space-y-4">
              {mockSales.map((sale) => (
                <Card key={sale.id}>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold">{sale.product}</h3>
                        <p className="text-sm text-muted-foreground">{sale.price}</p>
                      </div>
                      <Badge variant="outline" className="bg-green-50 text-green-700">
                        {sale.status}
                      </Badge>
                    </div>
                    <div className="mt-3 grid grid-cols-3 gap-4 text-center text-sm py-2 bg-muted rounded">
                      <div>
                        <p className="font-semibold">{sale.views}</p>
                        <p className="text-muted-foreground">Views</p>
                      </div>
                      <div>
                        <p className="font-semibold">{sale.sales}</p>
                        <p className="text-muted-foreground">Sales</p>
                      </div>
                      <div>
                        <p className="font-semibold">₦{(sale.sales * 3500).toLocaleString()}</p>
                        <p className="text-muted-foreground">Revenue</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" className="mt-3">
                      Edit / View
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Followers */}
          <TabsContent value="followers" className="mt-6">
            <div className="space-y-3">
              {mockFollowers.map((follower) => (
                <Card key={follower.id}>
                  <CardContent className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={follower.avatar || "/placeholder.svg"} alt={follower.name} />
                        <AvatarFallback>{follower.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold">{follower.name}</p>
                        <p className="text-xs text-muted-foreground">{follower.role}</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      Message
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Settings */}
          <TabsContent value="settings" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Account Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="font-semibold mb-2">Preferred Dialect</p>
                  <select className="w-full border rounded px-3 py-2">
                    <option>English</option>
                    <option>Edo/Benin</option>
                    <option>Esan</option>
                    <option>Afemai</option>
                  </select>
                </div>
                <Button variant="outline">Change Password</Button>
                <Button variant="outline">Delete Account</Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
