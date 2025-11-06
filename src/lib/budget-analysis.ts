// Budget Analysis Engine
// Analyzes user's budget data and calculates key metrics

import { prisma } from './db'
import { Decimal } from '@prisma/client/runtime/library'

export interface BudgetMetrics {
  totalIncome: number
  totalExpenses: number
  totalGiving: number
  givingPercentage: number
  totalDebt: number
  debtToIncomeRatio: number
  totalSavings: number
  savingsRate: number
  budgetVariance: number
  isOverBudget: boolean
  netSpendable: number
  categoryVariances: CategoryVariance[]
  consecutiveMonthsOverBudget: number
  emergencyFundMonths: number
}

export interface CategoryVariance {
  categoryId: string
  categoryName: string
  budgeted: number
  actual: number
  variance: number
  variancePercentage: number
}

export interface BudgetAnalysis {
  userId: string
  budgetPeriodId: string
  month: number
  year: number
  metrics: BudgetMetrics
  flags: BudgetFlags
}

export interface BudgetFlags {
  isOverBudget: boolean
  hasHighDebt: boolean
  hasLowGiving: boolean
  hasLowSavings: boolean
  hasNoEmergencyFund: boolean
  hasOverspendingCategories: string[]
  isExcellentSteward: boolean
}

/**
 * Analyzes a budget period and returns comprehensive metrics
 */
export async function analyzeBudgetPeriod(
  userId: string,
  budgetPeriodId: string
): Promise<BudgetAnalysis | null> {
  // Get budget period
  const budgetPeriod = await prisma.budgetPeriod.findUnique({
    where: { id: budgetPeriodId },
    include: {
      incomeEntries: {
        include: {
          incomeSource: true
        }
      },
      expenseEntries: {
        include: {
          subcategory: {
            include: {
              category: true
            }
          }
        }
      },
      givingEntries: true,
      accountBalances: {
        include: {
          account: true
        }
      }
    }
  })

  if (!budgetPeriod) {
    return null
  }

  // Calculate total income
  const totalIncome = budgetPeriod.incomeEntries.reduce(
    (sum, entry) => sum + Number(entry.amount),
    0
  )

  // Calculate total expenses
  const totalExpenses = budgetPeriod.expenseEntries.reduce(
    (sum, entry) => sum + Number(entry.amount),
    0
  )

  // Calculate total giving
  const totalGiving = budgetPeriod.givingEntries.reduce(
    (sum, entry) => sum + Number(entry.amount),
    0
  )

  const givingPercentage = totalIncome > 0 ? (totalGiving / totalIncome) * 100 : 0

  // Calculate debt payments (from debt category)
  const debtExpenses = budgetPeriod.expenseEntries.filter(
    entry => entry.subcategory.category.categoryType === 'debt'
  )
  const totalDebt = debtExpenses.reduce(
    (sum, entry) => sum + Number(entry.amount),
    0
  )
  const debtToIncomeRatio = totalIncome > 0 ? totalDebt / totalIncome : 0

  // Calculate savings (from savings category)
  const savingsExpenses = budgetPeriod.expenseEntries.filter(
    entry => entry.subcategory.category.categoryType === 'savings'
  )
  const totalSavings = savingsExpenses.reduce(
    (sum, entry) => sum + Number(entry.amount),
    0
  )
  const savingsRate = totalIncome > 0 ? (totalSavings / totalIncome) * 100 : 0

  // Calculate budget variance
  const netSpendable = totalIncome - totalGiving
  const budgetVariance = netSpendable - totalExpenses
  const isOverBudget = budgetVariance < 0

  // Calculate category variances
  const categoryVariances: CategoryVariance[] = []
  const categoriesMap = new Map<string, { budgeted: number; actual: number; name: string }>()

  for (const expense of budgetPeriod.expenseEntries) {
    const categoryId = expense.subcategory.category.id
    const categoryName = expense.subcategory.category.name
    const amount = Number(expense.amount)
    const budgeted = Number(expense.subcategory.budgetedAmount)

    if (!categoriesMap.has(categoryId)) {
      categoriesMap.set(categoryId, { budgeted: 0, actual: 0, name: categoryName })
    }

    const cat = categoriesMap.get(categoryId)!
    cat.actual += amount
    cat.budgeted += budgeted
  }

  for (const [categoryId, data] of categoriesMap) {
    const variance = data.actual - data.budgeted
    const variancePercentage = data.budgeted > 0 ? (variance / data.budgeted) * 100 : 0

    categoryVariances.push({
      categoryId,
      categoryName: data.name,
      budgeted: data.budgeted,
      actual: data.actual,
      variance,
      variancePercentage
    })
  }

  // Calculate emergency fund months
  const totalAccountBalances = budgetPeriod.accountBalances
    .filter(balance => balance.account.accountType === 'savings')
    .reduce((sum, balance) => sum + Number(balance.balance), 0)

  const monthlyExpenses = totalExpenses
  const emergencyFundMonths = monthlyExpenses > 0 ? totalAccountBalances / monthlyExpenses : 0

  // Calculate consecutive months over budget
  const consecutiveMonthsOverBudget = await calculateConsecutiveMonthsOverBudget(
    userId,
    budgetPeriod.year,
    budgetPeriod.month
  )

  // Create metrics object
  const metrics: BudgetMetrics = {
    totalIncome,
    totalExpenses,
    totalGiving,
    givingPercentage,
    totalDebt,
    debtToIncomeRatio,
    totalSavings,
    savingsRate,
    budgetVariance,
    isOverBudget,
    netSpendable,
    categoryVariances,
    consecutiveMonthsOverBudget,
    emergencyFundMonths
  }

  // Determine flags
  const hasOverspendingCategories = categoryVariances
    .filter(c => c.variance > 0)
    .map(c => c.categoryId)

  const flags: BudgetFlags = {
    isOverBudget,
    hasHighDebt: debtToIncomeRatio > 0.4,
    hasLowGiving: givingPercentage < 10,
    hasLowSavings: savingsRate < 10,
    hasNoEmergencyFund: emergencyFundMonths < 3,
    hasOverspendingCategories,
    isExcellentSteward:
      givingPercentage >= 10 &&
      savingsRate >= 10 &&
      debtToIncomeRatio < 0.35 &&
      !isOverBudget
  }

  return {
    userId,
    budgetPeriodId,
    month: budgetPeriod.month,
    year: budgetPeriod.year,
    metrics,
    flags
  }
}

