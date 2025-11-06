// Rules Engine
// Evaluates budget rules and generates action items

import { prisma } from './db'
import { BudgetAnalysis, BudgetMetrics, CategoryVariance } from './budget-analysis'

export interface ActionItemInput {
  title: string
  description: string
  priority: number // 1=low, 2=medium, 3=high, 4=urgent
  category?: string
  scriptureVerse?: string
  scriptureReference?: string
  targetAmount?: number
  currentAmount?: number
  recommendations: string[]
}

export interface GeneratedActionItem extends ActionItemInput {
  ruleId?: string
  userId: string
  budgetPeriodId: string
}

/**
 * Evaluates all budget rules and generates action items
 */
export async function generateActionItems(
  analysis: BudgetAnalysis
): Promise<GeneratedActionItem[]> {
  const actionItems: GeneratedActionItem[] = []

  const { metrics, flags } = analysis

  // Rule: High Debt-to-Income Ratio
  if (flags.hasHighDebt) {
    const targetDebtRatio = 0.35
    const targetDebtPayment = metrics.totalIncome * targetDebtRatio
    const reduction = metrics.totalDebt - targetDebtPayment

    actionItems.push({
      userId: analysis.userId,
      budgetPeriodId: analysis.budgetPeriodId,
      title: 'Reduce Debt Load',
      description: `Your debt payments are ${(metrics.debtToIncomeRatio * 100).toFixed(1)}% of your income (${formatCurrency(metrics.totalDebt)}). Financial experts recommend keeping debt below 35% of income. Consider using the debt snowball or avalanche method to pay down debt.`,
      priority: 4, // Urgent
      category: 'debt',
      scriptureVerse: 'The rich rule over the poor, and the borrower is slave to the lender',
      scriptureReference: 'Proverbs 22:7',
      targetAmount: targetDebtPayment,
      currentAmount: metrics.totalDebt,
      recommendations: [
        'List all debts from smallest to largest (debt snowball) or highest to lowest interest (debt avalanche)',
        'Look for ways to increase income through side work or selling unused items',
        'Avoid taking on any new debt',
        'Consider seeking help from a financial counselor',
        `Aim to reduce monthly debt payments by ${formatCurrency(reduction)}`
      ]
    })
  }

  // Rule: Giving Below Tithe
  if (flags.hasLowGiving) {
    const titheAmount = metrics.totalIncome * 0.10
    const gap = titheAmount - metrics.totalGiving

    actionItems.push({
      userId: analysis.userId,
      budgetPeriodId: analysis.budgetPeriodId,
      title: 'Increase Giving to Tithe Level',
      description: `You're currently giving ${metrics.givingPercentage.toFixed(1)}% (${formatCurrency(metrics.totalGiving)}) of your income. The biblical tithe is 10% (${formatCurrency(titheAmount)}). Consider working toward this goal as God provides.`,
      priority: 3, // High
      category: 'giving',
      scriptureVerse: 'Honor the Lord with your wealth, with the firstfruits of all your crops',
      scriptureReference: 'Proverbs 3:9-10',
      targetAmount: titheAmount,
      currentAmount: metrics.totalGiving,
      recommendations: [
        `Increase monthly giving by ${formatCurrency(gap)}`,
        'Start with the first fruits principle - give before other expenses',
        'Give cheerfully and not out of obligation',
        'Trust God with your finances and watch Him provide',
        'Consider setting up automatic transfers for giving'
      ]
    })
  }

  // Rule: Category Overspending
  const overCategories = metrics.categoryVariances
    .filter(c => c.variance > 0)
    .sort((a, b) => b.variance - a.variance)

  for (const cat of overCategories.slice(0, 3)) { // Top 3 overspending categories
    const priority = cat.variancePercentage > 20 ? 3 : 2

    actionItems.push({
      userId: analysis.userId,
      budgetPeriodId: analysis.budgetPeriodId,
      title: `Reduce ${cat.categoryName} Spending`,
      description: `You're over budget in ${cat.categoryName} by ${formatCurrency(cat.variance)} (${cat.variancePercentage.toFixed(0)}% over). Budgeted: ${formatCurrency(cat.budgeted)}, Actual: ${formatCurrency(cat.actual)}.`,
      priority,
      category: cat.categoryId,
      scriptureVerse: 'The plans of the diligent lead to profit as surely as haste leads to poverty',
      scriptureReference: 'Proverbs 21:5',
      targetAmount: cat.budgeted,
      currentAmount: cat.actual,
      recommendations: getRecommendationsForCategory(cat.categoryName, cat.variance)
    })
  }

  // Rule: No Emergency Fund
  if (flags.hasNoEmergencyFund) {
    const targetMonths = 3
    const targetAmount = metrics.totalExpenses * targetMonths
    const currentAmount = metrics.emergencyFundMonths * metrics.totalExpenses

    actionItems.push({
      userId: analysis.userId,
      budgetPeriodId: analysis.budgetPeriodId,
      title: 'Build Emergency Fund',
      description: `You currently have ${metrics.emergencyFundMonths.toFixed(1)} months of expenses saved (${formatCurrency(currentAmount)}). Build toward 3-6 months of expenses (${formatCurrency(targetAmount)}) for financial security.`,
      priority: 3, // High
      category: 'savings',
      scriptureVerse: 'In the house of the wise are stores of choice food and oil, but a foolish man devours all he has',
      scriptureReference: 'Proverbs 21:20',
      targetAmount,
      currentAmount,
      recommendations: [
        'Start with a goal of $1,000 as a starter emergency fund',
        'Set aside at least 10% of income each month',
        'Automate transfers to savings account on payday',
        'Keep emergency fund in a separate, easily accessible account',
        'Don't use emergency fund for non-emergencies'
      ]
    })
  }

  // Rule: Low Savings Rate
  if (flags.hasLowSavings && !flags.hasNoEmergencyFund) {
    const targetSavingsRate = 0.10
    const targetSavingsAmount = metrics.totalIncome * targetSavingsRate
    const gap = targetSavingsAmount - metrics.totalSavings

    actionItems.push({
      userId: analysis.userId,
      budgetPeriodId: analysis.budgetPeriodId,
      title: 'Increase Monthly Savings',
      description: `You're saving ${metrics.savingsRate.toFixed(1)}% of your income. Try to save at least 10% (${formatCurrency(targetSavingsAmount)}) each month for long-term financial health.`,
      priority: 2, // Medium
      category: 'savings',
      scriptureVerse: 'Dishonest money dwindles away, but whoever gathers money little by little makes it grow',
      scriptureReference: 'Proverbs 13:11',
      targetAmount: targetSavingsAmount,
      currentAmount: metrics.totalSavings,
      recommendations: [
        `Increase monthly savings by ${formatCurrency(gap)}`,
        'Automate savings transfers on payday',
        'Start small and gradually increase the amount',
        'Save windfalls (tax refunds, bonuses) instead of spending them',
        'Track progress and celebrate milestones'
      ]
    })
  }

  // Rule: Excellent Stewardship (Encouragement)
  if (flags.isExcellentSteward) {
    actionItems.push({
      userId: analysis.userId,
      budgetPeriodId: analysis.budgetPeriodId,
      title: 'Keep Up the Excellent Stewardship!',
      description: `You're demonstrating faithful stewardship: giving ${metrics.givingPercentage.toFixed(0)}%, saving ${metrics.savingsRate.toFixed(0)}%, and staying within budget. Well done!`,
      priority: 1, // Low (encouragement)
      category: 'all',
      scriptureVerse: 'Well done, good and faithful servant! You have been faithful with a few things; I will put you in charge of many things',
      scriptureReference: 'Matthew 25:23',
      recommendations: [
        'Continue your faithful giving and generous spirit',
        'Maintain your budget discipline and planning',
        'Consider increasing giving even further as God provides',
        'Share your budgeting wisdom with others who might benefit',
        'Look for opportunities to use your resources for eternal impact'
      ]
    })
  }

  return actionItems
}

