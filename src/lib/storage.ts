// Local storage utilities for Biblical Stewardship Budget

export interface BudgetData {
  income: any[]
  expenses: any[]
  giving: any[]
  budgetCategories: any[]
  settings: any
}

const STORAGE_KEY = 'biblical-stewardship-budget'

export function saveToStorage<T>(key: string, data: T): void {
  if (typeof window === 'undefined') return
  
  try {
    const existingData = getFromStorage('all') || {}
    const updatedData = { ...existingData, [key]: data }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedData))
  } catch (error) {
    console.error('Error saving to localStorage:', error)
  }
}

export function getFromStorage<T>(key: string): T | null {
  if (typeof window === 'undefined') return null
  
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    if (!data) return null
    
    const parsed = JSON.parse(data)
    return key === 'all' ? parsed : parsed[key] || null
  } catch (error) {
    console.error('Error reading from localStorage:', error)
    return null
  }
}

export function clearStorage(): void {
  if (typeof window === 'undefined') return
  
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch (error) {
    console.error('Error clearing localStorage:', error)
  }
}

export function exportData(): string {
  const data = getFromStorage('all')
  return JSON.stringify(data, null, 2)
}

export function importData(jsonString: string): boolean {
  try {
    const data = JSON.parse(jsonString)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    return true
  } catch (error) {
    console.error('Error importing data:', error)
    return false
  }
}

// Hook for React components
export function useLocalStorage<T>(key: string, defaultValue: T): [T, (value: T) => void] {
  const storedValue = getFromStorage<T>(key) ?? defaultValue

  const setValue = (value: T) => {
    saveToStorage(key, value)
  }

  return [storedValue, setValue]
}