// API Route: Generate Action Items
// Analyzes current budget period and generates action items

import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import {
  analyzeBudgetPeriod,
  getCurrentOrCreateBudgetPeriod
} from '@/lib/budget-analysis'
import { generateActionItems, createActionItems } from '@/lib/rules-engine'
import { prisma } from '@/lib/db'

export async function POST(request: Request) {
  try {
    // Check authentication
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const userId = session.user.id

    // Get or create current budget period
    const budgetPeriod = await getCurrentOrCreateBudgetPeriod(userId)

    // Check if action items already generated this month
    if (budgetPeriod.actionItemsGenerated) {
      return NextResponse.json(
        { message: 'Action items already generated for this period' },
        { status: 200 }
      )
    }

    // Analyze budget
    const analysis = await analyzeBudgetPeriod(userId, budgetPeriod.id)

    if (!analysis) {
      return NextResponse.json(
        { error: 'Unable to analyze budget' },
        { status: 500 }
      )
    }

    // Generate action items
    const actionItemsData = await generateActionItems(analysis)

    // Create action items in database
    await createActionItems(actionItemsData)

    // Get created action items
    const actionItems = await prisma.actionItem.findMany({
      where: {
        userId,
        budgetPeriodId: budgetPeriod.id
      },
      orderBy: [
        { priority: 'desc' },
        { createdAt: 'asc' }
      ]
    })

    return NextResponse.json(
      {
        message: 'Action items generated successfully',
        count: actionItems.length,
        actionItems
      },
      { status: 201 }
    )

  } catch (error) {
    console.error('Error generating action items:', error)
    return NextResponse.json(
      { error: 'Failed to generate action items' },
      { status: 500 }
    )
  }
}
