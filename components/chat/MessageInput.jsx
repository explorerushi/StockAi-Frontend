import { Input } from '../ui/Input'
import { Button } from '../ui/Button'

export default function MessageInput({ newMessage, setNewMessage }) {
  const handleSend = () => {
    // Handle message sending logic here
    console.log('Sending message:', newMessage)
    setNewMessage('')
  }

  return (
    <div className="flex space-x-2">
      <Input
        placeholder="Ask about any stock or market trend..."
        value={newMessage}
        onChange={(e) => setNewMessage(e.target.value)}
        className="flex-1"
        onKeyPress={(e) => e.key === 'Enter' && handleSend()}
      />
      <Button onClick={handleSend}>Send</Button>
    </div>
  )
}