'use client'

import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts'

interface BudgetChartProps {
  data: Array<{
    name: string
    budgeted: number
    actual: number
    percentage: number
  }>
}

const COLORS = [
  '#10b981', // Green for giving
  '#3b82f6', // Blue for housing
  '#8b5cf6', // Purple for transportation
  '#f59e0b', // Amber for education
  '#ef4444', // Red for debt
  '#06b6d4', // Cyan for savings
  '#ec4899', // Pink for entertainment
  '#84cc16', // Lime for personal care
  '#f97316', // Orange for medical
  '#6366f1', // Indigo for miscellaneous
]

export function BudgetPieChart({ data }: BudgetChartProps) {
  const pieData = data.map((item, index) => ({
    name: item.name,
    value: item.actual,
    percentage: item.percentage,
    color: COLORS[index % COLORS.length]
  }))

  const renderLabel = (entry: any) => {
    return `${entry.percentage}%`
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Budget Allocation</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={pieData}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={renderLabel}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
          >
            {pieData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip 
            formatter={(value: number) => [`$${value.toLocaleString()}`, 'Amount']}
          />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}

export function BudgetVarianceChart({ data }: BudgetChartProps) {
  const chartData = data.map(item => ({
    name: item.name.length > 15 ? item.name.substring(0, 15) + '...' : item.name,
    budgeted: item.budgeted,
    actual: item.actual,
    variance: item.actual - item.budgeted
  }))

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Budget vs Actual</h3>
      <ResponsiveContainer width="100%" height={400}>
        <BarChart
          data={chartData}
          margin={{
            top: 5,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis 
            dataKey="name" 
            angle={-45}
            textAnchor="end"
            height={100}
            fontSize={12}
          />
          <YAxis 
            tickFormatter={(value) => `$${value.toLocaleString()}`}
          />
          <Tooltip 
            formatter={(value: number, name: string) => [
              `$${value.toLocaleString()}`, 
              name === 'budgeted' ? 'Budgeted' : 'Actual'
            ]}
          />
          <Legend />
          <Bar dataKey="budgeted" fill="#94a3b8" name="Budgeted" />
          <Bar dataKey="actual" fill="#3b82f6" name="Actual" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}