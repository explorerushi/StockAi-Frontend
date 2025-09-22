import { useState } from 'react'
import Layout from '../components/common/Layout'
import MarketIndices from '../components/dashboard/MarketIndices'
import StockDetails from '../components/dashboard/StockDetails'
import AIPrediction from '../components/dashboard/AIPrediction'

export default function DashboardPage() {
  const [timeframe, setTimeframe] = useState('1D')

  return (
    <Layout>
      {/* Market Overview */}
      <MarketIndices />

      {/* Stock Detail Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <StockDetails 
          timeframe={timeframe}
          setTimeframe={setTimeframe}
        />
        <AIPrediction />
      </div>
    </Layout>
  )
}