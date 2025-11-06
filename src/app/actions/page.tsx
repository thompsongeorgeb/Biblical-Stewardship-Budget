'use client'

// Actions Page
// Displays and manages personalized action items for financial improvement

import React, { useState } from 'react'
import { useActions } from '@/hooks/useActions'
import { ActionCard } from '@/components/actions/ActionCard'
import { Loader2, Target, TrendingUp, AlertCircle, Sparkles } from 'lucide-react'

// Sample recommendations (these would come from the rules engine in production)
const getRecommendations = (actionTitle: string): string[] => {
  const recommendations: Record<string, string[]> = {
    'debt': [
      'List all debts from smallest to largest (debt snowball)',
      'Look for ways to increase income through side work',
      'Avoid taking on any new debt',
      'Consider seeking help from a financial counselor',
      'Review interest rates and consider consolidation'
    ],
    'giving': [
      'Start with the first fruits principle - give before other expenses',
      'Give cheerfully and not out of obligation',
      'Trust God with your finances',
      'Consider setting up automatic transfers',
      'Pray about your giving and ask for God\'s guidance'
    ],
    'emergency': [
      'Start with a goal of $1,000 as a starter fund',
      'Set aside at least 10% of income each month',
      'Automate transfers to savings on payday',
      'Keep fund in separate, easily accessible account',
      'Don\'t use emergency fund for non-emergencies'
    ],
    'savings': [
      'Automate savings transfers on payday',
      'Start small and gradually increase the amount',
      'Save windfalls (tax refunds, bonuses)',
      'Track progress and celebrate milestones',
      'Consider high-yield savings accounts'
    ],
    'category': [
      'Review recent transactions in this category',
      'Identify unnecessary or impulse purchases',
      'Set a firm spending limit for the month',
      'Track spending daily to stay aware',
      'Look for alternatives or cheaper options'
    ]
  }

  // Match keywords in title to recommendation sets
  if (actionTitle.toLowerCase().includes('debt')) return recommendations.debt
  if (actionTitle.toLowerCase().includes('giving') || actionTitle.toLowerCase().includes('tithe')) return recommendations.giving
  if (actionTitle.toLowerCase().includes('emergency')) return recommendations.emergency
  if (actionTitle.toLowerCase().includes('savings')) return recommendations.savings
  if (actionTitle.toLowerCase().includes('reduce') || actionTitle.toLowerCase().includes('spending')) return recommendations.category

  return [
    'Review your budget regularly',
    'Track your progress consistently',
    'Celebrate small wins along the way',
    'Stay committed to your financial goals',
    'Pray for wisdom and discipline'
  ]
}

export default function ActionsPage() {
  const {
    actions,
    isLoading,
    error,
    isGenerating,
    generateActions,
    updateActionStatus,
    updateActionProgress,
    deleteAction
  } = useActions()

  const [filter, setFilter] = useState<'all' | 'active' | 'in_progress' | 'completed'>('all')
  const [showGenerated, setShowGenerated] = useState(false)

  const handleGenerate = async () => {
    try {
      await generateActions()
      setShowGenerated(true)
      setTimeout(() => setShowGenerated(false), 3000)
    } catch (err) {
      // Error is handled by the hook
    }
  }

  // Filter actions
  const filteredActions = actions.filter(action => {
    if (filter === 'all') return action.status !== 'dismissed'
    return action.status === filter
  })

  // Sort by priority (highest first), then by created date
  const sortedActions = [...filteredActions].sort((a, b) => {
    if (a.priority !== b.priority) {
      return b.priority - a.priority // Higher priority first
    }
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  })

  // Calculate stats
  const stats = {
    total: actions.filter(a => a.status !== 'dismissed').length,
    active: actions.filter(a => a.status === 'active').length,
    inProgress: actions.filter(a => a.status === 'in_progress').length,
    completed: actions.filter(a => a.status === 'completed').length,
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Action Plan
            </h1>
            <p className="text-gray-600">
              Personalized steps to improve your financial stewardship
            </p>
          </div>
          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                Generate Action Items
              </>
            )}
          </button>
        </div>

        {/* Success Message */}
        {showGenerated && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
            <p className="text-green-800 text-sm">
              ✓ Action items generated successfully based on your current budget!
            </p>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-lg shadow p-4 border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Actions</p>
                <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
              </div>
              <Target className="w-8 h-8 text-blue-500" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-4 border-l-4 border-gray-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Active</p>
                <p className="text-2xl font-bold text-gray-900">{stats.active}</p>
              </div>
              <AlertCircle className="w-8 h-8 text-gray-500" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-4 border-l-4 border-yellow-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">In Progress</p>
                <p className="text-2xl font-bold text-gray-900">{stats.inProgress}</p>
              </div>
              <TrendingUp className="w-8 h-8 text-yellow-500" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-4 border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Completed</p>
                <p className="text-2xl font-bold text-gray-900">{stats.completed}</p>
              </div>
              <Sparkles className="w-8 h-8 text-green-500" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-6">
        {(['all', 'active', 'in_progress', 'completed'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === f
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            {f === 'all' ? 'All' :
             f === 'in_progress' ? 'In Progress' :
             f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Error State */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
          <p className="text-red-800 text-sm">{error}</p>
        </div>
      )}

      {/* Loading State */}
      {isLoading && (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
        </div>
      )}

      {/* Action Items */}
      {!isLoading && (
        <>
          {sortedActions.length === 0 ? (
            <div className="bg-white rounded-lg shadow p-12 text-center">
              <Target className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                No action items yet
              </h3>
              <p className="text-gray-600 mb-6">
                Generate action items based on your current budget to get personalized recommendations.
              </p>
              <button
                onClick={handleGenerate}
                disabled={isGenerating}
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    Generate Action Items
                  </>
                )}
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {sortedActions.map((action) => (
                <ActionCard
                  key={action.id}
                  action={action}
                  recommendations={getRecommendations(action.title)}
                  onUpdateStatus={updateActionStatus}
                  onUpdateProgress={updateActionProgress}
                  onDelete={deleteAction}
                />
              ))}
            </div>
          )}
        </>
      )}

      {/* Biblical Encouragement */}
      {sortedActions.length > 0 && (
        <div className="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 border border-blue-100">
          <p className="text-gray-700 italic text-center">
            "The plans of the diligent lead to profit as surely as haste leads to poverty."
          </p>
          <p className="text-gray-600 text-sm text-center mt-2">
            — Proverbs 21:5
          </p>
        </div>
      )}
    </div>
  )
}