/**
 * Calculate consecutive months the user has been over budget
 */
async function calculateConsecutiveMonthsOverBudget(
  userId: string,
  currentYear: number,
  currentMonth: number
): Promise<number> {
  let consecutive = 0
  let year = currentYear
  let month = currentMonth

  while (true) {
    // Go back one month
    month--
    if (month < 1) {
      month = 12
      year--
    }

    // Check if we've gone back too far (max 12 months)
    if (consecutive >= 12) {
      break
    }

    // Get the budget period for this month
    const period = await prisma.budgetPeriod.findFirst({
      where: {
        userId,
        year,
        month
      },
      include: {
        incomeEntries: true,
        expenseEntries: true,
        givingEntries: true
      }
    })

    if (!period) {
      break
    }

    // Calculate if over budget
    const income = period.incomeEntries.reduce((sum, e) => sum + Number(e.amount), 0)
    const giving = period.givingEntries.reduce((sum, e) => sum + Number(e.amount), 0)
    const expenses = period.expenseEntries.reduce((sum, e) => sum + Number(e.amount), 0)
    const netSpendable = income - giving
    const isOverBudget = expenses > netSpendable

    if (isOverBudget) {
      consecutive++
    } else {
      break
    }
  }

  return consecutive
}

/**
 * Get the current budget period for a user, or create one for the current month
 */
export async function getCurrentOrCreateBudgetPeriod(userId: string) {
  const now = new Date()
  const month = now.getMonth() + 1
  const year = now.getFullYear()

  let budgetPeriod = await prisma.budgetPeriod.findFirst({
    where: {
      userId,
      month,
      year
    }
  })

  if (!budgetPeriod) {
    budgetPeriod = await prisma.budgetPeriod.create({
      data: {
        userId,
        month,
        year,
        startingBalance: 0
      }
    })
  }

  return budgetPeriod
}
