"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Mic, Globe, Package, Users, IndianRupee, MessageCircle, TrendingUp, WifiOff, Home, Plus, AlertTriangle, Sparkles, Upload, FileText, Banknote } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import { StockPage } from "./stock-page"
import { StaffPage } from "./staff-page"
import { FinancePage } from "./finance-page"
import { ChatPage } from "./chat-page"

export default function RuralBusinessAssistant() {
  const [isOffline, setIsOffline] = useState(false)
  const [selectedLanguage, setSelectedLanguage] = useState("English")

  const [activeTab, setActiveTab] = useState("home")

  const [uploadDialogOpen, setUploadDialogOpen] = useState(false)
  const [createBillDialogOpen, setCreateBillDialogOpen] = useState(false)
  const [inventoryDialogOpen, setInventoryDialogOpen] = useState(false)
  const [staffDialogOpen, setStaffDialogOpen] = useState(false)
  const [chatDialogOpen, setChatDialogOpen] = useState(false)

  const languages = ["हिंदी", "English", "தமிழ்", "ಕನ್ನಡ", "తెలుగు"]

  const handleNavigation = (tabId: string) => {
    setActiveTab(tabId)
    // In a real app, you would use Next.js router here
    // For demo purposes, we'll show different content based on activeTab
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-green-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b-2 border-orange-200 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-green-500 rounded-full flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">Business Genie</h1>
              <p className="text-sm text-gray-600">Your Smart Assistant</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Language Toggle */}
            <select
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              className="bg-orange-100 border-2 border-orange-300 rounded-lg px-3 py-2 text-sm font-medium"
            >
              {languages.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>

            {/* Offline Indicator */}
            {isOffline && (
              <Badge variant="destructive" className="flex items-center gap-1">
                <WifiOff className="w-3 h-3" />
                Offline
              </Badge>
            )}
          </div>
        </div>
      </header>

      {/* Voice Input Bar */}
      <div className="p-4 bg-white border-b">
        <div className="flex items-center gap-3 bg-gradient-to-r from-orange-100 to-green-100 rounded-2xl p-3">
          <Button size="lg" className="bg-orange-500 hover:bg-orange-600 rounded-full p-3">
            <Mic className="w-6 h-6" />
          </Button>
          <div className="flex-1">
            <p className="text-sm text-gray-600">Ask by Voice</p>
            <p className="text-xs text-gray-500">"Order 10kg rice" or "Show today's accounts"</p>
          </div>
          <Globe className="w-5 h-5 text-orange-500" />
        </div>
      </div>

      {/* Main Content */}
      <main className="p-4 space-y-6 pb-24">
        {activeTab === "home" && (
          <>
            {/* Daily Insights Card */}
            <Card className="border-2 border-green-200 bg-gradient-to-r from-green-50 to-blue-50">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-green-700">
                  <TrendingUp className="w-5 h-5" />
                  Today's Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-white rounded-lg p-3 text-center">
                    <div className="text-2xl font-bold text-green-600">₹2,450</div>
                    <div className="text-xs text-gray-600">Today's Sales</div>
                  </div>
                  <div className="bg-white rounded-lg p-3 text-center">
                    <div className="text-2xl font-bold text-orange-600">15</div>
                    <div className="text-xs text-gray-600">Customers</div>
                  </div>
                </div>
                <div className="bg-yellow-100 rounded-lg p-3 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-yellow-600" />
                  <span className="text-sm text-yellow-800">Rice low - 5kg remaining</span>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions Grid */}
            <div className="grid grid-cols-2 gap-4">
              {/* Inventory Card */}
              <Card className="border-2 border-blue-200 hover:shadow-lg transition-shadow">
                <Dialog open={inventoryDialogOpen} onOpenChange={setInventoryDialogOpen}>
                  <DialogTrigger asChild>
                    <CardContent className="p-4 text-center cursor-pointer">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                        <Package className="w-6 h-6 text-blue-600" />
                      </div>
                      <h3 className="font-semibold text-gray-800 mb-1">Stock</h3>
                      <p className="text-xs text-gray-600 mb-3">Inventory</p>
                      <Badge variant="destructive" className="text-xs">
                        3 Low Stock
                      </Badge>
                    </CardContent>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[500px]">
                    <DialogHeader>
                      <DialogTitle>Inventory Management</DialogTitle>
                      <DialogDescription>View and manage your inventory items.</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4 max-h-[60vh] overflow-y-auto">
                      {["Rice", "Lentils", "Oil", "Sugar", "Flour", "Salt", "Spices"].map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center gap-3">
                            <div
                              className={`w-3 h-3 rounded-full ${
                                idx < 2 ? "bg-red-500" : idx < 4 ? "bg-yellow-500" : "bg-green-500"
                              }`}
                            />
                            <span>{item}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Input type="number" className="w-20" defaultValue={idx + 5} />
                            <span className="text-sm text-gray-500">kg</span>
                            <Button size="sm" variant="outline">
                              Update
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                    <DialogFooter>
                      <Button className="bg-blue-600 hover:bg-blue-700">
                        <Plus className="w-4 h-4 mr-2" />
                        Add New Item
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </Card>

              {/* Staff Scheduler */}
              <Card className="border-2 border-purple-200 hover:shadow-lg transition-shadow">
                <Dialog open={staffDialogOpen} onOpenChange={setStaffDialogOpen}>
                  <DialogTrigger asChild>
                    <CardContent className="p-4 text-center cursor-pointer">
                      <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                        <Users className="w-6 h-6 text-purple-600" />
                      </div>
                      <h3 className="font-semibold text-gray-800 mb-1">Staff</h3>
                      <p className="text-xs text-gray-600 mb-3">Employees</p>
                      <Badge variant="secondary" className="text-xs">
                        4 On Duty
                      </Badge>
                    </CardContent>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[500px]">
                    <DialogHeader>
                      <DialogTitle>Staff Management</DialogTitle>
                      <DialogDescription>Schedule and manage your staff.</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                      <div className="grid grid-cols-7 gap-1 text-center">
                        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
                          <div key={day} className="text-sm font-medium">
                            {day}
                          </div>
                        ))}
                        {Array.from({ length: 21 }).map((_, idx) => (
                          <div
                            key={idx}
                            className={`aspect-square border rounded-md flex items-center justify-center text-xs
                  ${idx % 7 === 5 || idx % 7 === 6 ? "bg-purple-50" : ""}
                  ${[2, 5, 8, 11, 14, 17, 20].includes(idx) ? "border-purple-300 bg-purple-100" : ""}
                `}
                          >
                            {Math.floor(idx / 7) + 1}
                          </div>
                        ))}
                      </div>
                      <div className="space-y-2">
                        <h4 className="font-medium">Staff on Duty Today</h4>
                        {["Rahul", "Priya", "Amit", "Neha"].map((name, idx) => (
                          <div key={idx} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                            <span>{name}</span>
                            <Badge variant="outline" className="bg-purple-100">
                              9 AM - 5 PM
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </div>
                    <DialogFooter>
                      <Button className="bg-purple-600 hover:bg-purple-700">Schedule Staff</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </Card>

              {/* Financial Assistant */}
              <Card className="border-2 border-green-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-4 text-center">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <IndianRupee className="w-6 h-6 text-green-600" />
                  </div>
                  <h3 className="font-semibold text-gray-800 mb-1">Accounts</h3>
                  <p className="text-xs text-gray-600 mb-3">Finances</p>
                  <Badge variant="default" className="text-xs bg-green-100 text-green-800">
                    ₹15,230
                  </Badge>
                </CardContent>
              </Card>

              {/* Customer Chat */}
              <Card className="border-2 border-orange-200 hover:shadow-lg transition-shadow">
                <Dialog open={chatDialogOpen} onOpenChange={setChatDialogOpen}>
                  <DialogTrigger asChild>
                    <CardContent className="p-4 text-center cursor-pointer">
                      <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                        <MessageCircle className="w-6 h-6 text-orange-600" />
                      </div>
                      <h3 className="font-semibold text-gray-800 mb-1">Chat</h3>
                      <p className="text-xs text-gray-600 mb-3">Customer Chat</p>
                      <Badge variant="destructive" className="text-xs">
                        2 New
                      </Badge>
                    </CardContent>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[500px]">
                    <DialogHeader>
                      <DialogTitle>Customer Chat</DialogTitle>
                      <DialogDescription>Respond to customer inquiries.</DialogDescription>
                    </DialogHeader>
                    <div className="flex flex-col h-[400px]">
                      <div className="flex-1 overflow-y-auto p-4 space-y-4">
                        <div className="flex justify-start">
                          <div className="bg-gray-100 rounded-lg p-3 max-w-[80%]">
                            <p className="text-sm">Hello, do you have rice in stock?</p>
                            <span className="text-xs text-gray-500">10:30 AM</span>
                          </div>
                        </div>
                        <div className="flex justify-end">
                          <div className="bg-orange-100 rounded-lg p-3 max-w-[80%]">
                            <p className="text-sm">Yes, we have rice available. How many kg do you need?</p>
                            <span className="text-xs text-gray-500">10:32 AM</span>
                          </div>
                        </div>
                        <div className="flex justify-start">
                          <div className="bg-gray-100 rounded-lg p-3 max-w-[80%]">
                            <p className="text-sm">I need 5kg. What's the price?</p>
                            <span className="text-xs text-gray-500">10:33 AM</span>
                          </div>
                        </div>
                      </div>
                      <div className="border-t p-4">
                        <div className="flex gap-2">
                          <Input placeholder="Type your message..." className="flex-1" />
                          <Button className="bg-orange-500 hover:bg-orange-600">Send</Button>
                        </div>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </Card>
            </div>

            {/* Inventory Dashboard */}
            <Card className="border-2 border-blue-200">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Package className="w-5 h-5 text-blue-600" />
                    Stock Dashboard
                  </div>
                  <Button size="sm" className="bg-blue-500 hover:bg-blue-600">
                    <Plus className="w-4 h-4 mr-1" />
                    Add
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { item: "Rice", stock: 5, unit: "kg", status: "low" },
                  { item: "Lentils", stock: 25, unit: "kg", status: "good" },
                  { item: "Oil", stock: 8, unit: "liters", status: "medium" },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between bg-gray-50 rounded-lg p-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-3 h-3 rounded-full ${
                          item.status === "low" ? "bg-red-500" : item.status === "medium" ? "bg-yellow-500" : "bg-green-500"
                        }`}
                      />
                      <span className="font-medium">{item.item}</span>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold">
                        {item.stock} {item.unit}
                      </div>
                      {item.status === "low" && (
                        <Badge variant="destructive" className="text-xs">
                          Low Stock
                        </Badge>
                      )}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Financial Assistant */}
            <Card className="border-2 border-green-200">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2">
                  <IndianRupee className="w-5 h-5 text-green-600" />
                  Financial Assistant
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Dialog open={uploadDialogOpen} onOpenChange={setUploadDialogOpen}>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="h-20 flex-col gap-2 border-2 border-green-200">
                      <Upload className="w-6 h-6 text-green-600" />
                      <span className="text-sm">Upload Receipt</span>
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                      <DialogTitle>Upload Receipt</DialogTitle>
                      <DialogDescription>
                        Take a photo or upload an image of your receipt to automatically record expenses.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="receipt-date" className="text-right">
                          Date
                        </Label>
                        <Input
                          id="receipt-date"
                          type="date"
                          defaultValue={new Date().toISOString().split("T")[0]}
                          className="col-span-3"
                        />
                      </div>
                      <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="receipt-amount" className="text-right">
                          Amount
                        </Label>
                        <div className="col-span-3 flex items-center">
                          <span className="mr-2">₹</span>
                          <Input id="receipt-amount" placeholder="0.00" className="flex-1" />
                        </div>
                      </div>
                      <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="receipt-file" className="text-right">
                          Receipt
                        </Label>
                        <Input id="receipt-file" type="file" accept="image/*" className="col-span-3" />
                      </div>
                    </div>
                    <DialogFooter>
                      <Button type="submit" className="bg-green-600 hover:bg-green-700">
                        Upload & Process
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
                <Dialog open={createBillDialogOpen} onOpenChange={setCreateBillDialogOpen}>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="h-20 flex-col gap-2 border-2 border-blue-200">
                      <FileText className="w-6 h-6 text-blue-600" />
                      <span className="text-sm">Create Bill</span>
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                      <DialogTitle>Create New Bill</DialogTitle>
                      <DialogDescription>Generate a professional invoice for your customer.</DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="customer-name" className="text-right">
                          Customer
                        </Label>
                        <Input id="customer-name" placeholder="Customer name" className="col-span-3" />
                      </div>
                      <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="bill-items" className="text-right">
                          Items
                        </Label>
                        <div className="col-span-3 p-2 border rounded-md">
                          <div className="flex items-center justify-between mb-2">
                            <span>Rice</span>
                            <div className="flex items-center">
                              <span>2kg × ₹60</span>
                              <span className="ml-4 font-medium">₹120</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <span>Oil</span>
                            <div className="flex items-center">
                              <span>1L × ₹140</span>
                              <span className="ml-4 font-medium">₹140</span>
                            </div>
                          </div>
                          <Button variant="ghost" size="sm" className="w-full mt-2">
                            <Plus className="w-4 h-4 mr-2" />
                            Add Item
                          </Button>
                        </div>
                      </div>
                      <div className="grid grid-cols-4 items-center gap-4">
                        <div className="text-right">Total</div>
                        <div className="col-span-3 font-bold">₹260</div>
                      </div>
                    </div>
                    <DialogFooter>
                      <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                        Generate Bill
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
                <div className="bg-green-50 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <Banknote className="w-4 h-4 text-green-600" />
                    <span className="text-sm font-medium text-green-800">Loan Suggestion</span>
                  </div>
                  <p className="text-xs text-green-700">Business loan up to ₹50,000 available</p>
                </div>
              </CardContent>
            </Card>

            {/* Customer Chat Agent */}
            <Card className="border-2 border-orange-200">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="w-5 h-5 text-orange-600" />
                  Customer Chat
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { name: "Ram Sharma", message: "Is rice available?", time: "2 minutes ago", unread: true },
                  { name: "Sita Devi", message: "Thank you!", time: "10 minutes ago", unread: false },
                ].map((chat, idx) => (
                  <div key={idx} className="flex items-center gap-3 bg-gray-50 rounded-lg p-3">
                    <Avatar className="w-10 h-10">
                      <AvatarFallback className="bg-orange-100 text-orange-600">{chat.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-sm">{chat.name}</span>
                        <span className="text-xs text-gray-500">{chat.time}</span>
                      </div>
                      <p className="text-sm text-gray-600">{chat.message}</p>
                    </div>
                    {chat.unread && <div className="w-2 h-2 bg-orange-500 rounded-full" />}
                  </div>
                ))}
              </CardContent>
            </Card>
          </>
        )}

        {activeTab === "inventory" && <StockPage />}
        {activeTab === "staff" && <StaffPage />}
        {activeTab === "finance" && <FinancePage />}
        {activeTab === "chat" && <ChatPage />}
      </main>

      {/* Floating Ask Genie Button */}
      <Button
        size="lg"
        className="fixed bottom-20 right-4 w-16 h-16 rounded-full bg-gradient-to-r from-orange-500 to-green-500 hover:from-orange-600 hover:to-green-600 shadow-lg"
      >
        <Sparkles className="w-8 h-8" />
      </Button>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t-2 border-orange-200 p-2">
        <div className="flex justify-around">
          {[
            { icon: Home, label: "Home", id: "home" },
            { icon: Package, label: "Stock", id: "inventory" },
            { icon: Users, label: "Staff", id: "staff" },
            { icon: IndianRupee, label: "Finance", id: "finance" },
            { icon: MessageCircle, label: "Chat", id: "chat" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavigation(item.id)}
              className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors ${
                activeTab === item.id ? "bg-orange-100 text-orange-600" : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>

      {/* Bottom padding for fixed nav */}
      <div className="h-20" />
    </div>
  )
}
