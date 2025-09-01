"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Gift, Heart, Wine, Flower2, Check, Loader2, DollarSign, LogIn } from "lucide-react"
import { AILetterGenerator } from "@/components/ai-letter-generator"
import { useRouter } from "next/navigation"
import { useWishlist } from "@/lib/wishlist-context"
import { ThemeToggle } from "@/components/theme-toggle"
import { MoneyDonationModal } from "@/components/money-donation-modal"

export default function BirthdayWishlist() {
  const router = useRouter()
  const { wishlistItems, celebrantSettings, reserveItem } = useWishlist()

  const [selectedItems, setSelectedItems] = useState<string[]>([])
  const [includeWine, setIncludeWine] = useState(false)
  const [includeFlowers, setIncludeFlowers] = useState(false)
  const [showReservationForm, setShowReservationForm] = useState(false)
  const [showMoneyDonationForm, setShowMoneyDonationForm] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [guestInfo, setGuestInfo] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })

  const groupedItems = wishlistItems.reduce(
    (acc, item) => {
      if (!acc[item.category || "Uncategorized"]) {
        acc[item.category || "Uncategorized"] = []
      }
      acc[item.category || "Uncategorized"].push(item)
      return acc
    },
    {} as Record<string, typeof wishlistItems>,
  )

  const toggleItemSelection = (itemId: string) => {
    setSelectedItems((prev) => (prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]))
  }

  const handleReservation = async () => {
    setIsSubmitting(true)

    try {
      const selectedItemsData = wishlistItems.filter((item) => selectedItems.includes(item.id))

      const response = await fetch("/api/reserve-gifts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          guestName: guestInfo.name,
          guestEmail: guestInfo.email,
          guestPhone: guestInfo.phone,
          message: guestInfo.message,
          selectedItems: selectedItemsData,
          includeWine,
          includeFlowers,
        }),
      })

      if (response.ok) {
        selectedItems.forEach((itemId) => {
          reserveItem(itemId, 1)
        })

        setSelectedItems([])
        setIncludeWine(false)
        setIncludeFlowers(false)
        setGuestInfo({ name: "", email: "", phone: "", message: "" })
        setShowReservationForm(false)

        alert("🎉 Thank you! Your gifts have been reserved and confirmation emails have been sent.")
      } else {
        alert("❌ Sorry, there was an error processing your reservation. Please try again.")
      }
    } catch (error) {
      console.error("Reservation error:", error)
      alert("❌ Sorry, there was an error processing your reservation. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleMoneyDonation = async (donationData: any) => {
    setIsSubmitting(true)

    try {
      const response = await fetch("/api/donate-money", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          guestName: donationData.name,
          guestEmail: donationData.email,
          guestPhone: "",
          message: donationData.message,
          amount: donationData.amount,
          transferType: donationData.transferType,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to process donation")
      }

      alert("✅ Thank you! Bank transfer instructions have been sent to your email.")
      setShowMoneyDonationForm(false)
    } catch (error) {
      console.error("Money donation error:", error)
      alert("❌ Sorry, there was an error processing your donation request. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const selectedItemsData = wishlistItems.filter((item) => selectedItems.includes(item.id))

  return (
    <div className="min-h-screen relative">
      <div
        className="absolute inset-0 bg-cover-responsive"
        style={{
          backgroundImage: `url('${celebrantSettings.backgroundImage}')`,
        }}
      >
        <div className="absolute inset-0 bg-black/40 dark:bg-black/60" />
      </div>

      <div className="absolute top-2 left-2 sm:top-4 sm:left-4 z-20 flex gap-1 sm:gap-2">
        <Button
          onClick={() => router.push("/admin/login")}
          className="bg-white/90 hover:bg-white text-gray-900 border border-white/20 backdrop-blur-sm dark:bg-gray-900/90 dark:hover:bg-gray-900 dark:text-white dark:border-gray-700/20 text-xs sm:text-sm px-2 sm:px-4 py-1 sm:py-2"
          variant="outline"
        >
          <LogIn className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
          <span className="hidden xs:inline">Celebrant </span>Login
        </Button>
      </div>

      <div className="absolute top-2 right-2 sm:top-4 sm:right-4 z-20">
        <ThemeToggle />
      </div>

      <div className="relative z-10 container mx-auto px-3 sm:px-4 lg:px-6 py-4 sm:py-6 lg:py-8">
        <div className="text-center mb-6 sm:mb-8">
          <div className="flex flex-col items-center gap-4 sm:gap-6">
            <div className="relative">
              <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-white shadow-2xl dark:border-gray-200">
                <img
                  src={celebrantSettings.profileImage || "/placeholder.svg"}
                  alt="Birthday Celebrant"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-1 -right-1 sm:-bottom-2 sm:-right-2 bg-pink-500 text-white rounded-full p-1.5 sm:p-2">
                <Gift className="w-3 h-3 sm:w-4 sm:h-4" />
              </div>
            </div>

            <div className="text-white text-center px-2">
              <h1 className="font-bold mb-2 text-balance font-caveat text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
                {celebrantSettings.name}'s Birthday Wishlist
              </h1>
              <p className="text-white/90 text-pretty font-caveat text-lg sm:text-xl md:text-2xl">
                Help make this birthday extra special!
              </p>
              {celebrantSettings.age && (
                <p className="text-white/80 mt-1 font-caveat text-base sm:text-lg md:text-xl">
                  Turning {celebrantSettings.age}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6 sm:space-y-8 mb-6 sm:mb-8">
          {Object.entries(groupedItems).map(([category, items]) => (
            <div key={category}>
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-4">
                <h2 className="text-xl sm:text-2xl font-bold text-white">{category}</h2>
                <Badge
                  variant="secondary"
                  className="bg-white/20 text-white border-white/30 dark:bg-white/30 dark:text-white w-fit"
                >
                  {items.length} items
                </Badge>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                {items.map((item) => (
                  <Card
                    key={item.id}
                    className="bg-white/95 backdrop-blur-sm hover:bg-white/100 transition-all duration-200 dark:bg-gray-900/95 dark:hover:bg-gray-900/100"
                  >
                    <CardHeader className="pb-3 p-4 sm:p-6">
                      <div className="aspect-square rounded-lg overflow-hidden mb-3">
                        <img
                          src={item.image || "/placeholder.svg"}
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <CardTitle className="text-base sm:text-lg">{item.title}</CardTitle>
                      <CardDescription className="text-sm">{item.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="p-4 sm:p-6 pt-0">
                      <div className="flex items-center justify-between mb-4">
                        <Badge variant={item.quantity > item.reserved ? "default" : "secondary"} className="text-xs">
                          {item.quantity - item.reserved} available
                        </Badge>
                      </div>
                      <Button
                        onClick={() => toggleItemSelection(item.id)}
                        className={`w-full text-sm ${
                          selectedItems.includes(item.id)
                            ? "bg-pink-600 hover:bg-pink-700"
                            : "bg-primary hover:bg-primary/90"
                        }`}
                        disabled={item.quantity <= item.reserved}
                      >
                        <Heart className={`w-4 h-4 mr-2 ${selectedItems.includes(item.id) ? "fill-current" : ""}`} />
                        {selectedItems.includes(item.id)
                          ? "Selected"
                          : item.quantity <= item.reserved
                            ? "Reserved"
                            : "Select Gift"}
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mb-6 sm:mb-8">
          <Card className="bg-purple-50/95 backdrop-blur-sm border-purple-200 dark:bg-purple-900/95 dark:border-purple-800">
            <CardContent className="p-4 sm:p-6 text-center">
              <Wine className="w-6 h-6 sm:w-8 sm:h-8 text-purple-600 mx-auto mb-2 sm:mb-3 dark:text-purple-400" />
              <h3 className="font-semibold text-purple-800 mb-2 dark:text-purple-200 font-caveat text-base sm:text-lg">
                Wine Selection
              </h3>
              <p className="text-xs sm:text-sm text-purple-600 mb-3 sm:mb-4 dark:text-purple-300">
                Add a bottle of wine to any gift
              </p>
              <Button
                variant="outline"
                size="sm"
                className={`border-purple-300 text-purple-700 hover:bg-purple-100 bg-transparent dark:border-purple-600 dark:text-purple-300 dark:hover:bg-purple-800 text-xs sm:text-sm ${
                  includeWine ? "bg-purple-100 dark:bg-purple-800" : ""
                }`}
                onClick={() => setIncludeWine(!includeWine)}
              >
                {includeWine ? <Check className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" /> : null}
                {includeWine ? "Added" : "Add Wine"}
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-pink-50/95 backdrop-blur-sm border-pink-200 dark:bg-pink-900/95 dark:border-pink-800">
            <CardContent className="p-4 sm:p-6 text-center">
              <Flower2 className="w-6 h-6 sm:w-8 sm:h-8 text-pink-600 mx-auto mb-2 sm:mb-3 dark:text-pink-400" />
              <h3 className="font-semibold text-pink-800 mb-2 dark:text-pink-200 font-caveat text-base sm:text-lg">
                Fresh Flowers
              </h3>
              <p className="text-xs sm:text-sm text-pink-600 mb-3 sm:mb-4 dark:text-pink-300">
                Beautiful bouquet to accompany your gift
              </p>
              <Button
                variant="outline"
                size="sm"
                className={`border-pink-300 text-pink-700 hover:bg-pink-100 bg-transparent dark:border-pink-600 dark:text-pink-300 dark:hover:bg-pink-800 text-xs sm:text-sm ${
                  includeFlowers ? "bg-pink-100 dark:bg-pink-800" : ""
                }`}
                onClick={() => setIncludeFlowers(!includeFlowers)}
              >
                {includeFlowers ? <Check className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" /> : null}
                {includeFlowers ? "Added" : "Add Flowers"}
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-green-50/95 backdrop-blur-sm border-green-200 dark:bg-green-900/95 dark:border-green-800 sm:col-span-2 lg:col-span-1">
            <CardContent className="p-4 sm:p-6 text-center">
              <DollarSign className="w-6 h-6 sm:w-8 sm:h-8 text-green-600 mx-auto mb-2 sm:mb-3 dark:text-green-400" />
              <h3 className="font-semibold text-green-800 mb-2 dark:text-green-200 font-caveat text-base sm:text-lg">
                Money Gift
              </h3>
              <p className="text-xs sm:text-sm text-green-600 mb-3 sm:mb-4 dark:text-green-300">
                Contribute with a monetary gift via bank transfer
              </p>
              <Button
                variant="outline"
                size="sm"
                className="border-green-300 text-green-700 hover:bg-green-100 bg-transparent dark:border-green-600 dark:text-green-300 dark:hover:bg-green-800 text-xs sm:text-sm"
                onClick={() => setShowMoneyDonationForm(true)}
              >
                <DollarSign className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                Donate Money
              </Button>
            </CardContent>
          </Card>
        </div>

        {selectedItems.length > 0 && (
          <Card className="bg-white/95 backdrop-blur-sm dark:bg-gray-900/95">
            <CardHeader className="p-4 sm:p-6">
              <CardTitle className="text-center text-lg sm:text-xl">Your Selected Gifts</CardTitle>
            </CardHeader>
            <CardContent className="p-4 sm:p-6 pt-0">
              <div className="space-y-2 mb-4">
                {selectedItemsData.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between items-center py-2 border-b dark:border-gray-700 text-sm sm:text-base"
                  >
                    <span>{item.title}</span>
                  </div>
                ))}
                {includeWine && (
                  <div className="flex justify-between items-center py-2 border-b text-purple-700 dark:text-purple-300 dark:border-gray-700 text-sm sm:text-base">
                    <span>Wine Selection</span>
                  </div>
                )}
                {includeFlowers && (
                  <div className="flex justify-between items-center py-2 border-b text-pink-700 dark:text-pink-300 dark:border-gray-700 text-sm sm:text-base">
                    <span>Fresh Flowers</span>
                  </div>
                )}
              </div>

              <div className="flex flex-col sm:flex-row gap-2 mb-4">
                <AILetterGenerator guestName={guestInfo.name} selectedItems={selectedItemsData} />
              </div>

              <Button
                className="w-full bg-pink-600 hover:bg-pink-700 text-white"
                onClick={() => setShowReservationForm(true)}
              >
                Reserve Selected Gifts
              </Button>
            </CardContent>
          </Card>
        )}
      </div>

      <Dialog open={showReservationForm} onOpenChange={setShowReservationForm}>
        <DialogContent className="w-[95vw] max-w-md max-h-[95vh] overflow-y-auto mx-auto">
          <DialogHeader className="pb-4">
            <DialogTitle className="text-lg sm:text-xl">Reserve Your Gifts</DialogTitle>
            <DialogDescription className="text-sm">
              Please provide your details to reserve the selected gifts.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="guest-name" className="text-sm font-medium">
                Your Name *
              </Label>
              <Input
                id="guest-name"
                value={guestInfo.name}
                onChange={(e) => setGuestInfo({ ...guestInfo, name: e.target.value })}
                placeholder="Enter your full name"
                className="mt-1"
                required
              />
            </div>
            <div>
              <Label htmlFor="guest-email" className="text-sm font-medium">
                Email Address *
              </Label>
              <Input
                id="guest-email"
                type="email"
                value={guestInfo.email}
                onChange={(e) => setGuestInfo({ ...guestInfo, email: e.target.value })}
                placeholder="your.email@example.com"
                className="mt-1"
                required
              />
            </div>
            <div>
              <Label htmlFor="guest-phone" className="text-sm font-medium">
                Phone Number (optional)
              </Label>
              <Input
                id="guest-phone"
                value={guestInfo.phone}
                onChange={(e) => setGuestInfo({ ...guestInfo, phone: e.target.value })}
                placeholder="+1 (555) 123-4567"
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="guest-message" className="text-sm font-medium">
                Personal Message (optional)
              </Label>
              <Textarea
                id="guest-message"
                value={guestInfo.message}
                onChange={(e) => setGuestInfo({ ...guestInfo, message: e.target.value })}
                placeholder="Write a birthday message..."
                rows={3}
                className="mt-1 resize-none"
              />
            </div>

            <div className="bg-gray-50 p-3 sm:p-4 rounded-lg dark:bg-gray-800">
              <h4 className="font-semibold mb-2 text-sm sm:text-base">Reservation Summary:</h4>
              <div className="space-y-1 text-xs sm:text-sm">
                {selectedItemsData.map((item) => (
                  <div key={item.id} className="flex justify-between">
                    <span>{item.title}</span>
                  </div>
                ))}
                {includeWine && (
                  <div className="flex justify-between text-purple-700 dark:text-purple-300">
                    <span>Wine Selection</span>
                  </div>
                )}
                {includeFlowers && (
                  <div className="flex justify-between text-pink-700 dark:text-pink-300">
                    <span>Fresh Flowers</span>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-purple-50 p-3 sm:p-4 rounded-lg border border-purple-200 dark:bg-purple-900/50 dark:border-purple-800">
              <h4 className="font-semibold text-purple-800 mb-2 dark:text-purple-200 text-sm sm:text-base">
                Add a Personal Touch
              </h4>
              <p className="text-xs sm:text-sm text-purple-600 mb-3 dark:text-purple-300">
                Generate a beautiful AI-written letter to accompany your gift!
              </p>
              <AILetterGenerator guestName={guestInfo.name} selectedItems={selectedItemsData} />
            </div>

            <div className="flex flex-col sm:flex-row gap-2 pt-4">
              <Button
                onClick={handleReservation}
                className="flex-1 bg-pink-600 hover:bg-pink-700 text-sm"
                disabled={!guestInfo.name || !guestInfo.email || isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Processing...
                  </>
                ) : (
                  "Confirm Reservation"
                )}
              </Button>
              <Button
                variant="outline"
                onClick={() => setShowReservationForm(false)}
                className="flex-1 text-sm"
                disabled={isSubmitting}
              >
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <MoneyDonationModal
        isOpen={showMoneyDonationForm}
        onClose={() => setShowMoneyDonationForm(false)}
        onSubmit={handleMoneyDonation}
        isSubmitting={isSubmitting}
      />
    </div>
  )
}
