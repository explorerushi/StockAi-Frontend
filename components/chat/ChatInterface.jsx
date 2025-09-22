import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/Card'
import MessageList from './MessageList'
import MessageInput from './MessageInput'

export default function ChatInterface({ messages }) {
  const [newMessage, setNewMessage] = useState("")

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto">
      <Card className="bg-muted flex-1 flex flex-col">
        <CardHeader>
          <CardTitle>AI Chat Assistant</CardTitle>
          <CardDescription>Get real-time stock analysis and insights</CardDescription>
        </CardHeader>
        <CardContent className="flex-1 flex flex-col">
          <MessageList messages={messages} />
          <MessageInput 
            newMessage={newMessage} 
            setNewMessage={setNewMessage} 
          />
        </CardContent>
      </Card>
    </div>
  )
}