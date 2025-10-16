'use client'

import { useState } from 'react'
import { DollarSign, Plus, Edit, Trash2, Calendar, TrendingUp } from 'lucide-react'

interface IncomeSource {
  id: string
  name: string
  type: 'employment' | 'retirement' | 'social_security' | 'investment' | 'other'
  amount: number
  frequency: 'monthly' | 'bi-weekly' | 'weekly' | 'annual'
  isActive: boolean
  startDate?: string
  notes?: string
}

export default function IncomePage() {
  const [incomeSources, setIncomeSources] = useState<IncomeSource[]>([
    {
      id: '1',
      name: 'Fuller Theological Seminary - Position 1',
      type: 'employment',
      amount: 4012.32,
      frequency: 'monthly',
      isActive: true,
      notes: 'Primary seminary position'
    },
    {
      id: '2',
      name: 'Fuller Theological Seminary - Position 2', 
      type: 'employment',
      amount: 4027.32,
      frequency: 'monthly',
      isActive: true,
      notes: 'Secondary seminary position'
    },
    {
      id: '3',
      name: 'Social Security Benefits',
      type: 'social_security',
      amount: 3800,
      frequency: 'monthly',
      isActive: false,
      startDate: '2025-01-01',
      notes: 'Starting January 2025 at age 70 - $51,600 annually'
    },
    {
      id: '4',
      name: 'Schwab Investment Account',
      type: 'investment',
      amount: 500,
      frequency: 'monthly',
      isActive: true,
      notes: 'Average monthly distributions from $560K portfolio'
    },
    {
      id: '5',
      name: 'TIAA Retirement Account',
      type: 'retirement',
      amount: 300,
      frequency: 'monthly',
      isActive: true,
      notes: 'Monthly distributions from $694K balance'
    }
  ])

  const [showForm, setShowForm] = useState(false)
  const [editingIncome, setEditingIncome] = useState<IncomeSource | null>(null)

  const currentMonthlyIncome = incomeSources
    .filter(source => source.isActive)
    .reduce((total, source) => {
      const monthlyAmount = source.frequency === 'annual' ? source.amount / 12 :
                           source.frequency === 'weekly' ? source.amount * 4.33 :
                           source.frequency === 'bi-weekly' ? source.amount * 2.17 :
                           source.amount
      return total + monthlyAmount
    }, 0)

  const futureMonthlyIncome = incomeSources
    .reduce((total, source) => {
      const monthlyAmount = source.frequency === 'annual' ? source.amount / 12 :
                           source.frequency === 'weekly' ? source.amount * 4.33 :
                           source.frequency === 'bi-weekly' ? source.amount * 2.17 :
                           source.amount
      return total + monthlyAmount
    }, 0)

  const IncomeForm = ({ income, onSave, onCancel }: { 
    income?: IncomeSource | null, 
    onSave: (income: IncomeSource) => void, 
    onCancel: () => void 
  }) => {
    const [formData, setFormData] = useState({
      name: income?.name || '',
      type: income?.type || 'employment' as const,
      amount: income?.amount || 0,
      frequency: income?.frequency || 'monthly' as const,
      isActive: income?.isActive ?? true,
      startDate: income?.startDate || '',
      notes: income?.notes || ''
    })

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault()
      onSave({
        id: income?.id || Date.now().toString(),
        ...formData
      })
    }

    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">
          {income ? 'Edit Income Source' : 'Add New Income Source'}
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Income Source Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., Fuller Theological Seminary"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({...formData, type: e.target.value as any})}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="employment">Employment</option>
                <option value="retirement">Retirement</option>
                <option value="social_security">Social Security</option>
                <option value="investment">Investment</option>
                <option value="other">Other</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Amount</label>
              <input
                type="number"
                value={formData.amount}
                onChange={(e) => setFormData({...formData, amount: parseFloat(e.target.value) || 0})}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                step="0.01"
                min="0"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Frequency</label>
              <select
                value={formData.frequency}
                onChange={(e) => setFormData({...formData, frequency: e.target.value as any})}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="monthly">Monthly</option>
                <option value="bi-weekly">Bi-weekly</option>
                <option value="weekly">Weekly</option>
                <option value="annual">Annual</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Start Date (Optional)</label>
              <input
                type="date"
                value={formData.startDate}
                onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({...formData, notes: e.target.value})}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={2}
                placeholder="Additional details about this income source"
              />
            </div>
            
            <div className="md:col-span-2">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={formData.isActive}
                  onChange={(e) => setFormData({...formData, isActive: e.target.checked})}
                  className="mr-2"
                />
                <span className="text-sm text-gray-700">Currently active income source</span>
              </label>
            </div>
          </div>
          
          <div className="flex space-x-4">
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
            >
              {income ? 'Update' : 'Add'} Income Source
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    )
  }

  const handleSave = (income: IncomeSource) => {
    if (editingIncome) {
      setIncomeSources(sources => sources.map(s => s.id === income.id ? income : s))
      setEditingIncome(null)
    } else {
      setIncomeSources(sources => [...sources, income])
    }
    setShowForm(false)
  }

  const handleEdit = (income: IncomeSource) => {
    setEditingIncome(income)
    setShowForm(true)
  }

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this income source?')) {
      setIncomeSources(sources => sources.filter(s => s.id !== id))
    }
  }

  const toggleActive = (id: string) => {
    setIncomeSources(sources => 
      sources.map(s => s.id === id ? {...s, isActive: !s.isActive} : s)
    )
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'employment': return 'bg-blue-100 text-blue-800'
      case 'retirement': return 'bg-purple-100 text-purple-800'
      case 'social_security': return 'bg-green-100 text-green-800'
      case 'investment': return 'bg-yellow-100 text-yellow-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-8">
      {/* Biblical Quote */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <blockquote className="text-lg italic text-blue-800 mb-2">
          "But remember the Lord your God, for it is he who gives you the ability to produce wealth"
        </blockquote>
        <cite className="text-sm text-blue-600">— Deuteronomy 8:18</cite>
      </div>

      {/* Income Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <DollarSign className="h-8 w-8 text-blue-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Current Monthly Income</p>
              <p className="text-2xl font-bold text-gray-900">${currentMonthlyIncome.toLocaleString()}</p>
              <p className="text-xs text-gray-500">Active sources only</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <TrendingUp className="h-8 w-8 text-green-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Future Monthly Income</p>
              <p className="text-2xl font-bold text-gray-900">${futureMonthlyIncome.toLocaleString()}</p>
              <p className="text-xs text-gray-500">Including Social Security</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <Calendar className="h-8 w-8 text-purple-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Annual Projected</p>
              <p className="text-2xl font-bold text-gray-900">${(futureMonthlyIncome * 12).toLocaleString()}</p>
              <p className="text-xs text-gray-500">From 2025 onwards</p>
            </div>
          </div>
        </div>
      </div>

      {/* Add Income Button */}
      {!showForm && (
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-900">Income Sources</h2>
          <button
            onClick={() => setShowForm(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors flex items-center"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Income Source
          </button>
        </div>
      )}

      {/* Income Form */}
      {showForm && (
        <IncomeForm
          income={editingIncome}
          onSave={handleSave}
          onCancel={() => {
            setShowForm(false)
            setEditingIncome(null)
          }}
        />
      )}

      {/* Income Sources List */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Your Income Sources</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Source</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Monthly</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {incomeSources.map((source) => {
                const monthlyAmount = source.frequency === 'annual' ? source.amount / 12 :
                                   source.frequency === 'weekly' ? source.amount * 4.33 :
                                   source.frequency === 'bi-weekly' ? source.amount * 2.17 :
                                   source.amount

                return (
                  <tr key={source.id} className={`hover:bg-gray-50 ${!source.isActive ? 'opacity-60' : ''}`}>
                    <td className="px-6 py-4">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{source.name}</div>
                        {source.notes && <div className="text-sm text-gray-500">{source.notes}</div>}
                        {source.startDate && (
                          <div className="text-xs text-blue-600">Starts: {new Date(source.startDate).toLocaleDateString()}</div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getTypeColor(source.type)}`}>
                        {source.type.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      ${source.amount.toLocaleString()} / {source.frequency}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      ${monthlyAmount.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <button
                        onClick={() => toggleActive(source.id)}
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          source.isActive 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-gray-100 text-gray-800'
                        }`}
                      >
                        {source.isActive ? 'Active' : 'Inactive'}
                      </button>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        onClick={() => handleEdit(source)}
                        className="text-blue-600 hover:text-blue-900 mr-3"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(source.id)}
                        className="text-red-600 hover:text-red-900"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Future Income Planning */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-6">
        <h3 className="font-medium text-green-900 mb-2">Income Planning & Stewardship</h3>
        <div className="space-y-2 text-green-700">
          <p>• Current monthly income allows for faithful $1,500 tithing (10%)</p>
          <p>• Social Security addition in January 2025 will increase giving capacity</p>
          <p>• Investment income provides additional stewardship opportunities</p>
          <p>• Consider increasing giving percentage as income grows</p>
        </div>
      </div>
    </div>
  )
}