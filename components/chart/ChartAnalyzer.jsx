import { useTheme } from '../../pages/_app'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/Card'
import { Button } from '../ui/Button'
import { Label } from '../ui/Label'

export default function ChartAnalyzer({ timeframe, setTimeframe }) {
  const { theme } = useTheme()

  return (
    <div className="space-y-6">
      <Card className={theme === "dark" ? "bg-muted" : "bg-gray-100"}>
        <CardHeader>
          <CardTitle>Advanced Chart Analysis</CardTitle>
          <CardDescription>Interactive technical analysis with multiple indicators</CardDescription>
        </CardHeader>
        <CardContent>
          <div className={`h-96 ${theme === "dark" ? "bg-background" : "bg-white"} rounded-md border ${theme === "dark" ? "border-border" : "border-gray-200"} p-4 mb-4`}>
            <div className="h-full flex items-center justify-center">
              <img
                src="https://placeholder-image-service.onrender.com/image/800x380?prompt=Advanced%20technical%20analysis%20chart%20with%20multiple%20indicators%20and%20drawing%20tools&id=chart-advanced-789"
                alt="Advanced technical analysis chart with multiple indicators overlay"
                className="h-full w-full object-contain"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
            {/* Indicator Selection */}
            <div className={`${theme === "dark" ? "bg-background" : "bg-white"} p-4 rounded-md border ${theme === "dark" ? "border-border" : "border-gray-200"}`}>
              <Label>Indicator Selection</Label>
              <div className="space-y-2 mt-2">
                {["RSI", "MACD", "Bollinger Bands", "Stochastic", "Volume", "Moving Averages", "Fibonacci", "Pivot Points"].map(indicator => (
                  <div key={indicator} className="flex items-center">
                    <input type="checkbox" id={indicator} className="mr-2" />
                    <label htmlFor={indicator} className="text-sm">{indicator}</label>
                  </div>
                ))}
              </div>
            </div>

            {/* Drawing Tools */}
            <div className="bg-background p-4 rounded-md border border-border">
              <Label>Drawing Tools</Label>
              <div className="grid grid-cols-2 gap-2 mt-2">
                {["Trend Line", "Horizontal Line", "Vertical Line", "Channel", "Rectangle", "Text", "Fibonacci Retracement", "Elliott Wave"].map(tool => (
                  <Button key={tool} variant="outline" size="sm" className="text-xs">
                    {tool}
                  </Button>
                ))}
              </div>
            </div>

            {/* Timeframe Analysis */}
            <div className="bg-background p-4 rounded-md border border-border">
              <Label>Timeframe Analysis</Label>
              <div className="space-y-2 mt-2">
                {["1min", "5min", "15min", "30min", "1H", "4H", "1D", "1W"].map(tf => (
                  <Button
                    key={tf}
                    variant={timeframe === tf ? "default" : "outline"}
                    size="sm"
                    className="text-xs"
                    onClick={() => setTimeframe(tf)}
                  >
                    {tf}
                  </Button>
                ))}
              </div>
            </div>

            {/* Analysis Results */}
            <div className="bg-background p-4 rounded-md border border-border">
              <Label>Analysis Results</Label>
              <div className="mt-2 space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm">Trend Direction:</span>
                  <span className="text-green-500 text-sm">Bullish</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Support Level:</span>
                  <span className="text-sm">₹2920</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Resistance Level:</span>
                  <span className="text-sm">₹2980</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Volume Trend:</span>
                  <span className="text-green-500 text-sm">Increasing</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}