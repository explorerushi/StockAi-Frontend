import { useState, createContext, useContext } from 'react'
import '../styles/globals.css'

// Global Theme Context
const ThemeContext = createContext()
const StockContext = createContext()

export const useTheme = () => useContext(ThemeContext)
export const useStock = () => useContext(StockContext)

function MyApp({ Component, pageProps }) {
  const [theme, setTheme] = useState('dark')
  const [selectedStock, setSelectedStock] = useState('RELIANCE')
  const [activeTab, setActiveTab] = useState('dashboard')

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      <StockContext.Provider value={{ 
        selectedStock, 
        setSelectedStock,
        activeTab,
        setActiveTab 
      }}>
        <div className={theme === 'dark' ? 'dark' : ''}>
          <Component {...pageProps} />
        </div>
      </StockContext.Provider>
    </ThemeContext.Provider>
  )
}

export default MyApp