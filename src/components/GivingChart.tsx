'use client'

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts'

interface GivingTrendData {
  month: string
  tithe: number
  offerings: number
  total: number
}

interface GivingChartProps {
  data: GivingTrendData[]
}

export function GivingTrendChart({ data }: GivingChartProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center mb-4">
        <div className="bg-green-100 p-2 rounded-lg mr-3">
          <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </div>
        <h3 className="text-lg font-bold text-gray-900">Giving Trends</h3>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis tickFormatter={(value) => `$${value.toLocaleString()}`} />
          <Tooltip 
            formatter={(value: number, name: string) => [
              `$${value.toLocaleString()}`, 
              name === 'tithe' ? 'Tithe' : name === 'offerings' ? 'Offerings' : 'Total Giving'
            ]}
          />
          <Area 
            type="monotone" 
            dataKey="total" 
            stackId="1" 
            stroke="#10b981" 
            fill="#dcfce7" 
            name="Total Giving"
          />
          <Area 
            type="monotone" 
            dataKey="tithe" 
            stackId="2" 
            stroke="#059669" 
            fill="#10b981" 
            name="Tithe"
          />
          <Line 
            type="monotone" 
            dataKey="offerings" 
            stroke="#f59e0b" 
            strokeWidth={2}
            name="Offerings"
          />
        </AreaChart>
      </ResponsiveContainer>
      <div className="mt-4 text-center text-sm text-green-700">
        <p className="italic">"Each of you should give what you have decided in your heart to give" - 2 Corinthians 9:7</p>
      </div>
    </div>
  )
}

export function GivingSummaryCards() {
  const currentYear = new Date().getFullYear()
  const yearToDateGiving = 15000 // This would come from real data
  const averageMonthly = 1500
  const goalPercentage = 10

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
      <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-lg shadow-md p-6 text-white">
        <div className="flex items-center">
          <svg className="h-8 w-8 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
          </svg>
          <div>
            <p className="text-green-100 text-sm">Year-to-Date Giving</p>
            <p className="text-2xl font-bold">${yearToDateGiving.toLocaleString()}</p>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg shadow-md p-6 text-white">
        <div className="flex items-center">
          <svg className="h-8 w-8 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          <div>
            <p className="text-blue-100 text-sm">Monthly Average</p>
            <p className="text-2xl font-bold">${averageMonthly.toLocaleString()}</p>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg shadow-md p-6 text-white">
        <div className="flex items-center">
          <svg className="h-8 w-8 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
          <div>
            <p className="text-purple-100 text-sm">Giving Percentage</p>
            <p className="text-2xl font-bold">{goalPercentage}%</p>
          </div>
        </div>
      </div>
    </div>
  )
}