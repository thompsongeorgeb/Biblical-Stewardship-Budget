// Scripture Matching Engine
// Selects appropriate scripture based on budget context

import { prisma } from './db'
import { BudgetAnalysis } from './budget-analysis'

export interface Scripture {
  text: string
  reference: string
  encouragementType: string
  category: string
}

/**
 * Get context-aware scripture based on budget analysis
 */
export async function getContextualScripture(
  analysis: BudgetAnalysis
): Promise<Scripture> {
  const { metrics, flags } = analysis

  // Priority 4: Critical issues (debt)
  if (flags.hasHighDebt) {
    return {
      text: 'The rich rule over the poor, and the borrower is slave to the lender',
      reference: 'Proverbs 22:7',
      encouragementType: 'warning',
      category: 'debt'
    }
  }

  // Priority 3: Important issues (giving, savings, chronic overspending)
  if (flags.hasLowGiving) {
    return {
      text: 'Honor the Lord with your wealth, with the firstfruits of all your crops; then your barns will be filled to overflowing',
      reference: 'Proverbs 3:9-10',
      encouragementType: 'wisdom',
      category: 'giving'
    }
  }

  if (metrics.consecutiveMonthsOverBudget >= 3) {
    return {
      text: 'The plans of the diligent lead to profit as surely as haste leads to poverty',
      reference: 'Proverbs 21:5',
      encouragementType: 'warning',
      category: 'planning'
    }
  }

  if (flags.hasNoEmergencyFund) {
    return {
      text: 'Go to the ant, you sluggard; consider its ways and be wise! It stores its provisions in summer and gathers its food at harvest',
      reference: 'Proverbs 6:6-8',
      encouragementType: 'wisdom',
      category: 'saving'
    }
  }

  // Priority 2: Areas for improvement
  if (flags.hasLowSavings) {
    return {
      text: 'In the house of the wise are stores of choice food and oil, but a foolish man devours all he has',
      reference: 'Proverbs 21:20',
      encouragementType: 'wisdom',
      category: 'saving'
    }
  }

  if (flags.isOverBudget) {
    return {
      text: 'Suppose one of you wants to build a tower. Won't you first sit down and estimate the cost to see if you have enough money to complete it?',
      reference: 'Luke 14:28',
      encouragementType: 'wisdom',
      category: 'planning'
    }
  }

  if (flags.hasOverspendingCategories.length > 0) {
    return {
      text: 'Dishonest money dwindles away, but whoever gathers money little by little makes it grow',
      reference: 'Proverbs 13:11',
      encouragementType: 'wisdom',
      category: 'spending'
    }
  }

  // Priority 1: Encouragement for good stewardship
  if (flags.isExcellentSteward) {
    return {
      text: 'Well done, good and faithful servant! You have been faithful with a few things; I will put you in charge of many things',
      reference: 'Matthew 25:23',
      encouragementType: 'encouragement',
      category: 'stewardship'
    }
  }

  // Default: General stewardship
  return {
    text: 'Each of you should use whatever gift you have received to serve others, as faithful stewards of God's grace in its various forms',
    reference: '1 Peter 4:10',
    encouragementType: 'wisdom',
    category: 'stewardship'
  }
}

/**
 * Get scripture for a specific category
 */
export async function getScriptureForCategory(
  category: string
): Promise<Scripture | null> {
  const content = await prisma.stewardshipContent.findFirst({
    where: {
      category,
      contentType: 'verse',
      isActive: true
    },
    orderBy: {
      createdAt: 'asc'
    }
  })

  if (!content) {
    return null
  }

  return {
    text: content.content,
    reference: content.scriptureReference || '',
    encouragementType: 'wisdom',
    category: content.category || 'general'
  }
}

/**
 * Get random scripture from a category
 */
export async function getRandomScriptureFromCategory(
  category: string
): Promise<Scripture | null> {
  const verses = await prisma.stewardshipContent.findMany({
    where: {
      category,
      contentType: 'verse',
      isActive: true
    }
  })

  if (verses.length === 0) {
    return null
  }

  const randomVerse = verses[Math.floor(Math.random() * verses.length)]

  return {
    text: randomVerse.content,
    reference: randomVerse.scriptureReference || '',
    encouragementType: 'wisdom',
    category: randomVerse.category || 'general'
  }
}

/**
 * Get all scriptures for a category
 */
export async function getAllScripturesForCategory(
  category: string
): Promise<Scripture[]> {
  const verses = await prisma.stewardshipContent.findMany({
    where: {
      category,
      contentType: 'verse',
      isActive: true
    },
    orderBy: {
      createdAt: 'asc'
    }
  })

  return verses.map(v => ({
    text: v.content,
    reference: v.scriptureReference || '',
    encouragementType: 'wisdom',
    category: v.category || 'general'
  }))
}

/**
 * Get daily scripture (cycles through all verses)
 */
export async function getDailyScripture(): Promise<Scripture> {
  const verses = await prisma.stewardshipContent.findMany({
    where: {
      contentType: 'verse',
      isActive: true
    },
    orderBy: {
      createdAt: 'asc'
    }
  })

  if (verses.length === 0) {
    return {
      text: 'Trust in the Lord with all your heart and lean not on your own understanding',
      reference: 'Proverbs 3:5',
      encouragementType: 'wisdom',
      category: 'general'
    }
  }

  // Use day of year to cycle through verses
  const now = new Date()
  const start = new Date(now.getFullYear(), 0, 0)
  const diff = now.getTime() - start.getTime()
  const oneDay = 1000 * 60 * 60 * 24
  const dayOfYear = Math.floor(diff / oneDay)
  const index = dayOfYear % verses.length

  const verse = verses[index]

  return {
    text: verse.content,
    reference: verse.scriptureReference || '',
    encouragementType: 'wisdom',
    category: verse.category || 'general'
  }
}
