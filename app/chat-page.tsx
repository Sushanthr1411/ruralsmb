"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { MessageCircle, Send, Phone, Video, MoreVertical, Search, CheckCheck } from 'lucide-react'

export function ChatPage() {
  const [selectedChat, setSelectedChat] = useState(null)
  const [message, setMessage] = useState("")

  const chats = [
    {
      id: 1,
      name: "Ram Sharma",
      lastMessage: "Is rice available?",
      time: "2 min ago",
      unread: 2,
      status: "online",
      phone: "+91 98765 43210",
    },
    {
      id: 2,
      name: "Sita Devi",
      lastMessage: "Thank you for the quick delivery!",
      time: "10 min ago",
      unread: 0,
      status: "offline",
      phone: "+91 87654 32109",
    },
    {
      id: 3,
      name: "Mohan Kumar",
      lastMessage: "What's the price of oil today?",
      time: "1 hour ago",
      unread: 1,
      status: "online",
      phone: "+91 76543 21098",
    },
    {
      id: 4,
      name: "Lakshmi Nair",
      lastMessage: "Can you deliver tomorrow?",
      time: "2 hours ago",
      unread: 0,
      status: "offline",
      phone: "+91 65432 10987",
    },
    {
      id: 5,
      name: "Ravi Patel",
      lastMessage: "Do you have fresh vegetables?",
      time: "1 day ago",
      unread: 3,
      status: "online",
      phone: "+91 54321 09876",
    },
  ]

  const messages = selectedChat
    ? [
        { id: 1, sender: "customer", text: "Hello, do you have rice in stock?", time: "10:30 AM", status: "read" },
        {
          id: 2,
          sender: "me",
          text: "Yes, we have rice available. How many kg do you need?",
          time: "10:32 AM",
          status: "read",
        },
        { id: 3, sender: "customer", text: "I need 5kg. What's the price?", time: "10:33 AM", status: "read" },
        {
          id: 4,
          sender: "me",
          text: "5kg rice will cost ₹300. Would you like to place an order?",
          time: "10:35 AM",
          status: "read",
        },
        {
          id: 5,
          sender: "customer",
          text: "Yes, please. Can you deliver it today?",
          time: "10:36 AM",
          status: "delivered",
        },
        {
          id: 6,
          sender: "me",
          text: "We can deliver within 2 hours. Please share your address.",
          time: "10:37 AM",
          status: "delivered",
        },
      ]
    : []

  const totalUnread = chats.reduce((sum, chat) => sum + chat.unread, 0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50">
      <div className="flex h-screen">
        {/* Chat List */}
        <div className="w-full md:w-1/3 border-r bg-white">
          {/* Header */}
          <div className="p-4 border-b">
            <h1 className="text-xl font-bold text-gray-800 mb-2">Customer Chat</h1>
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
              <Input placeholder="Search conversations..." className="pl-10" />
            </div>
          </div>

          {/* Stats */}
          <div className="p-4 bg-orange-50 border-b">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Total Conversations</span>
              <span className="font-semibold">{chats.length}</span>
            </div>
            <div className="flex justify-between text-sm mt-1">
              <span className="text-gray-600">Unread Messages</span>
              <Badge variant="destructive" className="text-xs">
                {totalUnread}
              </Badge>
            </div>
          </div>

          {/* Chat List */}
          <div className="overflow-y-auto">
            {chats.map((chat) => (
              <div
                key={chat.id}
                onClick={() => setSelectedChat(chat)}
                className={`p-4 border-b cursor-pointer hover:bg-gray-50 ${
                  selectedChat?.id === chat.id ? "bg-orange-50 border-l-4 border-l-orange-500" : ""
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Avatar className="w-12 h-12">
                      <AvatarFallback className="bg-orange-100 text-orange-600">
                        {chat.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div
                      className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${
                        chat.status === "online" ? "bg-green-500" : "bg-gray-400"
                      }`}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold truncate">{chat.name}</h3>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-500">{chat.time}</span>
                        {chat.unread > 0 && (
                          <Badge variant="destructive" className="text-xs min-w-[20px] h-5">
                            {chat.unread}
                          </Badge>
                        )}
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 truncate">{chat.lastMessage}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Window */}
        <div className="flex-1 flex flex-col bg-white">
          {selectedChat ? (
            <>
              {/* Chat Header */}
              <div className="p-4 border-b bg-white">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-10 h-10">
                      <AvatarFallback className="bg-orange-100 text-orange-600">
                        {selectedChat.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-semibold">{selectedChat.name}</h3>
                      <p className="text-sm text-gray-600">
                        {selectedChat.status === "online" ? "Online" : "Last seen 2 hours ago"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button size="sm" variant="outline">
                      <Phone className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="outline">
                      <Video className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="outline">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
                {messages.map((msg) => (
                  <div key={msg.id} className={`flex ${msg.sender === "me" ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`max-w-[70%] rounded-lg p-3 ${
                        msg.sender === "me" ? "bg-orange-500 text-white" : "bg-white border"
                      }`}
                    >
                      <p className="text-sm">{msg.text}</p>
                      <div
                        className={`flex items-center justify-end gap-1 mt-1 ${
                          msg.sender === "me" ? "text-orange-100" : "text-gray-500"
                        }`}
                      >
                        <span className="text-xs">{msg.time}</span>
                        {msg.sender === "me" && (
                          <CheckCheck
                            className={`w-3 h-3 ${msg.status === "read" ? "text-blue-300" : "text-orange-200"}`}
                          />
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Message Input */}
              <div className="p-4 border-t bg-white">
                <div className="flex gap-2">
                  <Input
                    placeholder="Type your message..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="flex-1"
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        // Handle send message
                        setMessage("")
                      }
                    }}
                  />
                  <Button className="bg-orange-500 hover:bg-orange-600">
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </>
          ) : (
            /* No Chat Selected */
            <div className="flex-1 flex items-center justify-center bg-gray-50">
              <div className="text-center">
                <MessageCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-600 mb-2">Select a conversation</h3>
                <p className="text-gray-500">Choose a customer to start chatting</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ChatPage
