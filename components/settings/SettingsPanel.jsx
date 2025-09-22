import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/Card'
import { Label } from '../ui/Label'
import { Input } from '../ui/Input'
import { Button } from '../ui/Button'

export default function SettingsPanel() {
  return (
    <div className="space-y-6 max-w-2xl">
      <Card className="bg-muted">
        <CardHeader>
          <CardTitle>Settings</CardTitle>
          <CardDescription>Customize your trading experience</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <h3 className="font-semibold">Account Preferences</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="theme">Theme</Label>
                <select id="theme" className="w-full p-2 border border-border rounded-md mt-1 bg-background">
                  <option>Dark</option>
                  <option>Light</option>
                  <option>System</option>
                </select>
              </div>
              <div>
                <Label htmlFor="currency">Currency</Label>
                <select id="currency" className="w-full p-2 border border-border rounded-md mt-1 bg-background">
                  <option>INR (₹)</option>
                  <option>USD ($)</option>
                  <option>EUR (€)</option>
                </select>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <h3 className="font-semibold">Trading Preferences</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="notifications">Enable Price Alerts</Label>
                <input type="checkbox" id="notifications" defaultChecked className="w-4 h-4" />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="sound">Sound Notifications</Label>
                <input type="checkbox" id="sound" defaultChecked className="w-4 h-4" />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="email-alerts">Email Alerts</Label>
                <input type="checkbox" id="email-alerts" className="w-4 h-4" />
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <h3 className="font-semibold">Risk Management</h3>
            <div className="space-y-3">
              <div>
                <Label htmlFor="risk-level">Risk Tolerance</Label>
                <select id="risk-level" className="w-full p-2 border border-border rounded-md mt-1 bg-background">
                  <option>Conservative</option>
                  <option>Moderate</option>
                  <option>Aggressive</option>
                </select>
              </div>
              <div>
                <Label htmlFor="max-loss">Maximum Daily Loss Limit (%)</Label>
                <Input id="max-loss" type="number" defaultValue="5" className="mt-1" />
              </div>
            </div>
          </div>
          <Button>Save Settings</Button>
        </CardContent>
      </Card>
    </div>
  )
}