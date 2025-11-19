"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Package, Plus, Search, AlertTriangle, TrendingDown, TrendingUp, Edit, Trash2, Camera } from "lucide-react"

export function StockPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [addItemDialog, setAddItemDialog] = useState(false)
  const [editItemDialog, setEditItemDialog] = useState(false)
  const [selectedItem, setSelectedItem] = useState(null)

  const stockItems = [
    {
      id: 1,
      name: "Basmati Rice",
      stock: 5,
      unit: "kg",
      price: 120,
      status: "low",
      category: "Grains",
      supplier: "Local Supplier",
    },
    {
      id: 2,
      name: "Toor Dal",
      stock: 25,
      unit: "kg",
      price: 180,
      status: "good",
      category: "Pulses",
      supplier: "Wholesale Market",
    },
    {
      id: 3,
      name: "Sunflower Oil",
      stock: 8,
      unit: "liters",
      price: 140,
      status: "medium",
      category: "Oil",
      supplier: "Brand Distributor",
    },
    {
      id: 4,
      name: "Wheat Flour",
      stock: 2,
      unit: "kg",
      price: 45,
      status: "low",
      category: "Grains",
      supplier: "Local Mill",
    },
    {
      id: 5,
      name: "Sugar",
      stock: 15,
      unit: "kg",
      price: 50,
      status: "good",
      category: "Sweeteners",
      supplier: "Sugar Mill",
    },
    {
      id: 6,
      name: "Tea Powder",
      stock: 3,
      unit: "kg",
      price: 300,
      status: "low",
      category: "Beverages",
      supplier: "Tea Company",
    },
    {
      id: 7,
      name: "Salt",
      stock: 20,
      unit: "kg",
      price: 25,
      status: "good",
      category: "Spices",
      supplier: "Salt Works",
    },
    {
      id: 8,
      name: "Turmeric Powder",
      stock: 12,
      unit: "kg",
      price: 200,
      status: "good",
      category: "Spices",
      supplier: "Spice Trader",
    },
  ]

  const filteredItems = stockItems.filter(
    (item) =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const lowStockItems = stockItems.filter((item) => item.status === "low")
  const totalValue = stockItems.reduce((sum, item) => sum + item.stock * item.price, 0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-4">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Stock Management</h1>
        <p className="text-gray-600">Manage your inventory and track stock levels</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card className="border-2 border-blue-200">
          <CardContent className="p-4 text-center">
            <Package className="w-8 h-8 text-blue-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-blue-600">{stockItems.length}</div>
            <div className="text-xs text-gray-600">Total Items</div>
          </CardContent>
        </Card>

        <Card className="border-2 border-red-200">
          <CardContent className="p-4 text-center">
            <AlertTriangle className="w-8 h-8 text-red-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-red-600">{lowStockItems.length}</div>
            <div className="text-xs text-gray-600">Low Stock</div>
          </CardContent>
        </Card>

        <Card className="border-2 border-green-200">
          <CardContent className="p-4 text-center">
            <TrendingUp className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-green-600">₹{totalValue.toLocaleString()}</div>
            <div className="text-xs text-gray-600">Total Value</div>
          </CardContent>
        </Card>

        <Card className="border-2 border-orange-200">
          <CardContent className="p-4 text-center">
            <TrendingDown className="w-8 h-8 text-orange-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-orange-600">8</div>
            <div className="text-xs text-gray-600">Categories</div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Add */}
      <div className="flex gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
          <Input
            placeholder="Search items or categories..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Dialog open={addItemDialog} onOpenChange={setAddItemDialog}>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="w-4 h-4 mr-2" />
              Add Item
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Stock Item</DialogTitle>
              <DialogDescription>Enter details for the new inventory item.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="item-name" className="text-right">
                  Name
                </Label>
                <Input id="item-name" placeholder="Item name" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="item-category" className="text-right">
                  Category
                </Label>
                <Input id="item-category" placeholder="Category" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="item-stock" className="text-right">
                  Stock
                </Label>
                <Input id="item-stock" type="number" placeholder="0" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="item-price" className="text-right">
                  Price
                </Label>
                <div className="col-span-3 flex items-center">
                  <span className="mr-2">₹</span>
                  <Input id="item-price" type="number" placeholder="0.00" className="flex-1" />
                </div>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="item-supplier" className="text-right">
                  Supplier
                </Label>
                <Input id="item-supplier" placeholder="Supplier name" className="col-span-3" />
              </div>
            </div>
            <DialogFooter>
              <Button className="bg-blue-600 hover:bg-blue-700">Add Item</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Low Stock Alert */}
      {lowStockItems.length > 0 && (
        <Card className="border-2 border-red-200 bg-red-50 mb-6">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-red-700">
              <AlertTriangle className="w-5 h-5" />
              Low Stock Alert
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {lowStockItems.map((item) => (
                <div key={item.id} className="flex items-center justify-between bg-white rounded-lg p-3">
                  <span className="font-medium">{item.name}</span>
                  <Badge variant="destructive">
                    {item.stock} {item.unit} remaining
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Stock Items List */}
      <Card className="border-2 border-blue-200">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <Package className="w-5 h-5 text-blue-600" />
            Inventory Items
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {filteredItems.map((item) => (
            <div key={item.id} className="flex items-center justify-between bg-gray-50 rounded-lg p-4">
              <div className="flex items-center gap-4">
                <div
                  className={`w-4 h-4 rounded-full ${
                    item.status === "low" ? "bg-red-500" : item.status === "medium" ? "bg-yellow-500" : "bg-green-500"
                  }`}
                />
                <div>
                  <div className="font-semibold">{item.name}</div>
                  <div className="text-sm text-gray-600">
                    {item.category} • {item.supplier}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <div className="font-semibold">
                    {item.stock} {item.unit}
                  </div>
                  <div className="text-sm text-gray-600">
                    ₹{item.price}/{item.unit}
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setSelectedItem(item)
                      setEditItemDialog(true)
                    }}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="fixed bottom-24 right-4 space-y-3">
        <Button size="lg" className="w-14 h-14 rounded-full bg-green-600 hover:bg-green-700 shadow-lg">
          <Camera className="w-6 h-6" />
        </Button>
      </div>
    </div>
  )
}

export default StockPage
