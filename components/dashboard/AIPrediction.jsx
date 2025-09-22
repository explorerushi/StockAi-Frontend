import { useTheme, useStock } from '../../pages/_app'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/Card'
import { Label } from '../ui/Label'
import { Button } from '../ui/Button'

export default function AIPrediction() {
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
    <div>
      <Card className={`${theme === "dark" ? "bg-muted" : "bg-gray-100"} h-full`}>
        <CardHeader>
          <CardTitle>AI Prediction</CardTitle>
          <CardDescription>Powered by advanced machine learning</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className={`p-4 ${theme === "dark" ? "bg-background" : "bg-white"} rounded-md border ${theme === "dark" ? "border-border" : "border-gray-200"}`}>
              <Label>Prediction</Label>
              <div className={`text-2xl font-bold mt-2 ${
                currentStock.prediction === "Bullish" ? "text-green-500" : "text-red-500"
              }`}>
                {currentStock.prediction}
              </div>
            </div>

            <div className="p-4 bg-background rounded-md border border-border">
              <Label>Confidence Level</Label>
              <div className="w-full bg-secondary rounded-full h-2.5 mt-2">
                <div
                  className="bg-primary h-2.5 rounded-full"
                  style={{ width: `${currentStock.confidence}%` }}
                ></div>
              </div>
              <div className="text-sm text-muted-foreground mt-1">
                {currentStock.confidence}% confidence
              </div>
            </div>

            <div className="p-4 bg-background rounded-md border border-border">
              <Label>Key Metrics</Label>
              <div className="grid grid-cols-2 gap-2 mt-2">
                <div>
                  <div className="text-sm text-muted-foreground">High</div>
                  <div className="font-medium">₹{currentStock.high}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Low</div>
                  <div className="font-medium">₹{currentStock.low}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Volume</div>
                  <div className="font-medium">{currentStock.volume}</div>
                </div>
              </div>
            </div>

            <Button className="w-full">View Detailed Analysis</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}