'use client'

// Action Card Component
// Displays an action item with all details, recommendations, and controls

import React, { useState } from 'react'
import { BookOpen, ChevronDown, ChevronUp, CheckCircle2, Circle, PlayCircle, X } from 'lucide-react'
import { PriorityBadge } from './PriorityBadge'
import { ProgressBar } from './ProgressBar'

export interface ActionItem {
  id: string
  title: string
  description: string
  priority: number
  status: 'active' | 'in_progress' | 'completed' | 'dismissed'
  category?: string
  scriptureVerse?: string
  scriptureReference?: string
  progressPercentage: number
  targetAmount?: number
  currentAmount: number
  createdAt: string
  updatedAt: string
}

interface ActionCardProps {
  action: ActionItem
  recommendations?: string[]
  onUpdateStatus: (id: string, status: ActionItem['status']) => void
  onUpdateProgress: (id: string, percentage: number) => void
  onDelete: (id: string) => void
}

export function ActionCard({
  action,
  recommendations = [],
  onUpdateStatus,
  onUpdateProgress,
  onDelete
}: ActionCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [showProgressInput, setShowProgressInput] = useState(false)
  const [progressInput, setProgressInput] = useState(action.progressPercentage.toString())

  const handleStatusChange = (newStatus: ActionItem['status']) => {
    onUpdateStatus(action.id, newStatus)
  }

  const handleProgressSubmit = () => {
    const percentage = parseInt(progressInput)
    if (!isNaN(percentage) && percentage >= 0 && percentage <= 100) {
      onUpdateProgress(action.id, percentage)
      setShowProgressInput(false)
    }
  }

  const getStatusIcon = () => {
    switch (action.status) {
      case 'completed':
        return <CheckCircle2 className="w-5 h-5 text-green-600" />
      case 'in_progress':
        return <PlayCircle className="w-5 h-5 text-blue-600" />
      default:
        return <Circle className="w-5 h-5 text-gray-400" />
    }
  }

  const isCompleted = action.status === 'completed'
  const isDismissed = action.status === 'dismissed'

  if (isDismissed) return null

  return (
    <div className={`bg-white rounded-lg shadow-md border-l-4 ${
      action.priority === 4 ? 'border-red-500' :
      action.priority === 3 ? 'border-orange-500' :
      action.priority === 2 ? 'border-yellow-500' :
      'border-green-500'
    } p-6 ${isCompleted ? 'opacity-75' : ''}`}>
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start gap-3 flex-1">
          <button
            onClick={() => handleStatusChange(
              action.status === 'completed' ? 'active' :
              action.status === 'in_progress' ? 'completed' :
              'in_progress'
            )}
            className="mt-1"
            title={
              action.status === 'completed' ? 'Mark as active' :
              action.status === 'in_progress' ? 'Mark as completed' :
              'Mark as in progress'
            }
          >
            {getStatusIcon()}
          </button>
          <div className="flex-1">
            <h3 className={`text-lg font-semibold text-gray-900 mb-2 ${isCompleted ? 'line-through' : ''}`}>
              {action.title}
            </h3>
            <PriorityBadge priority={action.priority} />
          </div>
        </div>
        <button
          onClick={() => onDelete(action.id)}
          className="text-gray-400 hover:text-red-600 transition-colors"
          title="Dismiss action"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Description */}
      <p className="text-gray-700 mb-4">{action.description}</p>

      {/* Progress Bar */}
      {!isCompleted && (action.targetAmount || action.progressPercentage > 0) && (
        <div className="mb-4">
          <ProgressBar
            percentage={action.progressPercentage}
            targetAmount={action.targetAmount}
            currentAmount={action.currentAmount}
          />
          <button
            onClick={() => setShowProgressInput(!showProgressInput)}
            className="text-sm text-blue-600 hover:text-blue-700 mt-2"
          >
            Update progress
          </button>

          {showProgressInput && (
            <div className="mt-2 flex items-center gap-2">
              <input
                type="number"
                min="0"
                max="100"
                value={progressInput}
                onChange={(e) => setProgressInput(e.target.value)}
                className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
                placeholder="%"
              />
              <button
                onClick={handleProgressSubmit}
                className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
              >
                Save
              </button>
              <button
                onClick={() => setShowProgressInput(false)}
                className="px-3 py-1 bg-gray-200 text-gray-700 rounded text-sm hover:bg-gray-300"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      )}

      {/* Scripture */}
      {action.scriptureVerse && (
        <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-4">
          <div className="flex items-start gap-2">
            <BookOpen className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm text-gray-700 italic mb-1">
                "{action.scriptureVerse}"
              </p>
              {action.scriptureReference && (
                <p className="text-xs text-gray-600">
                  — {action.scriptureReference}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Recommendations (Expandable) */}
      {recommendations.length > 0 && (
        <div className="border-t border-gray-200 pt-4">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center justify-between w-full text-left"
          >
            <span className="text-sm font-medium text-gray-700">
              Action Steps ({recommendations.length})
            </span>
            {isExpanded ? (
              <ChevronUp className="w-4 h-4 text-gray-500" />
            ) : (
              <ChevronDown className="w-4 h-4 text-gray-500" />
            )}
          </button>

          {isExpanded && (
            <ul className="mt-3 space-y-2">
              {recommendations.map((rec, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-blue-600 font-medium text-sm mt-0.5">•</span>
                  <span className="text-sm text-gray-700">{rec}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {/* Status Badge */}
      {isCompleted && (
        <div className="mt-4 flex items-center gap-2 text-green-600">
          <CheckCircle2 className="w-4 h-4" />
          <span className="text-sm font-medium">Completed!</span>
        </div>
      )}
    </div>
  )
}
