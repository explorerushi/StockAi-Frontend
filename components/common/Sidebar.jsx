import { useRouter } from 'next/router'
import { useTheme, useStock } from '../../pages/_app'

export default function Sidebar() {
  const { theme } = useTheme()
  const { activeTab, setActiveTab } = useStock()
  const router = useRouter()

  const navigationItems = [
    { id: 'dashboard', label: 'Dashboard', path: '/dashboard' },
    { id: 'chart-analyzer', label: 'Chart Analyzer', path: '/chart' },
    { id: 'chat-assistant', label: 'Chat Assistant', path: '/chat' },
    { id: 'watchlist', label: 'Watchlist', path: '/watchlist' },
    { id: 'alerts', label: 'Alerts', path: '/alerts' },
    { id: 'settings', label: 'Settings', path: '/settings' }
  ]

  const handleNavigation = (item) => {
    setActiveTab(item.id)
    router.push(item.path)
  }

  return (
    <div className={`w-64 ${theme === 'dark' ? 'bg-muted' : 'bg-gray-100'} border-r ${theme === 'dark' ? 'border-border' : 'border-gray-200'} p-4 hidden md:block`}>
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-6">StockAI</h2>

        <nav className="space-y-2">
          {navigationItems.map((item) => (
            <button
              key={item.id}
              className={`w-full text-left px-4 py-2 rounded-md transition-colors ${
                activeTab === item.id || router.pathname === item.path
                  ? 'bg-primary text-primary-foreground'
                  : 'hover:bg-accent hover:text-accent-foreground'
              }`}
              onClick={() => handleNavigation(item)}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </div>
  )
}