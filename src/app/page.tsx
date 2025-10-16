'use client'

import { DollarSign, Heart, TrendingUp, PieChart } from 'lucide-react'
import { BudgetPieChart, BudgetVarianceChart } from '@/components/BudgetChart'
import { GivingTrendChart, GivingSummaryCards } from '@/components/GivingChart'

export default function Dashboard() {
  // Sample data based on your Excel budget
  const monthlyData = {
    totalIncome: 8039.64, // Fuller income
    futureIncome: 12339.64, // Including Social Security starting Jan 2025
    tithe: 1500,
    totalExpenses: 6539.64,
    netSpendable: 6539.64,
    savingsBalance: 571846.81, // Schwab + TIAA
  }

  const budgetCategories = [
    { name: 'Giving & Tithing', budgeted: 1500, actual: 1500, percentage: 10, status: 'on-track' },
    { name: 'Housing', budgeted: 1962, actual: 1898, percentage: 30, status: 'under' },
    { name: 'Transportation', budgeted: 785, actual: 825, percentage: 12, status: 'over' },
    { name: 'Educational/Business', budgeted: 654, actual: 600, percentage: 10, status: 'under' },
    { name: 'Debt Payments', budgeted: 654, actual: 6088, percentage: 10, status: 'over' },
    { name: 'Savings/Investments', budgeted: 654, actual: 654, percentage: 10, status: 'on-track' },
  ]

  const givingTrendData = [
    { month: 'Jan', tithe: 1500, offerings: 200, total: 1700 },
    { month: 'Feb', tithe: 1500, offerings: 150, total: 1650 },
    { month: 'Mar', tithe: 1500, offerings: 300, total: 1800 },
    { month: 'Apr', tithe: 1500, offerings: 100, total: 1600 },
    { month: 'May', tithe: 1500, offerings: 250, total: 1750 },
    { month: 'Jun', tithe: 1500, offerings: 200, total: 1700 },
  ]

  return (
    <div className="space-y-8">
      {/* Biblical Stewardship Quote */}
      <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
        <blockquote className="text-lg italic text-gray-700 mb-2">
          "Honor the Lord with your wealth, with the firstfruits of all your crops"
        </blockquote>
        <cite className="text-sm text-gray-500">— Proverbs 3:9</cite>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <DollarSign className="h-8 w-8 text-blue-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Monthly Income</p>
              <p className="text-2xl font-bold text-gray-900">${monthlyData.totalIncome.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 giving-highlight">
          <div className="flex items-center">
            <Heart className="h-8 w-8 text-green-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-green-700">Monthly Giving</p>
              <p className="text-2xl font-bold text-green-800">${monthlyData.tithe.toLocaleString()}</p>
              <p className="text-xs text-green-600">10% of income</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <PieChart className="h-8 w-8 text-purple-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Net Spendable</p>
              <p className="text-2xl font-bold text-gray-900">${monthlyData.netSpendable.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <TrendingUp className="h-8 w-8 text-green-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Savings Balance</p>
              <p className="text-2xl font-bold text-gray-900">${monthlyData.savingsBalance.toLocaleString()}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Budget Overview */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Budget Overview</h2>
        <div className="space-y-4">
          {budgetCategories.map((category) => (
            <div key={category.name} className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex-1">
                <h3 className="font-medium text-gray-900">{category.name}</h3>
                <p className="text-sm text-gray-500">{category.percentage}% of net income</p>
              </div>
              <div className="flex items-center space-x-4 text-right">
                <div>
                  <p className="text-sm text-gray-500">Budgeted</p>
                  <p className="font-medium">${category.budgeted.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Actual</p>
                  <p className="font-medium">${category.actual.toLocaleString()}</p>
                </div>
                <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                  category.status === 'on-track' ? 'bg-green-100 text-green-800' :
                  category.status === 'under' ? 'bg-blue-100 text-blue-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {category.status === 'on-track' ? 'On Track' :
                   category.status === 'under' ? 'Under Budget' : 'Over Budget'}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Charts Section */}
      <div className="space-y-8">
        <h2 className="text-2xl font-bold text-gray-900">Financial Visualizations</h2>
        
        {/* Giving Summary Cards */}
        <GivingSummaryCards />
        
        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <BudgetPieChart data={budgetCategories} />
          <GivingTrendChart data={givingTrendData} />
        </div>
        
        {/* Full Width Variance Chart */}
        <BudgetVarianceChart data={budgetCategories} />
      </div>

      {/* Future Planning Notice */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="font-medium text-blue-900 mb-2">Future Income Planning</h3>
        <p className="text-blue-700">
          Starting January 2025, with Social Security benefits, your total monthly income will increase to 
          <span className="font-bold"> ${monthlyData.futureIncome.toLocaleString()}</span>.
          Consider how this will impact your giving and savings goals.
        </p>
      </div>
    </div>
  )
}
