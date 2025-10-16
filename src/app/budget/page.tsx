'use client'

import { useState } from 'react'
import { Plus, Edit, DollarSign, TrendingUp, TrendingDown, Minus } from 'lucide-react'

interface BudgetCategory {
  id: string
  name: string
  percentage: number
  budgeted: number
  actual: number
  subcategories: BudgetSubcategory[]
}

interface BudgetSubcategory {
  id: string
  name: string
  budgeted: number
  actual: number
  notes?: string
}

export default function BudgetPage() {
  const netSpendableIncome = 6539.64 // Based on your Excel data

  const [budgetCategories, setBudgetCategories] = useState<BudgetCategory[]>([
    {
      id: 'giving',
      name: 'Giving & Tithing',
      percentage: 10,
      budgeted: 1500,
      actual: 1500,
      subcategories: [
        { id: 'tithe', name: 'Tithe (10%)', budgeted: 1500, actual: 1500, notes: 'Monthly tithe to church' }
      ]
    },
    {
      id: 'housing',
      name: 'Housing',
      percentage: 30,
      budgeted: 1962,
      actual: 1898,
      subcategories: [
        { id: 'mortgage', name: 'Mortgage - WF MTG', budgeted: 2503, actual: 2503 },
        { id: 'utilities-electric', name: 'So Cal Edison Gas', budgeted: 52, actual: 52 },
        { id: 'utilities-water', name: 'Water', budgeted: 82, actual: 82 },
        { id: 'internet', name: 'Cable/Internet - Spectrum', budgeted: 95, actual: 95 },
        { id: 'power', name: 'Pasadena Water & Power', budgeted: 625, actual: 625, notes: 'Every other month' },
        { id: 'cleaning', name: 'Cleaning Professional', budgeted: 200, actual: 200 },
        { id: 'security', name: 'ADT Security', budgeted: 40, actual: 40, notes: 'Quarterly payment' },
        { id: 'phone', name: 'Cell Phone - Verizon', budgeted: 131, actual: 131 },
        { id: 'groceries', name: 'Groceries', budgeted: 400, actual: 400 }
      ]
    },
    {
      id: 'transportation',
      name: 'Transportation',
      percentage: 12,
      budgeted: 785,
      actual: 825,
      subcategories: [
        { id: 'gas', name: 'Gas - Credit Card', budgeted: 75, actual: 75 },
        { id: 'insurance', name: 'Auto Insurance - GEICO', budgeted: 150, actual: 150, notes: '4 installments - $845.60/yr' },
        { id: 'maintenance', name: 'Maintenance/Repair/AAA', budgeted: 100, actual: 100 },
        { id: 'registration', name: 'Auto Registration & License', budgeted: 0, actual: 250, notes: 'Annual' }
      ]
    },
    {
      id: 'education',
      name: 'Educational/Business',
      percentage: 10,
      budgeted: 654,
      actual: 600,
      subcategories: [
        { id: 'subscriptions', name: 'Business Subscriptions/Websites', budgeted: 0, actual: 0 },
        { id: 'books', name: 'Books & Materials - Amazon', budgeted: 0, actual: 0 },
        { id: 'training', name: 'Education/Training', budgeted: 0, actual: 0 }
      ]
    },
    {
      id: 'debt',
      name: 'Installment Debt',
      percentage: 10,
      budgeted: 654,
      actual: 6088,
      subcategories: [
        { id: 'amex', name: 'AMEX', budgeted: 2661, actual: 2661, notes: '$913 min pay - $7.5K new charges' },
        { id: 'bna', name: 'BNA', budgeted: 3428, actual: 3428, notes: '$913 min recommended' },
        { id: 'sba', name: 'SBA Loan', budgeted: 353, actual: 353, notes: 'Interest and payment - $50K balance' }
      ]
    },
    {
      id: 'savings',
      name: 'Savings/Investments',
      percentage: 10,
      budgeted: 654,
      actual: 654,
      subcategories: [
        { id: 'savings-account', name: 'Savings 5723', budgeted: 0, actual: 0, notes: 'From SBA loan funds - $10,981' },
        { id: 'prudential', name: 'Prudential Life Insurance', budgeted: 0, actual: 0, notes: '$20.6K lump sum' },
        { id: 'schwab', name: 'Schwab', budgeted: 0, actual: 0, notes: '$560,165.81' },
        { id: 'tiaa', name: 'TIAA', budgeted: 0, actual: 0, notes: '$694,715.90' }
      ]
    },
    {
      id: 'entertainment',
      name: 'Entertainment/Recreation',
      percentage: 5,
      budgeted: 327,
      actual: 400,
      subcategories: [
        { id: 'dining', name: 'Dining Out', budgeted: 200, actual: 250, notes: '$4500 CC approx' },
        { id: 'amazon', name: 'Amazon', budgeted: 0, actual: 0, notes: '$11K AMEX CC' },
        { id: 'grubhub', name: 'Grub Hub', budgeted: 50, actual: 50, notes: '$1427 AMEX' },
        { id: 'streaming', name: 'Streaming Services', budgeted: 77, actual: 77, notes: 'Netflix $7.99 + Fubo $110.47' }
      ]
    },
    {
      id: 'personal',
      name: 'Personal Care',
      percentage: 5,
      budgeted: 327,
      actual: 300,
      subcategories: [
        { id: 'toiletries', name: 'Toiletries/Cosmetics', budgeted: 50, actual: 50 },
        { id: 'hair', name: 'Hair - Check', budgeted: 150, actual: 150 },
        { id: 'clothing', name: 'Clothing', budgeted: 100, actual: 100 }
      ]
    },
    {
      id: 'medical',
      name: 'Risk Management/Medical',
      percentage: 5,
      budgeted: 327,
      actual: 527,
      subcategories: [
        { id: 'life-insurance', name: 'Life Insurance - Prudential', budgeted: 26, actual: 26, notes: '$20K cash value' },
        { id: 'doctor', name: 'Doctor Visits', budgeted: 100, actual: 100 },
        { id: 'prescriptions', name: 'Prescriptions', budgeted: 200, actual: 200 }
      ]
    },
    {
      id: 'miscellaneous',
      name: 'Miscellaneous',
      percentage: 3,
      budgeted: 196,
      actual: 250,
      subcategories: [
        { id: 'gifts', name: 'Gifts (Family/Friends)', budgeted: 50, actual: 50 },
        { id: 'petty', name: 'Petty/Pocket Cash', budgeted: 200, actual: 200 },
        { id: 'netflix', name: 'Netflix', budgeted: 8, actual: 8 },
        { id: 'ink', name: 'HP Ink', budgeted: 18, actual: 18 }
      ]
    }
  ])

  const [editingCategory, setEditingCategory] = useState<string | null>(null)

  const totalBudgeted = budgetCategories.reduce((sum, cat) => sum + cat.budgeted, 0)
  const totalActual = budgetCategories.reduce((sum, cat) => sum + cat.actual, 0)
  const budgetVariance = totalActual - totalBudgeted

  const updateCategoryBudget = (categoryId: string, subcategoryId: string, field: 'budgeted' | 'actual', value: number) => {
    setBudgetCategories(categories => 
      categories.map(cat => {
        if (cat.id === categoryId) {
          const updatedSubcategories = cat.subcategories.map(sub => 
            sub.id === subcategoryId ? { ...sub, [field]: value } : sub
          )
          const newBudgeted = updatedSubcategories.reduce((sum, sub) => sum + sub.budgeted, 0)
          const newActual = updatedSubcategories.reduce((sum, sub) => sum + sub.actual, 0)
          
          return {
            ...cat,
            subcategories: updatedSubcategories,
            budgeted: newBudgeted,
            actual: newActual
          }
        }
        return cat
      })
    )
  }

  const getVarianceColor = (budgeted: number, actual: number) => {
    const variance = actual - budgeted
    if (Math.abs(variance) < budgeted * 0.05) return 'text-green-600' // Within 5%
    if (variance > 0) return 'text-red-600' // Over budget
    return 'text-blue-600' // Under budget
  }

  const getVarianceIcon = (budgeted: number, actual: number) => {
    const variance = actual - budgeted
    if (Math.abs(variance) < budgeted * 0.05) return null
    if (variance > 0) return <TrendingUp className="h-4 w-4 text-red-600" />
    return <TrendingDown className="h-4 w-4 text-blue-600" />
  }

  return (
    <div className="space-y-8">
      {/* Budget Summary */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Monthly Budget Overview</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <div className="bg-blue-50 rounded-lg p-4">
            <div className="flex items-center">
              <DollarSign className="h-6 w-6 text-blue-600" />
              <div className="ml-3">
                <p className="text-sm font-medium text-blue-700">Net Spendable Income</p>
                <p className="text-xl font-bold text-blue-900">${netSpendableIncome.toLocaleString()}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center">
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-700">Total Budgeted</p>
                <p className="text-xl font-bold text-gray-900">${totalBudgeted.toLocaleString()}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center">
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-700">Total Actual</p>
                <p className="text-xl font-bold text-gray-900">${totalActual.toLocaleString()}</p>
              </div>
            </div>
          </div>
          
          <div className={`rounded-lg p-4 ${budgetVariance >= 0 ? 'bg-red-50' : 'bg-green-50'}`}>
            <div className="flex items-center">
              {budgetVariance >= 0 ? 
                <TrendingUp className="h-6 w-6 text-red-600" /> : 
                <TrendingDown className="h-6 w-6 text-green-600" />
              }
              <div className="ml-3">
                <p className={`text-sm font-medium ${budgetVariance >= 0 ? 'text-red-700' : 'text-green-700'}`}>
                  Variance
                </p>
                <p className={`text-xl font-bold ${budgetVariance >= 0 ? 'text-red-900' : 'text-green-900'}`}>
                  {budgetVariance >= 0 ? '+' : ''}${budgetVariance.toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Budget Categories */}
      <div className="space-y-6">
        {budgetCategories.map((category) => (
          <div key={category.id} className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className={`px-6 py-4 border-l-4 ${
              category.id === 'giving' ? 'border-green-500 bg-green-50' : 'border-blue-500 bg-gray-50'
            }`}>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-medium text-gray-900">{category.name}</h3>
                  <p className="text-sm text-gray-500">
                    {category.percentage}% of net income • 
                    Budgeted: ${category.budgeted.toLocaleString()} • 
                    Actual: ${category.actual.toLocaleString()}
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  {getVarianceIcon(category.budgeted, category.actual)}
                  <span className={`font-medium ${getVarianceColor(category.budgeted, category.actual)}`}>
                    {category.actual > category.budgeted ? '+' : ''}
                    ${(category.actual - category.budgeted).toLocaleString()}
                  </span>
                  <button
                    onClick={() => setEditingCategory(editingCategory === category.id ? null : category.id)}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    <Edit className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
            
            <div className="px-6 py-4">
              <div className="space-y-3">
                {category.subcategories.map((subcategory) => (
                  <div key={subcategory.id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0">
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{subcategory.name}</p>
                      {subcategory.notes && (
                        <p className="text-xs text-gray-500">{subcategory.notes}</p>
                      )}
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="text-xs text-gray-500">Budgeted</p>
                        {editingCategory === category.id ? (
                          <input
                            type="number"
                            value={subcategory.budgeted}
                            onChange={(e) => updateCategoryBudget(category.id, subcategory.id, 'budgeted', parseFloat(e.target.value) || 0)}
                            className="w-20 text-sm border rounded px-2 py-1"
                          />
                        ) : (
                          <p className="text-sm font-medium">${subcategory.budgeted.toLocaleString()}</p>
                        )}
                      </div>
                      
                      <div className="text-right">
                        <p className="text-xs text-gray-500">Actual</p>
                        {editingCategory === category.id ? (
                          <input
                            type="number"
                            value={subcategory.actual}
                            onChange={(e) => updateCategoryBudget(category.id, subcategory.id, 'actual', parseFloat(e.target.value) || 0)}
                            className="w-20 text-sm border rounded px-2 py-1"
                          />
                        ) : (
                          <p className="text-sm font-medium">${subcategory.actual.toLocaleString()}</p>
                        )}
                      </div>
                      
                      <div className="w-16 text-right">
                        <p className={`text-sm font-medium ${getVarianceColor(subcategory.budgeted, subcategory.actual)}`}>
                          {subcategory.actual > subcategory.budgeted ? '+' : ''}
                          ${(subcategory.actual - subcategory.budgeted).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Stewardship Principle */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="font-medium text-blue-900 mb-2">Stewardship Principle</h3>
        <p className="text-blue-700">
          "But remember the Lord your God, for it is he who gives you the ability to produce wealth" (Deuteronomy 8:18). 
          Use this budget as a tool to honor God with the resources He has entrusted to you.
        </p>
      </div>
    </div>
  )
}