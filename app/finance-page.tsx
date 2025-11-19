"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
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
import { IndianRupee, TrendingUp, TrendingDown, Upload, FileText, CreditCard, Banknote, Calculator, PieChart, Receipt } from 'lucide-react'

export function FinancePage() {
  const [addExpenseDialog, setAddExpenseDialog] = useState(false)
  const [createInvoiceDialog, setCreateInvoiceDialog] = useState(false)

  const transactions = [
    { id: 1, type: "income", description: "Rice Sales", amount: 1200, date: "2024-01-15", category: "Sales" },
    { id: 2, type: "expense", description: "Electricity Bill", amount: 450, date: "2024-01-14", category: "Utilities" },
    { id: 3, type: "income", description: "Oil Sales", amount: 800, date: "2024-01-14", category: "Sales" },
    { id: 4, type: "expense", description: "Stock Purchase", amount: 5000, date: "2024-01-13", category: "Inventory" },
    { id: 5, type: "income", description: "Spices Sales", amount: 650, date: "2024-01-13", category: "Sales" },
    { id: 6, type: "expense", description: "Staff Salary", amount: 15000, date: "2024-01-12", category: "Salary" },
    { id: 7, type: "income", description: "Dal Sales", amount: 950, date: "2024-01-12", category: "Sales" },
    { id: 8, type: "expense", description: "Rent", amount: 8000, date: "2024-01-11", category: "Rent" },
  ]

  const totalIncome = transactions.filter((t) => t.type === "income").reduce((sum, t) => sum + t.amount, 0)
  const totalExpenses = transactions.filter((t) => t.type === "expense").reduce((sum, t) => sum + t.amount, 0)
  const profit = totalIncome - totalExpenses

  const categories = [
    { name: "Sales", amount: 3600, color: "bg-green-500" },
    { name: "Inventory", amount: 5000, color: "bg-blue-500" },
    { name: "Salary", amount: 15000, color: "bg-purple-500" },
    { name: "Rent", amount: 8000, color: "bg-orange-500" },
    { name: "Utilities", amount: 450, color: "bg-red-500" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 p-4">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Financial Management</h1>
        <p className="text-gray-600">Track your income, expenses, and profits</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card className="border-2 border-green-200">
          <CardContent className="p-4 text-center">
            <TrendingUp className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-green-600">₹{totalIncome.toLocaleString()}</div>
            <div className="text-xs text-gray-600">Total Income</div>
          </CardContent>
        </Card>

        <Card className="border-2 border-red-200">
          <CardContent className="p-4 text-center">
            <TrendingDown className="w-8 h-8 text-red-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-red-600">₹{totalExpenses.toLocaleString()}</div>
            <div className="text-xs text-gray-600">Total Expenses</div>
          </CardContent>
        </Card>

        <Card className="border-2 border-blue-200">
          <CardContent className="p-4 text-center">
            <IndianRupee className="w-8 h-8 text-blue-600 mx-auto mb-2" />
            <div className={`text-2xl font-bold ${profit >= 0 ? "text-green-600" : "text-red-600"}`}>
              ₹{Math.abs(profit).toLocaleString()}
            </div>
            <div className="text-xs text-gray-600">{profit >= 0 ? "Profit" : "Loss"}</div>
          </CardContent>
        </Card>

        <Card className="border-2 border-purple-200">
          <CardContent className="p-4 text-center">
            <PieChart className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-purple-600">{transactions.length}</div>
            <div className="text-xs text-gray-600">Transactions</div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Dialog open={addExpenseDialog} onOpenChange={setAddExpenseDialog}>
          <DialogTrigger asChild>
            <Button variant="outline" className="h-20 flex-col gap-2 border-2 border-red-200">
              <Receipt className="w-6 h-6 text-red-600" />
              <span className="text-sm">Add Expense</span>
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Expense</DialogTitle>
              <DialogDescription>Record a new business expense.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="expense-desc" className="text-right">
                  Description
                </Label>
                <Input id="expense-desc" placeholder="What was purchased?" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="expense-amount" className="text-right">
                  Amount
                </Label>
                <div className="col-span-3 flex items-center">
                  <span className="mr-2">₹</span>
                  <Input id="expense-amount" type="number" placeholder="0.00" className="flex-1" />
                </div>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="expense-category" className="text-right">
                  Category
                </Label>
                <select id="expense-category" className="col-span-3 border rounded-md px-3 py-2">
                  <option>Inventory</option>
                  <option>Utilities</option>
                  <option>Rent</option>
                  <option>Salary</option>
                  <option>Other</option>
                </select>
              </div>
            </div>
            <DialogFooter>
              <Button className="bg-red-600 hover:bg-red-700">Add Expense</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Button variant="outline" className="h-20 flex-col gap-2 border-2 border-green-200">
          <Upload className="w-6 h-6 text-green-600" />
          <span className="text-sm">Upload Receipt</span>
        </Button>

        <Dialog open={createInvoiceDialog} onOpenChange={setCreateInvoiceDialog}>
          <DialogTrigger asChild>
            <Button variant="outline" className="h-20 flex-col gap-2 border-2 border-blue-200">
              <FileText className="w-6 h-6 text-blue-600" />
              <span className="text-sm">Create Invoice</span>
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create Invoice</DialogTitle>
              <DialogDescription>Generate a new customer invoice.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="customer-name" className="text-right">
                  Customer
                </Label>
                <Input id="customer-name" placeholder="Customer name" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="invoice-amount" className="text-right">
                  Amount
                </Label>
                <div className="col-span-3 flex items-center">
                  <span className="mr-2">₹</span>
                  <Input id="invoice-amount" type="number" placeholder="0.00" className="flex-1" />
                </div>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="invoice-items" className="text-right">
                  Items
                </Label>
                <textarea
                  id="invoice-items"
                  placeholder="List of items sold..."
                  className="col-span-3 border rounded-md px-3 py-2 min-h-[80px]"
                />
              </div>
            </div>
            <DialogFooter>
              <Button className="bg-blue-600 hover:bg-blue-700">Generate Invoice</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Button variant="outline" className="h-20 flex-col gap-2 border-2 border-purple-200">
          <Calculator className="w-6 h-6 text-purple-600" />
          <span className="text-sm">Tax Calculator</span>
        </Button>
      </div>

      {/* Loan Suggestion */}
      <Card className="border-2 border-orange-200 bg-orange-50 mb-6">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <Banknote className="w-8 h-8 text-orange-600" />
            <div>
              <h3 className="font-semibold text-orange-800">Business Loan Available</h3>
              <p className="text-sm text-orange-700">Get up to ₹50,000 loan at 12% interest rate</p>
            </div>
            <Button className="ml-auto bg-orange-600 hover:bg-orange-700">Apply Now</Button>
          </div>
        </CardContent>
      </Card>

      {/* Category Breakdown */}
      <Card className="border-2 border-purple-200 mb-6">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <PieChart className="w-5 h-5 text-purple-600" />
            Expense Categories
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {categories.map((category, idx) => (
            <div key={idx} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-4 h-4 rounded-full ${category.color}`} />
                <span className="font-medium">{category.name}</span>
              </div>
              <span className="font-semibold">₹{category.amount.toLocaleString()}</span>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Recent Transactions */}
      <Card className="border-2 border-green-200">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-green-600" />
            Recent Transactions
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {transactions.slice(0, 6).map((transaction) => (
            <div key={transaction.id} className="flex items-center justify-between bg-gray-50 rounded-lg p-3">
              <div className="flex items-center gap-3">
                <div
                  className={`w-3 h-3 rounded-full ${transaction.type === "income" ? "bg-green-500" : "bg-red-500"}`}
                />
                <div>
                  <div className="font-medium">{transaction.description}</div>
                  <div className="text-sm text-gray-600">
                    {transaction.date} • {transaction.category}
                  </div>
                </div>
              </div>
              <div className={`font-semibold ${transaction.type === "income" ? "text-green-600" : "text-red-600"}`}>
                {transaction.type === "income" ? "+" : "-"}₹{transaction.amount.toLocaleString()}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}

export default FinancePage
