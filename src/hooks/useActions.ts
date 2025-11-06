'use client'

// Custom Hook: useActions
// Manages action items state and API calls

import { useState, useEffect, useCallback } from 'react'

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

export function useActions() {
  const [actions, setActions] = useState<ActionItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)

  // Fetch action items
  const fetchActions = useCallback(async (status?: string) => {
    try {
      setIsLoading(true)
      setError(null)

      const url = status ? `/api/actions?status=${status}` : '/api/actions'
      const response = await fetch(url)

      if (!response.ok) {
        throw new Error('Failed to fetch action items')
      }

      const data = await response.json()
      setActions(data.actionItems || [])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setIsLoading(false)
    }
  }, [])

  // Generate new action items
  const generateActions = useCallback(async () => {
    try {
      setIsGenerating(true)
      setError(null)

      const response = await fetch('/api/actions/generate', {
        method: 'POST'
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Failed to generate action items')
      }

      const data = await response.json()
      setActions(data.actionItems || [])
      return data
    } catch (err) {
      const message = err instanceof Error ? err.message : 'An error occurred'
      setError(message)
      throw err
    } finally {
      setIsGenerating(false)
    }
  }, [])

  // Update action status
  const updateActionStatus = useCallback(async (
    id: string,
    status: ActionItem['status']
  ) => {
    try {
      const response = await fetch('/api/actions', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ id, status })
      })

      if (!response.ok) {
        throw new Error('Failed to update action')
      }

      const data = await response.json()

      // Update local state
      setActions(prev =>
        prev.map(action =>
          action.id === id ? { ...action, ...data.actionItem } : action
        )
      )
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
      throw err
    }
  }, [])

  // Update action progress
  const updateActionProgress = useCallback(async (
    id: string,
    progressPercentage: number
  ) => {
    try {
      const response = await fetch('/api/actions', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ id, progressPercentage })
      })

      if (!response.ok) {
        throw new Error('Failed to update progress')
      }

      const data = await response.json()

      // Update local state
      setActions(prev =>
        prev.map(action =>
          action.id === id ? { ...action, ...data.actionItem } : action
        )
      )
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
      throw err
    }
  }, [])

  // Delete action item
  const deleteAction = useCallback(async (id: string) => {
    try {
      const response = await fetch(`/api/actions?id=${id}`, {
        method: 'DELETE'
      })

      if (!response.ok) {
        throw new Error('Failed to delete action')
      }

      // Remove from local state
      setActions(prev => prev.filter(action => action.id !== id))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
      throw err
    }
  }, [])

  // Initial fetch
  useEffect(() => {
    fetchActions()
  }, [fetchActions])

  return {
    actions,
    isLoading,
    error,
    isGenerating,
    fetchActions,
    generateActions,
    updateActionStatus,
    updateActionProgress,
    deleteAction
  }
}
