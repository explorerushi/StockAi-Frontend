import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/Card'
import { Label } from '../ui/Label'
import { Input } from '../ui/Input'
import { Button } from '../ui/Button'

export default function AlertsPanel() {
  return (
    <div className="space-y-6">
      <Card className="bg-muted">
        <CardHeader>
          <CardTitle>Price Alerts</CardTitle>
          <CardDescription>Manage your stock price notifications</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="bg-background p-4 rounded-md border border-border">
              <Label>Create New Alert</Label>
              <div className="space-y-3 mt-3">
                <div>
                  <Label htmlFor="alert-stock">Stock Symbol</Label>
                  <Input id="alert-stock" placeholder="e.g., RELIANCE" className="mt-1" />
                </div>
                <div>
                  <Label htmlFor="alert-type">Alert Type</Label>
                  <select id="alert-type" className="w-full p-2 border border-border rounded-md mt-1 bg-background">
                    <option>Price Above</option>
                    <option>Price Below</option>
                    <option>Percent Change</option>
                    <option>Volume Spike</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="alert-value">Value</Label>
                  <Input id="alert-value" placeholder="Enter value" className="mt-1" />
                </div>
                <Button className="w-full">Create Alert</Button>
              </div>
            </div>
            <div className="bg-background p-4 rounded-md border border-border">
              <Label>Active Alerts</Label>
              <div className="space-y-3 mt-3">
                {[
                  { stock: "RELIANCE", type: "Price Above", value: "₹3000", status: "Active" },
                  { stock: "TCS", type: "Price Below", value: "₹3400", status: "Active" },
                  { stock: "INFY", type: "Percent Change", value: "+5%", status: "Triggered" }
                ].map((alert, index) => (
                  <div key={index} className="flex items-center justify-between p-2 border border-border rounded-md">
                    <div>
                      <p className="font-medium">{alert.stock}</p>
                      <p className="text-sm text-muted-foreground">{alert.type} {alert.value}</p>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      alert.status === "Active" ? "bg-green-500/20 text-green-500" : "bg-blue-500/20 text-blue-500"
                    }`}>
                      {alert.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}