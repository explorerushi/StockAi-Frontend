export default function MessageList({ messages }) {
  return (
    <div className="flex-1 overflow-y-auto space-y-4 mb-4">
      {messages.map(msg => (
        <div key={msg.id} className={`flex ${msg.sender === "User" ? "justify-end" : "justify-start"}`}>
          <div className={`max-w-xs lg:max-w-md p-3 rounded-lg ${
            msg.sender === "User" 
              ? "bg-primary text-primary-foreground" 
              : "bg-background border border-border"
          }`}>
            <p className="text-sm">{msg.message}</p>
            <p className={`text-xs mt-1 ${
              msg.sender === "User" 
                ? "text-primary-foreground/70" 
                : "text-muted-foreground"
            }`}>
              {msg.timestamp}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}