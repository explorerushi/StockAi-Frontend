import { useTheme, useStock } from '../../pages/_app'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/Card'
import { Button } from '../ui/Button'

export default function StockDetails({ timeframe, setTimeframe }) {
  const { theme } = useTheme()
  const { selectedStock } = useStock()

  const stockData = {
    RELIANCE: {
      name: "Reliance Industries Ltd",
      price: 2956.75,
      change: 2.34,
      high: 2972.40,
      low: 2921.15,
      volume: "15.2M",
      prediction: "Bullish",
      confidence: 82,
    },
  }

  const currentStock = stockData[selectedStock] || stockData.RELIANCE

  return (
    <div className="lg:col-span-2">
      <Card className={theme === "dark" ? "bg-muted" : "bg-gray-100"}>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>{selectedStock} - {currentStock.name}</CardTitle>
              <CardDescription>
                ₹{currentStock.price} ({currentStock.change > 0 ? "+" : ""}{currentStock.change}%)
              </CardDescription>
            </div>
            <div className="flex space-x-2">
              {["1D", "1W", "1M", "3M", "1Y"].map((period) => (
                <Button
                  key={period}
                  variant={timeframe === period ? "default" : "outline"}
                  size="sm"
                  onClick={() => setTimeframe(period)}
                >
                  {period}
                </Button>
              ))}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {/* Chart Container */}
          <div className={`h-80 ${theme === "dark" ? "bg-background" : "bg-white"} rounded-md border ${theme === "dark" ? "border-border" : "border-gray-200"} p-4 mb-4`}>
            <div className="h-full flex items-center justify-center">
              <img
                src="https://placeholder-image-service.onrender.com/image/600x320?prompt=Interactive%20candlestick%20chart%20with%20technical%20indicators%20and%20support%20resistance%20lines&id=chart-456"
                alt="Interactive candlestick chart with technical analysis indicators"
                className="h-full w-full object-contain"
              />
            </div>
          </div>

          {/* Technical Indicators Toggle */}
          <div className="flex flex-wrap gap-2 mb-4">
            {["RSI", "SMA 20", "SMA 50", "MACD", "Bollinger Bands"].map((indicator) => (
              <Button key={indicator} variant="outline" size="sm">
                {indicator}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}