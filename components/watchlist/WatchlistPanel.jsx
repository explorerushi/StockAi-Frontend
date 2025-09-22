import { useTheme } from '../../pages/_app'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/Card'
import { Label } from '../ui/Label'

export default function WatchlistPanel() {
  const { theme } = useTheme()

  return (
    <div className="space-y-6">
      <Card className="bg-muted">
        <CardHeader>
          <CardTitle>Investment Watchlist</CardTitle>
          <CardDescription>Track your stock holdings and performance</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-background p-4 rounded-md border border-border">
              <Label>Total Portfolio Value</Label>
              <p className="text-2xl font-bold mt-2">₹1,245,780</p>
              <p className="text-green-500 text-sm">+3.2% Today</p>
            </div>
            <div className="bg-background p-4 rounded-md border border-border">
              <Label>Daily Gain/Loss</Label>
              <p className="text-2xl font-bold mt-2">₹38,645</p>
              <p className="text-green-500 text-sm">+2.8%</p>
            </div>
            <div className="bg-background p-4 rounded-md border border-border">
              <Label>Number of Holdings</Label>
              <p className="text-2xl font-bold mt-2">12</p>
              <p className="text-muted-foreground text-sm">Stocks</p>
            </div>
          </div>
          <div className="bg-background rounded-md border border-border overflow-hidden">
            <table className="w-full">
              <thead className="border-b border-border">
                <tr>
                  <th className="text-left p-4">Stock</th>
                  <th className="text-right p-4">Quantity</th>
                  <th className="text-right p-4">Avg Price</th>
                  <th className="text-right p-4">Current</th>
                  <th className="text-right p-4">P&L</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { stock: "RELIANCE", qty: 50, avg: 2800, current: 2956.75, pnl: "+5.6%" },
                  { stock: "TCS", qty: 75, avg: 3200, current: 3450.25, pnl: "+7.8%" },
                  { stock: "INFY", qty: 100, avg: 1500, current: 1625.50, pnl: "+8.4%" }
                ].map((item, index) => (
                  <tr key={index} className="border-b border-border hover:bg-accent">
                    <td className="p-4 font-medium">{item.stock}</td>
                    <td className="p-4 text-right">{item.qty}</td>
                    <td className="p-4 text-right">₹{item.avg}</td>
                    <td className="p-4 text-right">₹{item.current}</td>
                    <td className="p-4 text-right text-green-500">{item.pnl}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}