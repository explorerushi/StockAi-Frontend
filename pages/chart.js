import { useState } from 'react'
import Layout from '../components/common/Layout'
import ChartAnalyzer from '../components/chart/ChartAnalyzer'

export default function ChartPage() {
  const [timeframe, setTimeframe] = useState('1D')

  return (
    <Layout>
      <ChartAnalyzer timeframe={timeframe} setTimeframe={setTimeframe} />
    </Layout>
  )
}