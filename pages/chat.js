import { useState } from 'react'
import Layout from '../components/common/Layout'
import ChatInterface from '../components/chat/ChatInterface'

export default function ChatPage() {
  const [chatMessages] = useState([
    {
      id: 1,
      sender: "AI",
      message: "Hello! I'm your stock analysis assistant. How can I help you today?",
      timestamp: "2:30 PM"
    },
    {
      id: 2,
      sender: "User", 
      message: "Can you analyze RELIANCE stock for me?",
      timestamp: "2:31 PM"
    },
    {
      id: 3,
      sender: "AI",
      message: "Sure! RELIANCE shows strong fundamentals with bullish momentum. The stock has gained 2.34% today and our AI predicts continued growth with 82% confidence.",
      timestamp: "2:31 PM"
    }
  ])

  return (
    <Layout>
      <ChatInterface messages={chatMessages} />
    </Layout>
  )
}