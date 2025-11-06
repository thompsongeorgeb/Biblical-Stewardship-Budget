// Progress Bar Component
// Visual progress indicator for action items

import React from 'react'

interface ProgressBarProps {
  percentage: number // 0-100
  targetAmount?: number
  currentAmount?: number
  showLabel?: boolean
  className?: string
}

export function ProgressBar({
  percentage,
  targetAmount,
  currentAmount,
  showLabel = true,
  className = ''
}: ProgressBarProps) {
  const clampedPercentage = Math.min(100, Math.max(0, percentage))

  // Determine color based on percentage
  const getColor = () => {
    if (clampedPercentage >= 75) return 'bg-green-500'
    if (clampedPercentage >= 50) return 'bg-blue-500'
    if (clampedPercentage >= 25) return 'bg-yellow-500'
    return 'bg-gray-300'
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  return (
    <div className={className}>
      <div className="flex items-center justify-between mb-2">
        {showLabel && (
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-700">
              Progress: {clampedPercentage}%
            </span>
            {targetAmount && currentAmount !== undefined && (
              <span className="text-xs text-gray-500">
                ({formatCurrency(currentAmount)} / {formatCurrency(targetAmount)})
              </span>
            )}
          </div>
        )}
      </div>
      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
        <div
          className={`h-full ${getColor()} transition-all duration-300 ease-in-out`}
          style={{ width: `${clampedPercentage}%` }}
        />
      </div>
    </div>
  )
}
