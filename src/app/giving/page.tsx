'use client'

import { useState } from 'react'
import { Heart, Plus, Edit, Trash2 } from 'lucide-react'

interface GivingEntry {
  id: string
  date: string
  recipient: string
  amount: number
  type: 'tithe' | 'offering' | 'missions' | 'charity'
  notes: string
  checkNumber?: string
}

export default function GivingPage() {
  const [givingEntries, setGivingEntries] = useState<GivingEntry[]>([
    {
      id: '1',
      date: '2024-10-01',
      recipient: 'First Baptist Church',
      amount: 1500,
      type: 'tithe',
      notes: 'Monthly tithe - 10% of income',
      checkNumber: '2960'
    },
    {
      id: '2',
      date: '2024-10-15',
      recipient: 'World Vision',
      amount: 200,
      type: 'charity',
      notes: 'Child sponsorship',
    }
  ])

  const [showForm, setShowForm] = useState(false)
  const [editingEntry, setEditingEntry] = useState<GivingEntry | null>(null)

  const currentMonth = new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
  const monthlyTotal = givingEntries.reduce((sum, entry) => sum + entry.amount, 0)
  const titheTotal = givingEntries.filter(entry => entry.type === 'tithe').reduce((sum, entry) => sum + entry.amount, 0)
  const offeringsTotal = monthlyTotal - titheTotal

  const GivingForm = ({ entry, onSave, onCancel }: { 
    entry?: GivingEntry | null, 
    onSave: (entry: GivingEntry) => void, 
    onCancel: () => void 
  }) => {
    const [formData, setFormData] = useState({
      date: entry?.date || new Date().toISOString().split('T')[0],
      recipient: entry?.recipient || '',
      amount: entry?.amount || 0,
      type: entry?.type || 'tithe' as const,
      notes: entry?.notes || '',
      checkNumber: entry?.checkNumber || ''
    })

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault()
      onSave({
        id: entry?.id || Date.now().toString(),
        ...formData
      })
    }

    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">
          {entry ? 'Edit Giving Entry' : 'Add New Giving Entry'}
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({...formData, date: e.target.value})}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                <option value="tithe">Tithe (10%)</option>
                <option value="offering">Church Offering</option>
                <option value="missions">Missions</option>
                <option value="charity">Charity/Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Recipient</label>
              <input
                type="text"
                value={formData.recipient}
                onChange={(e) => setFormData({...formData, recipient: e.target.value})}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Church, ministry, or organization"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Amount</label>
              <input
                type="number"
                value={formData.amount}
                onChange={(e) => setFormData({...formData, amount: parseFloat(e.target.value) || 0})}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="0.00"
                step="0.01"
                min="0"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Check Number (Optional)</label>
              <input
                type="text"
                value={formData.checkNumber}
                onChange={(e) => setFormData({...formData, checkNumber: e.target.value})}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Check #"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
              <input
                type="text"
                value={formData.notes}
                onChange={(e) => setFormData({...formData, notes: e.target.value})}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Purpose or notes"
              />
            </div>
          </div>
          <div className="flex space-x-4">
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
            >
              {entry ? 'Update' : 'Add'} Giving Entry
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

  const handleSave = (entry: GivingEntry) => {
    if (editingEntry) {
      setGivingEntries(entries => entries.map(e => e.id === entry.id ? entry : e))
      setEditingEntry(null)
    } else {
      setGivingEntries(entries => [...entries, entry])
    }
    setShowForm(false)
  }

  const handleEdit = (entry: GivingEntry) => {
    setEditingEntry(entry)
    setShowForm(true)
  }

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this giving entry?')) {
      setGivingEntries(entries => entries.filter(e => e.id !== id))
    }
  }

  return (
    <div className="space-y-8">
      {/* Biblical Quote for Giving */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-6">
        <blockquote className="text-lg italic text-green-800 mb-2">
          "Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver."
        </blockquote>
        <cite className="text-sm text-green-600">— 2 Corinthians 9:7</cite>
      </div>

      {/* Giving Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6 giving-highlight">
          <div className="flex items-center">
            <Heart className="h-8 w-8 text-green-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-green-700">Monthly Tithe</p>
              <p className="text-2xl font-bold text-green-800">${titheTotal.toLocaleString()}</p>
              <p className="text-xs text-green-600">Honoring the first fruits</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <Heart className="h-8 w-8 text-blue-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Offerings & Gifts</p>
              <p className="text-2xl font-bold text-gray-900">${offeringsTotal.toLocaleString()}</p>
              <p className="text-xs text-gray-500">Above and beyond</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <Heart className="h-8 w-8 text-purple-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Total Giving</p>
              <p className="text-2xl font-bold text-gray-900">${monthlyTotal.toLocaleString()}</p>
              <p className="text-xs text-gray-500">{currentMonth}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Add New Entry Button */}
      {!showForm && (
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-900">Giving History</h2>
          <button
            onClick={() => setShowForm(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors flex items-center"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Giving Entry
          </button>
        </div>
      )}

      {/* Giving Form */}
      {showForm && (
        <GivingForm
          entry={editingEntry}
          onSave={handleSave}
          onCancel={() => {
            setShowForm(false)
            setEditingEntry(null)
          }}
        />
      )}

      {/* Giving Entries List */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Recent Giving</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Recipient</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Notes</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {givingEntries.map((entry) => (
                <tr key={entry.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {new Date(entry.date).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      entry.type === 'tithe' ? 'bg-green-100 text-green-800' :
                      entry.type === 'offering' ? 'bg-blue-100 text-blue-800' :
                      entry.type === 'missions' ? 'bg-purple-100 text-purple-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {entry.type.charAt(0).toUpperCase() + entry.type.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{entry.recipient}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    ${entry.amount.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 max-w-xs truncate">
                    {entry.notes}
                    {entry.checkNumber && <span className="text-gray-400"> • Check #{entry.checkNumber}</span>}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button
                      onClick={() => handleEdit(entry)}
                      className="text-blue-600 hover:text-blue-900 mr-3"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(entry.id)}
                      className="text-red-600 hover:text-red-900"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Stewardship Encouragement */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="font-medium text-blue-900 mb-2">Faithful Stewardship</h3>
        <p className="text-blue-700">
          Your consistent giving of ${titheTotal.toLocaleString()} demonstrates faithful stewardship. 
          Remember that every gift, whether large or small, is precious to God when given with a cheerful heart.
        </p>
      </div>
    </div>
  )
}