/**
 * Create action items in the database
 */
export async function createActionItems(
  actionItems: GeneratedActionItem[]
): Promise<void> {
  for (const item of actionItems) {
    await prisma.actionItem.create({
      data: {
        userId: item.userId,
        budgetPeriodId: item.budgetPeriodId,
        ruleId: item.ruleId,
        title: item.title,
        description: item.description,
        priority: item.priority,
        category: item.category,
        scriptureVerse: item.scriptureVerse,
        scriptureReference: item.scriptureReference,
        targetAmount: item.targetAmount,
        currentAmount: item.currentAmount,
        status: 'active'
      }
    })
  }

  // Mark budget period as having action items generated
  if (actionItems.length > 0) {
    await prisma.budgetPeriod.update({
      where: { id: actionItems[0].budgetPeriodId },
      data: { actionItemsGenerated: true }
    })
  }
}

/**
 * Get category-specific recommendations
 */
function getRecommendationsForCategory(
  categoryName: string,
  overageAmount: number
): string[] {
  const recommendations: Record<string, string[]> = {
    'Housing': [
      'Review utility bills for ways to reduce usage',
      'Consider refinancing if interest rates are lower',
      'Negotiate property tax assessment if too high',
      'DIY minor repairs instead of hiring out'
    ],
    'Transportation': [
      'Track fuel expenses and find ways to reduce trips',
      'Compare insurance rates annually',
      'Carpool or use public transportation when possible',
      'Do routine maintenance to avoid costly repairs'
    ],
    'Food': [
      'Meal plan for the week before shopping',
      'Use a shopping list and stick to it',
      'Cook at home more and eat out less',
      'Buy generic brands and use coupons',
      `Reduce dining out budget by ${formatCurrency(overageAmount * 0.5)}`
    ],
    'Entertainment/Recreation': [
      'Find free or low-cost entertainment options',
      'Use library for books, movies, and events',
      'Limit streaming services to 1-2 subscriptions',
      'Plan entertainment spending in advance'
    ],
    'Personal Care': [
      'Look for sales and use coupons',
      'Consider less expensive alternatives',
      'Stretch time between salon visits',
      'DIY when possible (haircuts, nails, etc.)'
    ]
  }

  return recommendations[categoryName] || [
    'Review recent transactions in this category',
    'Identify unnecessary or impulse purchases',
    'Set a firm spending limit for the month',
    'Track spending daily to stay aware',
    `Reduce spending by ${formatCurrency(overageAmount)}`
  ]
}

/**
 * Format currency for display
 */
function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount)
}
