"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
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
import { Users, Plus, Clock, Calendar, Phone, Mail, MapPin, UserCheck, UserX } from 'lucide-react'

export function StaffPage() {
  const [addStaffDialog, setAddStaffDialog] = useState(false)
  const [scheduleDialog, setScheduleDialog] = useState(false)

  const staffMembers = [
    {
      id: 1,
      name: "Rahul Kumar",
      role: "Store Manager",
      phone: "+91 98765 43210",
      email: "rahul@store.com",
      status: "on-duty",
      shift: "9 AM - 6 PM",
      salary: 25000,
      joinDate: "2023-01-15",
      address: "Main Street, Town",
    },
    {
      id: 2,
      name: "Priya Sharma",
      role: "Cashier",
      phone: "+91 87654 32109",
      email: "priya@store.com",
      status: "on-duty",
      shift: "10 AM - 7 PM",
      salary: 18000,
      joinDate: "2023-03-20",
      address: "Market Road, Town",
    },
    {
      id: 3,
      name: "Amit Singh",
      role: "Stock Assistant",
      phone: "+91 76543 21098",
      email: "amit@store.com",
      status: "off-duty",
      shift: "8 AM - 5 PM",
      salary: 15000,
      joinDate: "2023-05-10",
      address: "Station Road, Town",
    },
    {
      id: 4,
      name: "Neha Patel",
      role: "Sales Associate",
      phone: "+91 65432 10987",
      email: "neha@store.com",
      status: "on-duty",
      shift: "11 AM - 8 PM",
      salary: 16000,
      joinDate: "2023-07-01",
      address: "Temple Street, Town",
    },
  ]

  const onDutyStaff = staffMembers.filter((staff) => staff.status === "on-duty")
  const totalSalary = staffMembers.reduce((sum, staff) => sum + staff.salary, 0)

  const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
  const currentWeek = Array.from({ length: 7 }, (_, i) => {
    const date = new Date()
    date.setDate(date.getDate() - date.getDay() + i + 1)
    return date.getDate()
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 p-4">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Staff Management</h1>
        <p className="text-gray-600">Manage your team and schedules</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card className="border-2 border-purple-200">
          <CardContent className="p-4 text-center">
            <Users className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-purple-600">{staffMembers.length}</div>
            <div className="text-xs text-gray-600">Total Staff</div>
          </CardContent>
        </Card>

        <Card className="border-2 border-green-200">
          <CardContent className="p-4 text-center">
            <UserCheck className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-green-600">{onDutyStaff.length}</div>
            <div className="text-xs text-gray-600">On Duty</div>
          </CardContent>
        </Card>

        <Card className="border-2 border-red-200">
          <CardContent className="p-4 text-center">
            <UserX className="w-8 h-8 text-red-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-red-600">{staffMembers.length - onDutyStaff.length}</div>
            <div className="text-xs text-gray-600">Off Duty</div>
          </CardContent>
        </Card>

        <Card className="border-2 border-blue-200">
          <CardContent className="p-4 text-center">
            <Clock className="w-8 h-8 text-blue-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-blue-600">₹{totalSalary.toLocaleString()}</div>
            <div className="text-xs text-gray-600">Monthly Salary</div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="flex gap-4 mb-6">
        <Dialog open={addStaffDialog} onOpenChange={setAddStaffDialog}>
          <DialogTrigger asChild>
            <Button className="bg-purple-600 hover:bg-purple-700">
              <Plus className="w-4 h-4 mr-2" />
              Add Staff
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Staff Member</DialogTitle>
              <DialogDescription>Enter details for the new staff member.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="staff-name" className="text-right">
                  Name
                </Label>
                <Input id="staff-name" placeholder="Full name" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="staff-role" className="text-right">
                  Role
                </Label>
                <Input id="staff-role" placeholder="Job role" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="staff-phone" className="text-right">
                  Phone
                </Label>
                <Input id="staff-phone" placeholder="+91 XXXXX XXXXX" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="staff-salary" className="text-right">
                  Salary
                </Label>
                <div className="col-span-3 flex items-center">
                  <span className="mr-2">₹</span>
                  <Input id="staff-salary" type="number" placeholder="0" className="flex-1" />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button className="bg-purple-600 hover:bg-purple-700">Add Staff</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Dialog open={scheduleDialog} onOpenChange={setScheduleDialog}>
          <DialogTrigger asChild>
            <Button variant="outline" className="border-purple-300">
              <Calendar className="w-4 h-4 mr-2" />
              Schedule
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Weekly Schedule</DialogTitle>
              <DialogDescription>Manage staff schedules for the week.</DialogDescription>
            </DialogHeader>
            <div className="py-4">
              <div className="grid grid-cols-8 gap-2 mb-4">
                <div className="font-medium text-sm">Staff</div>
                {weekDays.map((day, idx) => (
                  <div key={day} className="text-center">
                    <div className="font-medium text-sm">{day}</div>
                    <div className="text-xs text-gray-500">{currentWeek[idx]}</div>
                  </div>
                ))}
              </div>
              {staffMembers.map((staff) => (
                <div key={staff.id} className="grid grid-cols-8 gap-2 mb-2 items-center">
                  <div className="text-sm font-medium">{staff.name.split(" ")[0]}</div>
                  {weekDays.map((day) => (
                    <div key={day} className="text-center">
                      <Badge variant="outline" className="text-xs bg-purple-50">
                        9-6
                      </Badge>
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <DialogFooter>
              <Button className="bg-purple-600 hover:bg-purple-700">Save Schedule</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Staff List */}
      <Card className="border-2 border-purple-200">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5 text-purple-600" />
            Team Members
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {staffMembers.map((staff) => (
            <div key={staff.id} className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <Avatar className="w-12 h-12">
                    <AvatarFallback className="bg-purple-100 text-purple-600">
                      {staff.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold">{staff.name}</h3>
                    <p className="text-sm text-gray-600">{staff.role}</p>
                  </div>
                </div>
                <Badge
                  variant={staff.status === "on-duty" ? "default" : "secondary"}
                  className={staff.status === "on-duty" ? "bg-green-100 text-green-800" : ""}
                >
                  {staff.status === "on-duty" ? "On Duty" : "Off Duty"}
                </Badge>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <span>{staff.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gray-400" />
                  <span>{staff.shift}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-gray-400" />
                  <span>{staff.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-gray-400">₹</span>
                  <span>₹{staff.salary.toLocaleString()}/month</span>
                </div>
              </div>

              <div className="flex items-center gap-2 mt-3 text-sm text-gray-600">
                <MapPin className="w-4 h-4" />
                <span>{staff.address}</span>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}

export default StaffPage
