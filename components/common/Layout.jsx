import Header from './Header'
import Sidebar from './Sidebar'
import { useTheme } from '../../pages/_app'

export default function Layout({ children }) {
  const { theme } = useTheme()

  return (
    <div className={`flex h-screen ${theme === 'dark' ? 'dark bg-background text-foreground' : 'bg-white text-gray-900'}`}>
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />

        {/* Mobile Menu Button */}
        <div className={`md:hidden p-4 border-b ${theme === 'dark' ? 'border-border' : 'border-gray-200'}`}>
          <button className={`p-2 rounded-md ${theme === 'dark' ? 'bg-accent' : 'bg-gray-200'}`}>
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        <main className="flex-1 overflow-auto p-4">
          {children}
        </main>
      </div>
    </div>
  )
}