"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"
import { Users, Gift, DollarSign, Download, Mail, Eye, Settings, LogOut, Wine, Flower2 } from "lucide-react"
import type { Reservation, MoneyDonation } from "@/lib/types"
import { ProtectedRoute } from "@/components/protected-route"
import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"

function AdminDashboardContent() {
  const { logout, user } = useAuth()
  const router = useRouter()

  const [reservations] = useState<Reservation[]>([
    {
      id: "1",
      itemId: "1",
      guestName: "John Smith",
      guestEmail: "john@example.com",
      guestPhone: "+1 (555) 123-4567",
      quantity: 1,
      includeWine: true,
      includeFlowers: false,
      message: "Happy birthday Sarah! Hope you love the wine collection.",
      createdAt: new Date("2024-01-15T10:30:00"),
    },
    {
      id: "2",
      itemId: "2",
      guestName: "Emily Johnson",
      guestEmail: "emily@example.com",
      quantity: 1,
      includeWine: false,
      includeFlowers: true,
      message: "Wishing you the most wonderful birthday!",
      createdAt: new Date("2024-01-14T15:45:00"),
    },
    {
      id: "3",
      itemId: "3",
      guestName: "Michael Brown",
      guestEmail: "michael@example.com",
      guestPhone: "+1 (555) 987-6543",
      quantity: 1,
      includeWine: false,
      includeFlowers: false,
      message: "Perfect for your morning coffee routine!",
      createdAt: new Date("2024-01-13T09:15:00"),
    },
  ])

  const [donations] = useState<MoneyDonation[]>([
    {
      id: "1",
      guestName: "David Wilson",
      guestEmail: "david@example.com",
      amount: 100,
      currency: "USD",
      transferType: "international",
      message: "Have an amazing birthday celebration!",
      createdAt: new Date("2024-01-16T14:20:00"),
    },
    {
      id: "2",
      guestName: "Anna Petrov",
      guestEmail: "anna@example.com",
      amount: 75,
      currency: "USD",
      transferType: "belarus",
      message: "Many happy returns of the day!",
      createdAt: new Date("2024-01-12T11:30:00"),
    },
  ])

  const wishlistItems = [
    { id: "1", title: "Vintage Wine Collection", reserved: 1, total: 2 },
    { id: "2", title: "Fresh Flower Bouquet", reserved: 1, total: 3 },
    { id: "3", title: "Artisan Coffee Set", reserved: 1, total: 1 },
  ]

  const totalReservations = reservations.length
  const totalDonations = donations.reduce((sum, donation) => sum + donation.amount, 0)
  const totalGuests = new Set([...reservations.map((r) => r.guestEmail), ...donations.map((d) => d.guestEmail)]).size
  const wineAddOns = reservations.filter((r) => r.includeWine).length
  const flowerAddOns = reservations.filter((r) => r.includeFlowers).length

  const itemReservationData = wishlistItems.map((item) => ({
    name: item.title.split(" ").slice(0, 2).join(" "),
    reserved: item.reserved,
    available: item.total - item.reserved,
  }))

  const donationData = [
    { name: "Belarus", value: donations.filter((d) => d.transferType === "belarus").length },
    { name: "International", value: donations.filter((d) => d.transferType === "international").length },
  ]

  const COLORS = ["#8b5cf6", "#ec4899"]

  const exportData = () => {
    const data = {
      reservations,
      donations,
      summary: {
        totalReservations,
        totalDonations,
        totalGuests,
        wineAddOns,
        flowerAddOns,
      },
    }

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `birthday-wishlist-data-${new Date().toISOString().split("T")[0]}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleLogout = async () => {
    try {
      await logout()
      router.push("/admin/login")
    } catch (error) {
      console.error("Logout failed:", error)
    }
  }

  const handleViewPublicPage = () => {
    window.open("/", "_blank")
  }

  const handleGoToWishlistManagement = () => {
    router.push("/admin")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-3 sm:px-4 lg:px-6 py-4 sm:py-6 lg:py-8">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 sm:gap-0 mb-6 sm:mb-8">
          <div className="flex-1">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">Admin Dashboard</h1>
            <p className="text-gray-600 mt-1 dark:text-gray-300 text-sm sm:text-base">
              Welcome {user?.email} - Monitor Sarah's birthday wishlist activity
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            <Button
              variant="outline"
              size="sm"
              className="gap-1.5 sm:gap-2 bg-transparent text-xs sm:text-sm px-2 sm:px-4"
              onClick={handleGoToWishlistManagement}
            >
              <Settings className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="hidden xs:inline">Manage </span>Items
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="gap-1.5 sm:gap-2 bg-transparent text-xs sm:text-sm px-2 sm:px-4"
              onClick={handleViewPublicPage}
            >
              <Eye className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="hidden xs:inline">View </span>Public
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="gap-1.5 sm:gap-2 bg-transparent text-xs sm:text-sm px-2 sm:px-4"
              onClick={exportData}
            >
              <Download className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">Export</span>
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="gap-1.5 sm:gap-2 bg-transparent text-xs sm:text-sm px-2 sm:px-4"
              onClick={handleLogout}
            >
              <LogOut className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">Logout</span>
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 mb-6 sm:mb-8">
          <Card>
            <CardContent className="p-3 sm:p-4 lg:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-lg sm:text-xl lg:text-2xl font-bold text-blue-600">{totalGuests}</div>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Total Guests</p>
                </div>
                <Users className="w-5 h-5 sm:w-6 sm:w-6 lg:w-8 lg:h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-3 sm:p-4 lg:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-lg sm:text-xl lg:text-2xl font-bold text-green-600">{totalReservations}</div>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Gift Reservations</p>
                </div>
                <Gift className="w-5 h-5 sm:w-6 sm:w-6 lg:w-8 lg:h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="col-span-2 sm:col-span-1">
            <CardContent className="p-3 sm:p-4 lg:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-lg sm:text-xl lg:text-2xl font-bold text-purple-600">${totalDonations}</div>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Money Donations</p>
                </div>
                <DollarSign className="w-5 h-5 sm:w-6 sm:w-6 lg:w-8 lg:h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-3 sm:p-4 lg:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-lg sm:text-xl lg:text-2xl font-bold text-orange-600">{wineAddOns}</div>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Wine Add-ons</p>
                </div>
                <Wine className="w-5 h-5 sm:w-6 sm:w-6 lg:w-8 lg:h-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-3 sm:p-4 lg:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-lg sm:text-xl lg:text-2xl font-bold text-pink-600">{flowerAddOns}</div>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Flower Add-ons</p>
                </div>
                <Flower2 className="w-5 h-5 sm:w-6 sm:w-6 lg:w-8 lg:h-8 text-pink-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <Card>
            <CardHeader className="p-4 sm:p-6">
              <CardTitle className="text-base sm:text-lg">Item Reservations</CardTitle>
              <CardDescription className="text-xs sm:text-sm">Reserved vs Available items</CardDescription>
            </CardHeader>
            <CardContent className="p-4 sm:p-6 pt-0">
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={itemReservationData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" fontSize={12} />
                  <YAxis fontSize={12} />
                  <Tooltip />
                  <Bar dataKey="reserved" fill="#ec4899" name="Reserved" />
                  <Bar dataKey="available" fill="#e5e7eb" name="Available" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="p-4 sm:p-6">
              <CardTitle className="text-base sm:text-lg">Donation Types</CardTitle>
              <CardDescription className="text-xs sm:text-sm">Belarus vs International transfers</CardDescription>
            </CardHeader>
            <CardContent className="p-4 sm:p-6 pt-0">
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={donationData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    fontSize={12}
                  >
                    {donationData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="reservations" className="space-y-4">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="reservations" className="text-xs sm:text-sm">
              Reservations
            </TabsTrigger>
            <TabsTrigger value="donations" className="text-xs sm:text-sm">
              Donations
            </TabsTrigger>
            <TabsTrigger value="activity" className="text-xs sm:text-sm">
              Activity
            </TabsTrigger>
          </TabsList>

          <TabsContent value="reservations">
            <Card>
              <CardHeader className="p-4 sm:p-6">
                <CardTitle className="text-base sm:text-lg">Gift Reservations</CardTitle>
                <CardDescription className="text-xs sm:text-sm">
                  All gift reservations with guest details
                </CardDescription>
              </CardHeader>
              <CardContent className="p-0 sm:p-6">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="text-xs sm:text-sm">Guest</TableHead>
                        <TableHead className="text-xs sm:text-sm">Item</TableHead>
                        <TableHead className="text-xs sm:text-sm hidden sm:table-cell">Add-ons</TableHead>
                        <TableHead className="text-xs sm:text-sm hidden md:table-cell">Message</TableHead>
                        <TableHead className="text-xs sm:text-sm">Date</TableHead>
                        <TableHead className="text-xs sm:text-sm">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {reservations.map((reservation) => {
                        const item = wishlistItems.find((i) => i.id === reservation.itemId)
                        return (
                          <TableRow key={reservation.id}>
                            <TableCell className="p-2 sm:p-4">
                              <div>
                                <div className="font-medium text-xs sm:text-sm">{reservation.guestName}</div>
                                <div className="text-xs text-gray-500">{reservation.guestEmail}</div>
                                {reservation.guestPhone && (
                                  <div className="text-xs text-gray-500 hidden sm:block">{reservation.guestPhone}</div>
                                )}
                              </div>
                            </TableCell>
                            <TableCell className="p-2 sm:p-4">
                              <div>
                                <div className="font-medium text-xs sm:text-sm">{item?.title}</div>
                                <div className="text-xs text-gray-500">Qty: {reservation.quantity}</div>
                              </div>
                            </TableCell>
                            <TableCell className="p-2 sm:p-4 hidden sm:table-cell">
                              <div className="flex gap-1">
                                {reservation.includeWine && (
                                  <Badge variant="outline" className="text-purple-600 border-purple-200 text-xs">
                                    Wine
                                  </Badge>
                                )}
                                {reservation.includeFlowers && (
                                  <Badge variant="outline" className="text-pink-600 border-pink-200 text-xs">
                                    Flowers
                                  </Badge>
                                )}
                                {!reservation.includeWine && !reservation.includeFlowers && (
                                  <span className="text-gray-400 text-xs">None</span>
                                )}
                              </div>
                            </TableCell>
                            <TableCell className="max-w-xs p-2 sm:p-4 hidden md:table-cell">
                              <div className="truncate text-xs sm:text-sm" title={reservation.message}>
                                {reservation.message || "No message"}
                              </div>
                            </TableCell>
                            <TableCell className="p-2 sm:p-4 text-xs sm:text-sm">
                              {reservation.createdAt.toLocaleDateString()}
                            </TableCell>
                            <TableCell className="p-2 sm:p-4">
                              <Button variant="outline" size="sm">
                                <Mail className="w-3 h-3 sm:w-4 sm:h-4" />
                              </Button>
                            </TableCell>
                          </TableRow>
                        )
                      })}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="donations">
            <Card>
              <CardHeader className="p-4 sm:p-6">
                <CardTitle className="text-base sm:text-lg">Money Donations</CardTitle>
                <CardDescription className="text-xs sm:text-sm">
                  All monetary contributions via bank transfer
                </CardDescription>
              </CardHeader>
              <CardContent className="p-0 sm:p-6">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="text-xs sm:text-sm">Donor</TableHead>
                        <TableHead className="text-xs sm:text-sm">Amount</TableHead>
                        <TableHead className="text-xs sm:text-sm hidden sm:table-cell">Transfer Type</TableHead>
                        <TableHead className="text-xs sm:text-sm hidden md:table-cell">Message</TableHead>
                        <TableHead className="text-xs sm:text-sm">Date</TableHead>
                        <TableHead className="text-xs sm:text-sm">Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {donations.map((donation) => (
                        <TableRow key={donation.id}>
                          <TableCell className="p-2 sm:p-4">
                            <div>
                              <div className="font-medium text-xs sm:text-sm">{donation.guestName}</div>
                              <div className="text-xs text-gray-500">{donation.guestEmail}</div>
                            </div>
                          </TableCell>
                          <TableCell className="p-2 sm:p-4">
                            <div className="font-medium text-green-600 text-xs sm:text-sm">
                              ${donation.amount} {donation.currency}
                            </div>
                          </TableCell>
                          <TableCell className="p-2 sm:p-4 hidden sm:table-cell">
                            <Badge
                              variant={donation.transferType === "belarus" ? "default" : "secondary"}
                              className="text-xs"
                            >
                              {donation.transferType === "belarus" ? "Belarus" : "International"}
                            </Badge>
                          </TableCell>
                          <TableCell className="max-w-xs p-2 sm:p-4 hidden md:table-cell">
                            <div className="truncate text-xs sm:text-sm" title={donation.message}>
                              {donation.message || "No message"}
                            </div>
                          </TableCell>
                          <TableCell className="p-2 sm:p-4 text-xs sm:text-sm">
                            {donation.createdAt.toLocaleDateString()}
                          </TableCell>
                          <TableCell className="p-2 sm:p-4">
                            <Badge variant="outline" className="text-orange-600 border-orange-200 text-xs">
                              Pending
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="activity">
            <Card>
              <CardHeader className="p-4 sm:p-6">
                <CardTitle className="text-base sm:text-lg">Recent Activity</CardTitle>
                <CardDescription className="text-xs sm:text-sm">Latest reservations and donations</CardDescription>
              </CardHeader>
              <CardContent className="p-4 sm:p-6">
                <div className="space-y-3 sm:space-y-4">
                  {[...reservations, ...donations]
                    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
                    .slice(0, 10)
                    .map((activity) => (
                      <div key={activity.id} className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 border rounded-lg">
                        <div className="flex-shrink-0">
                          {"itemId" in activity ? (
                            <Gift className="w-4 h-4 sm:w-5 sm:h-5 text-pink-600" />
                          ) : (
                            <DollarSign className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-sm sm:text-base">{activity.guestName}</div>
                          <div className="text-xs sm:text-sm text-gray-600 truncate">
                            {"itemId" in activity
                              ? `Reserved a gift${activity.includeWine ? " with wine" : ""}${activity.includeFlowers ? " with flowers" : ""}`
                              : `Donated $${activity.amount} via ${activity.transferType} transfer`}
                          </div>
                        </div>
                        <div className="text-xs sm:text-sm text-gray-500 flex-shrink-0">
                          {activity.createdAt.toLocaleDateString()}
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

export default function AdminDashboard() {
  return (
    <ProtectedRoute>
      <AdminDashboardContent />
    </ProtectedRoute>
  )
}
