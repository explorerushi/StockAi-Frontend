import { useTheme } from '../../pages/_app'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card'

export default function MarketIndices() {
  const { theme } = useTheme()

  const marketIndices = [
    { name: "NIFTY 50", value: 22419.95, change: 1.62, trend: "up" },
    { name: "SENSEX", value: 73872.29, change: 1.49, trend: "up" },
    { name: "NIFTY BANK", value: 48231.45, change: 0.87, trend: "up" },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      {marketIndices.map((index) => (
        <Card key={index.name} className={theme === "dark" ? "bg-muted" : "bg-gray-100"}>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">{index.name}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex justify-between items-center">
              <div>
                <p className="text-2xl font-bold">{index.value}</p>
                <p className={`text-sm ${index.trend === "up" ? "text-green-500" : "text-red-500"}`}>
                  {index.trend === "up" ? "+" : ""}{index.change}%
                </p>
              </div>
              <div className="w-16 h-10 bg-accent rounded">
                <img
                  src="https://placeholder-image-service.onrender.com/image/64x40?prompt=Sparkline%20chart%20showing%20upward%20trend%20with%20green%20line&id=sparkline-123"
                  alt="Sparkline chart showing market index performance"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}