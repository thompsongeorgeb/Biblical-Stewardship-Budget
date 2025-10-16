'use client'

import { useState, useEffect } from 'react'
import { Settings, Download, Upload, Trash2, Save, RefreshCw } from 'lucide-react'
import { saveToStorage, getFromStorage, clearStorage, exportData, importData } from '@/lib/storage'

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    defaultTithePercentage: 10,
    currency: 'USD',
    dateFormat: 'MM/dd/yyyy',
    theme: 'light',
    showBiblicalQuotes: true,
    budgetCategories: {
      housing: 30,
      transportation: 12,
      education: 10,
      debt: 10,
      savings: 10,
      entertainment: 5,
      personalCare: 5,
      medical: 5,
      miscellaneous: 3
    },
    notifications: {
      budgetOverage: true,
      lowGiving: false,
      monthlyReminders: true
    }
  })

  const [exportSuccess, setExportSuccess] = useState(false)
  const [importSuccess, setImportSuccess] = useState(false)

  useEffect(() => {
    const savedSettings = getFromStorage('settings')
    if (savedSettings) {
      setSettings({ ...settings, ...savedSettings })
    }
  }, [])

  const handleSave = () => {
    saveToStorage('settings', settings)
    alert('Settings saved successfully!')
  }

  const handleExport = () => {
    const data = exportData()
    const blob = new Blob([data], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `biblical-budget-backup-${new Date().toISOString().split('T')[0]}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
    
    setExportSuccess(true)
    setTimeout(() => setExportSuccess(false), 3000)
  }

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string
        if (importData(content)) {
          setImportSuccess(true)
          setTimeout(() => {
            setImportSuccess(false)
            window.location.reload()
          }, 2000)
        } else {
          alert('Error importing data. Please check the file format.')
        }
      } catch (error) {
        alert('Error reading file. Please try again.')
      }
    }
    reader.readAsText(file)
  }

  const handleReset = () => {
    if (confirm('Are you sure you want to reset all data? This cannot be undone.')) {
      clearStorage()
      alert('All data has been reset. The page will reload.')
      window.location.reload()
    }
  }

  const updateBudgetCategory = (category: string, value: number) => {
    setSettings({
      ...settings,
      budgetCategories: {
        ...settings.budgetCategories,
        [category]: value
      }
    })
  }

  const updateNotification = (type: string, value: boolean) => {
    setSettings({
      ...settings,
      notifications: {
        ...settings.notifications,
        [type]: value
      }
    })
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center mb-4">
          <Settings className="h-6 w-6 text-blue-600 mr-3" />
          <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        </div>
        <p className="text-gray-600">Customize your Biblical Stewardship Budget experience</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* General Settings */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">General Settings</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Default Tithe Percentage
              </label>
              <div className="flex items-center space-x-2">
                <input
                  type="number"
                  value={settings.defaultTithePercentage}
                  onChange={(e) => setSettings({...settings, defaultTithePercentage: parseInt(e.target.value)})}
                  className="w-20 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  min="0"
                  max="100"
                />
                <span className="text-gray-600">%</span>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Currency
              </label>
              <select
                value={settings.currency}
                onChange={(e) => setSettings({...settings, currency: e.target.value})}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="GBP">GBP (£)</option>
                <option value="CAD">CAD (C$)</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Date Format
              </label>
              <select
                value={settings.dateFormat}
                onChange={(e) => setSettings({...settings, dateFormat: e.target.value})}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="MM/dd/yyyy">MM/dd/yyyy</option>
                <option value="dd/MM/yyyy">dd/MM/yyyy</option>
                <option value="yyyy-MM-dd">yyyy-MM-dd</option>
              </select>
            </div>
            
            <div>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={settings.showBiblicalQuotes}
                  onChange={(e) => setSettings({...settings, showBiblicalQuotes: e.target.checked})}
                  className="mr-2"
                />
                <span className="text-sm text-gray-700">Show Biblical quotes and encouragement</span>
              </label>
            </div>
          </div>
        </div>

        {/* Budget Category Percentages */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Budget Category Percentages</h2>
          
          <div className="space-y-3">
            {Object.entries(settings.budgetCategories).map(([category, percentage]) => (
              <div key={category} className="flex items-center justify-between">
                <label className="text-sm font-medium text-gray-700 capitalize">
                  {category.replace(/([A-Z])/g, ' $1').trim()}
                </label>
                <div className="flex items-center space-x-2">
                  <input
                    type="number"
                    value={percentage}
                    onChange={(e) => updateBudgetCategory(category, parseInt(e.target.value))}
                    className="w-16 border border-gray-300 rounded-md px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    min="0"
                    max="100"
                  />
                  <span className="text-sm text-gray-600">%</span>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-4 p-3 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-700">
              Total: {Object.values(settings.budgetCategories).reduce((a, b) => a + b, 0)}% 
              (Giving 10% not included)
            </p>
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Notifications</h2>
          
          <div className="space-y-3">
            <div>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={settings.notifications.budgetOverage}
                  onChange={(e) => updateNotification('budgetOverage', e.target.checked)}
                  className="mr-3"
                />
                <div>
                  <span className="text-sm font-medium text-gray-700">Budget Overage Alerts</span>
                  <p className="text-xs text-gray-500">Get notified when spending exceeds budget</p>
                </div>
              </label>
            </div>
            
            <div>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={settings.notifications.lowGiving}
                  onChange={(e) => updateNotification('lowGiving', e.target.checked)}
                  className="mr-3"
                />
                <div>
                  <span className="text-sm font-medium text-gray-700">Low Giving Reminders</span>
                  <p className="text-xs text-gray-500">Gentle reminders about giving goals</p>
                </div>
              </label>
            </div>
            
            <div>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={settings.notifications.monthlyReminders}
                  onChange={(e) => updateNotification('monthlyReminders', e.target.checked)}
                  className="mr-3"
                />
                <div>
                  <span className="text-sm font-medium text-gray-700">Monthly Review Reminders</span>
                  <p className="text-xs text-gray-500">Monthly stewardship review prompts</p>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Data Management */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Data Management</h2>
          
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">Export Data</h3>
              <button
                onClick={handleExport}
                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors flex items-center"
              >
                <Download className="h-4 w-4 mr-2" />
                Export Backup
              </button>
              {exportSuccess && (
                <p className="text-sm text-green-600 mt-1">✓ Data exported successfully!</p>
              )}
            </div>
            
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">Import Data</h3>
              <input
                type="file"
                accept=".json"
                onChange={handleImport}
                className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
              />
              {importSuccess && (
                <p className="text-sm text-green-600 mt-1">✓ Data imported successfully! Reloading...</p>
              )}
            </div>
            
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">Reset All Data</h3>
              <button
                onClick={handleReset}
                className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors flex items-center"
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Reset Everything
              </button>
              <p className="text-xs text-red-500 mt-1">⚠️ This will delete all your data</p>
            </div>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <button
          onClick={handleSave}
          className="bg-green-600 text-white px-6 py-3 rounded-md hover:bg-green-700 transition-colors flex items-center text-lg"
        >
          <Save className="h-5 w-5 mr-2" />
          Save All Settings
        </button>
      </div>

      {/* Biblical Encouragement */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-6">
        <h3 className="font-medium text-green-900 mb-2">Faithful Management</h3>
        <p className="text-green-700 italic">
          "Moreover, it is required of stewards that they be found faithful." - 1 Corinthians 4:2
        </p>
        <p className="text-green-700 mt-2 text-sm">
          These settings help you manage God's resources according to biblical principles and your personal convictions.
        </p>
      </div>
    </div>
  )
}