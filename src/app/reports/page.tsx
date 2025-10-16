'use client'

import { useState } from 'react'
import { Calendar, Download, TrendingUp, DollarSign, Heart, FileText } from 'lucide-react'

export default function ReportsPage() {
  const [selectedYear, setSelectedYear] = useState(2024)
  const [selectedReport, setSelectedReport] = useState('annual-giving')

  // Sample data - would come from database in production
  const annualGivingData = {
    2024: {
      totalGiving: 18000,
      tithe: 15000,
      offerings: 2000,
      missions: 500,
      charity: 500,
      months: [
        { month: 'January', tithe: 1500, offerings: 200, total: 1700 },
        { month: 'February', tithe: 1500, offerings: 150, total: 1650 },
        { month: 'March', tithe: 1500, offerings: 300, total: 1800 },
        { month: 'April', tithe: 1500, offerings: 100, total: 1600 },
        { month: 'May', tithe: 1500, offerings: 250, total: 1750 },
        { month: 'June', tithe: 1500, offerings: 200, total: 1700 },
        { month: 'July', tithe: 1500, offerings: 175, total: 1675 },
        { month: 'August', tithe: 1500, offerings: 225, total: 1725 },
        { month: 'September', tithe: 1500, offerings: 200, total: 1700 },
        { month: 'October', tithe: 1500, offerings: 200, total: 1700 },
      ]
    }
  }

  const budgetVarianceData = {
    categories: [
      { name: 'Giving & Tithing', budgeted: 18000, actual: 18000, variance: 0, percentage: 0 },
      { name: 'Housing', budgeted: 23544, actual: 22776, variance: -768, percentage: -3.3 },
      { name: 'Transportation', budgeted: 9420, actual: 9900, variance: 480, percentage: 5.1 },
      { name: 'Educational/Business', budgeted: 7848, actual: 7200, variance: -648, percentage: -8.3 },
      { name: 'Debt Payments', budgeted: 7848, actual: 73056, variance: 65208, percentage: 831.0 },
      { name: 'Savings/Investments', budgeted: 7848, actual: 7848, variance: 0, percentage: 0 },
    ]
  }

  const reportTypes = [
    { id: 'annual-giving', name: 'Annual Giving Summary', icon: Heart },
    { id: 'budget-variance', name: 'Budget Variance Report', icon: TrendingUp },
    { id: 'tax-giving', name: 'Tax-Ready Giving Statement', icon: FileText },
    { id: 'stewardship-review', name: 'Stewardship Review', icon: DollarSign },
  ]

  const AnnualGivingReport = () => (
    <div className="space-y-6">
      <div className="bg-green-50 border border-green-200 rounded-lg p-6">
        <h3 className="text-lg font-bold text-green-900 mb-2">Annual Giving Summary {selectedYear}</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="text-center">
            <p className="text-2xl font-bold text-green-800">${annualGivingData[2024].totalGiving.toLocaleString()}</p>
            <p className="text-sm text-green-600">Total Giving</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-green-800">${annualGivingData[2024].tithe.toLocaleString()}</p>
            <p className="text-sm text-green-600">Tithe</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-green-800">${annualGivingData[2024].offerings.toLocaleString()}</p>
            <p className="text-sm text-green-600">Offerings</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-green-800">18.7%</p>
            <p className="text-sm text-green-600">% of Income</p>
          </div>
        </div>
        
        <div className="border-t border-green-200 pt-4">
          <h4 className="font-medium text-green-900 mb-3">Monthly Breakdown</h4>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="border-b border-green-200">
                  <th className="text-left py-2 text-green-800">Month</th>
                  <th className="text-right py-2 text-green-800">Tithe</th>
                  <th className="text-right py-2 text-green-800">Offerings</th>
                  <th className="text-right py-2 text-green-800">Total</th>
                </tr>
              </thead>
              <tbody>
                {annualGivingData[2024].months.map((month, index) => (
                  <tr key={index} className="border-b border-green-100">
                    <td className="py-2 text-green-900">{month.month}</td>
                    <td className="py-2 text-right text-green-900">${month.tithe.toLocaleString()}</td>
                    <td className="py-2 text-right text-green-900">${month.offerings.toLocaleString()}</td>
                    <td className="py-2 text-right font-medium text-green-900">${month.total.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-blue-800 italic">
          "Remember this: Whoever sows sparingly will also reap sparingly, and whoever sows generously will also reap generously." - 2 Corinthians 9:6
        </p>
      </div>
    </div>
  )

  const BudgetVarianceReport = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Budget Variance Analysis {selectedYear}</h3>
        
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 text-gray-800">Category</th>
                <th className="text-right py-3 text-gray-800">Budgeted</th>
                <th className="text-right py-3 text-gray-800">Actual</th>
                <th className="text-right py-3 text-gray-800">Variance</th>
                <th className="text-right py-3 text-gray-800">% Variance</th>
              </tr>
            </thead>
            <tbody>
              {budgetVarianceData.categories.map((category, index) => (
                <tr key={index} className="border-b border-gray-100">
                  <td className="py-3 text-gray-900 font-medium">{category.name}</td>
                  <td className="py-3 text-right text-gray-900">${category.budgeted.toLocaleString()}</td>
                  <td className="py-3 text-right text-gray-900">${category.actual.toLocaleString()}</td>
                  <td className={`py-3 text-right font-medium ${
                    category.variance > 0 ? 'text-red-600' : category.variance < 0 ? 'text-green-600' : 'text-gray-900'
                  }`}>
                    {category.variance > 0 ? '+' : ''}${category.variance.toLocaleString()}
                  </td>
                  <td className={`py-3 text-right font-medium ${
                    category.percentage > 0 ? 'text-red-600' : category.percentage < 0 ? 'text-green-600' : 'text-gray-900'
                  }`}>
                    {category.percentage > 0 ? '+' : ''}{category.percentage}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )

  const TaxGivingStatement = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-8 border">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Charitable Giving Statement</h2>
          <p className="text-gray-600">Tax Year {selectedYear}</p>
        </div>
        
        <div className="border-t border-b border-gray-200 py-6 mb-6">
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Donor Information</h4>
              <p className="text-gray-700">Dr. George B. Thompson</p>
              <p className="text-gray-700">Thompson Wealth Management</p>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Total Charitable Giving</h4>
              <p className="text-3xl font-bold text-green-600">${annualGivingData[2024].totalGiving.toLocaleString()}</p>
            </div>
          </div>
        </div>
        
        <div className="space-y-4">
          <h4 className="font-medium text-gray-900">Breakdown by Category</h4>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-700">Church Tithe</span>
              <span className="font-medium">${annualGivingData[2024].tithe.toLocaleString()}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-700">Offerings</span>
              <span className="font-medium">${annualGivingData[2024].offerings.toLocaleString()}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-700">Missions</span>
              <span className="font-medium">${annualGivingData[2024].missions.toLocaleString()}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-700">Charity</span>
              <span className="font-medium">${annualGivingData[2024].charity.toLocaleString()}</span>
            </div>
          </div>
        </div>
        
        <div className="mt-8 pt-6 border-t border-gray-200 text-sm text-gray-600">
          <p>This statement summarizes your charitable contributions for tax year {selectedYear}. Please consult with your tax professional for proper reporting.</p>
        </div>
      </div>
    </div>
  )

  const StewardshipReview = () => (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg shadow-md p-6 text-white">
        <h3 className="text-xl font-bold mb-4">Annual Stewardship Review {selectedYear}</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold">Faithful</p>
            <p className="text-sm opacity-90">Giving Consistency</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold">18.7%</p>
            <p className="text-sm opacity-90">Income Given</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold">Generous</p>
            <p className="text-sm opacity-90">Heart Condition</p>
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow-md p-6">
        <h4 className="font-bold text-gray-900 mb-4">Stewardship Highlights</h4>
        <div className="space-y-3">
          <div className="flex items-start">
            <div className="bg-green-100 p-1 rounded-full mr-3 mt-1">
              <svg className="h-4 w-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <p className="text-gray-700">Consistent monthly tithing of $1,500 (10% of income)</p>
          </div>
          <div className="flex items-start">
            <div className="bg-green-100 p-1 rounded-full mr-3 mt-1">
              <svg className="h-4 w-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <p className="text-gray-700">Additional offerings averaging $200/month above tithe</p>
          </div>
          <div className="flex items-start">
            <div className="bg-green-100 p-1 rounded-full mr-3 mt-1">
              <svg className="h-4 w-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <p className="text-gray-700">Supporting missions and charitable causes beyond local church</p>
          </div>
        </div>
      </div>
      
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-blue-800 italic text-center">
          "Well done, good and faithful servant! You have been faithful with a few things; I will put you in charge of many things." - Matthew 25:23
        </p>
      </div>
    </div>
  )

  const renderReport = () => {
    switch (selectedReport) {
      case 'annual-giving':
        return <AnnualGivingReport />
      case 'budget-variance':
        return <BudgetVarianceReport />
      case 'tax-giving':
        return <TaxGivingStatement />
      case 'stewardship-review':
        return <StewardshipReview />
      default:
        return <AnnualGivingReport />
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Financial Reports</h1>
        
        {/* Controls */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Report Type</label>
              <select
                value={selectedReport}
                onChange={(e) => setSelectedReport(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {reportTypes.map((type) => (
                  <option key={type.id} value={type.id}>
                    {type.name}
                  </option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Year</label>
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(parseInt(e.target.value))}
                className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value={2024}>2024</option>
                <option value={2023}>2023</option>
                <option value={2022}>2022</option>
              </select>
            </div>
          </div>
          
          <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors flex items-center">
            <Download className="h-4 w-4 mr-2" />
            Export PDF
          </button>
        </div>
      </div>

      {/* Report Content */}
      {renderReport()}
    </div>
  )
}