// Priority Badge Component
// Displays action item priority level with color coding

import React from 'react'
import { AlertTriangle, AlertCircle, Info, CheckCircle } from 'lucide-react'

interface PriorityBadgeProps {
  priority: number // 1=low, 2=medium, 3=high, 4=urgent
  className?: string
}

const priorityConfig = {
  1: {
    label: 'Encouragement',
    color: 'bg-green-100 text-green-800 border-green-200',
    icon: CheckCircle,
  },
  2: {
    label: 'Medium Priority',
    color: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    icon: Info,
  },
  3: {
    label: 'High Priority',
    color: 'bg-orange-100 text-orange-800 border-orange-200',
    icon: AlertCircle,
  },
  4: {
    label: 'Urgent',
    color: 'bg-red-100 text-red-800 border-red-200',
    icon: AlertTriangle,
  },
}

export function PriorityBadge({ priority, className = '' }: PriorityBadgeProps) {
  const config = priorityConfig[priority as keyof typeof priorityConfig] || priorityConfig[2]
  const Icon = config.icon

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${config.color} ${className}`}
    >
      <Icon className="w-3.5 h-3.5" />
      {config.label}
    </span>
  )
}
