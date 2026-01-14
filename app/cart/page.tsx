"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Trash2, Plus, Minus } from "lucide-react"
import Link from "next/link"

const mockCartItems = [
  {
    id: 1,
    product: "White Yam Tubers (10kg)",
    vendor: "Blessing's Organic Farms",
    price: 8500,
    quantity: 1,
    image: "/yam-cart.jpg",
  },
  {
    id: 2,
    product: "Handwoven Igbu Ododo Cloth",
    vendor: "Amina Textiles",
    price: 15000,
    quantity: 1,
    image: "/cloth-cart.jpg",
  },
  {
    id: 3,
    product: "Red Palm Oil (Litre)",
    vendor: "Blessing's Organic Farms",
    price: 2800,
    quantity: 2,
    image: "/oil-cart.jpg",
  },
]

export default function CartPage() {
  const [items, setItems] = useState(mockCartItems)
  const [promoCode, setPromoCode] = useState("")
  const [discount, setDiscount] = useState(0)

  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity > 0) {
      setItems(items.map((item) => (item.id === id ? { ...item, quantity: newQuantity } : item)))
    }
  }

  const removeItem = (id: number) => {
    setItems(items.filter((item) => item.id !== id))
  }

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shipping = 1500
  const total = subtotal - discount + shipping

  const handlePromoCode = () => {
    if (promoCode === "EDO10") {
      setDiscount(Math.floor(subtotal * 0.1))
    }
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-serif font-bold mb-8">Your Ekete</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            {items.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <p className="text-muted-foreground mb-4">Your Ekete is empty</p>
                  <Button asChild className="bg-primary hover:bg-primary/90">
                    <Link href="/browse">Continue Shopping</Link>
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <Card key={item.id}>
                    <CardContent className="p-4">
                      <div className="flex gap-4">
                        <img
                          src={item.image || "/placeholder.svg"}
                          alt={item.product}
                          className="w-20 h-20 object-cover rounded"
                        />

                        <div className="flex-1">
                          <h3 className="font-semibold">{item.product}</h3>
                          <p className="text-sm text-muted-foreground">{item.vendor}</p>
                          <p className="font-bold text-primary mt-2">₦{item.price.toLocaleString()}</p>
                        </div>

                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          >
                            <Minus className="w-4 h-4" />
                          </Button>
                          <span className="w-8 text-center">{item.quantity}</span>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          >
                            <Plus className="w-4 h-4" />
                          </Button>
                        </div>

                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeItem(item.id)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div>
            <Card className="sticky top-6">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Subtotal</span>
                    <span>₦{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm mb-4">
                    <span>Shipping</span>
                    <span>₦{shipping.toLocaleString()}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-sm mb-4 text-green-600">
                      <span>Discount</span>
                      <span>-₦{discount.toLocaleString()}</span>
                    </div>
                  )}
                </div>

                <div className="border-t pt-4 flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>₦{total.toLocaleString()}</span>
                </div>

                <div className="space-y-2 pt-4 border-t">
                  <label className="text-sm font-medium">Promo Code</label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Enter code"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                    />
                    <Button variant="outline" onClick={handlePromoCode} size="sm">
                      Apply
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground">Tip: Try "EDO10" for 10% off</p>
                </div>

                <Button asChild className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-12">
                  <Link href="/checkout">Proceed to Checkout</Link>
                </Button>

                <Button asChild variant="outline" className="w-full bg-transparent">
                  <Link href="/browse">Continue Shopping</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
