// API Route: Budget Analysis
// Get comprehensive budget analysis with metrics, flags, and context-aware scripture

import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db'
import {
  analyzeBudgetPeriod,
  getCurrentOrCreateBudgetPeriod
} from '@/lib/budget-analysis'
import { getContextualScripture } from '@/lib/scripture-engine'

// GET: Get budget analysis for current or specified period
export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const budgetPeriodId = searchParams.get('budgetPeriodId')
    const month = searchParams.get('month')
    const year = searchParams.get('year')

    let periodId = budgetPeriodId

    // If no budgetPeriodId, try to get by month/year or current
    if (!periodId) {
      if (month && year) {
        const budgetPeriod = await prisma.budgetPeriod.findFirst({
          where: {
            userId: session.user.id,
            month: parseInt(month),
            year: parseInt(year)
          }
        })

        if (budgetPeriod) {
          periodId = budgetPeriod.id
        } else {
          return NextResponse.json(
            { error: 'Budget period not found for specified month/year' },
            { status: 404 }
          )
        }
      } else {
        // Get or create current budget period
        const budgetPeriod = await getCurrentOrCreateBudgetPeriod(session.user.id)
        periodId = budgetPeriod.id
      }
    }

    // Verify ownership
    const budgetPeriod = await prisma.budgetPeriod.findUnique({
      where: { id: periodId }
    })

    if (!budgetPeriod || budgetPeriod.userId !== session.user.id) {
      return NextResponse.json(
        { error: 'Budget period not found' },
        { status: 404 }
      )
    }

    // Analyze budget
    const analysis = await analyzeBudgetPeriod(session.user.id, periodId)

    if (!analysis) {
      return NextResponse.json(
        { error: 'Unable to analyze budget' },
        { status: 500 }
      )
    }

    // Get context-aware scripture
    const scripture = await getContextualScripture(analysis)

    // Calculate health score (0-100)
    let healthScore = 100

    // Deduct points for issues
    if (analysis.flags.isOverBudget) healthScore -= 20
    if (analysis.flags.hasHighDebt) healthScore -= 25
    if (analysis.flags.hasLowGiving) healthScore -= 15
    if (analysis.flags.hasNoEmergencyFund) healthScore -= 20
    if (analysis.flags.hasLowSavings) healthScore -= 10
    if (analysis.flags.hasOverspendingCategories.length > 0) {
      healthScore -= Math.min(10, analysis.flags.hasOverspendingCategories.length * 3)
    }

    // Ensure score doesn't go below 0
    healthScore = Math.max(0, healthScore)

    // Update budget period health score
    await prisma.budgetPeriod.update({
      where: { id: periodId },
      data: { healthScore }
    })

    return NextResponse.json({
      analysis,
      scripture,
      healthScore,
      period: {
        id: budgetPeriod.id,
        month: budgetPeriod.month,
        year: budgetPeriod.year
      }
    })

  } catch (error) {
    console.error('Error getting budget analysis:', error)
    return NextResponse.json(
      { error: 'Failed to get budget analysis' },
      { status: 500 }
    )
  }
}
