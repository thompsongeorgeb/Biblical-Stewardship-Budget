// API Route: Giving Entries
// Track tithing and charitable giving

import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db'
import { z } from 'zod'
import { getCurrentOrCreateBudgetPeriod } from '@/lib/budget-analysis'

// GET: Fetch giving entries
export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const budgetPeriodId = searchParams.get('budgetPeriodId')
    const givingType = searchParams.get('givingType')
    const year = searchParams.get('year')

    const where: any = {}

    // If budgetPeriodId specified, verify ownership
    if (budgetPeriodId) {
      const budgetPeriod = await prisma.budgetPeriod.findUnique({
        where: { id: budgetPeriodId }
      })

      if (!budgetPeriod || budgetPeriod.userId !== session.user.id) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
      }

      where.budgetPeriodId = budgetPeriodId
    } else {
      // Get all giving entries for user
      const userBudgetPeriods = await prisma.budgetPeriod.findMany({
        where: {
          userId: session.user.id,
          ...(year ? { year: parseInt(year) } : {})
        },
        select: { id: true }
      })

      where.budgetPeriodId = {
        in: userBudgetPeriods.map(p => p.id)
      }
    }

    if (givingType) {
      where.givingType = givingType
    }

    const givingEntries = await prisma.givingEntry.findMany({
      where,
      include: {
        budgetPeriod: {
          select: {
            month: true,
            year: true
          }
        }
      },
      orderBy: {
        dateGiven: 'desc'
      }
    })

    // Calculate totals
    const total = givingEntries.reduce((sum, entry) => sum + Number(entry.amount), 0)
    const byType = givingEntries.reduce((acc, entry) => {
      const type = entry.givingType
      acc[type] = (acc[type] || 0) + Number(entry.amount)
      return acc
    }, {} as Record<string, number>)

    return NextResponse.json({
      givingEntries,
      summary: {
        total,
        byType,
        count: givingEntries.length
      }
    })

  } catch (error) {
    console.error('Error fetching giving entries:', error)
    return NextResponse.json(
      { error: 'Failed to fetch giving entries' },
      { status: 500 }
    )
  }
}

// POST: Create giving entry
export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()

    const schema = z.object({
      givingType: z.enum(['tithe', 'offering', 'missions', 'charity', 'other']),
      amount: z.number().positive('Amount must be positive'),
      recipient: z.string().optional(),
      paymentMethod: z.enum(['check', 'credit_card', 'cash', 'transfer', 'other']).optional(),
      checkNumber: z.string().optional(),
      notes: z.string().optional(),
      dateGiven: z.string().optional(),
      budgetPeriodId: z.string().optional(),
    })

    const validationResult = schema.safeParse(body)

    if (!validationResult.success) {
      return NextResponse.json(
        { error: validationResult.error.issues[0].message },
        { status: 400 }
      )
    }

    const { budgetPeriodId, dateGiven, ...data } = validationResult.data

    // Get or create budget period
    let periodId = budgetPeriodId
    if (!periodId) {
      const budgetPeriod = await getCurrentOrCreateBudgetPeriod(session.user.id)
      periodId = budgetPeriod.id
    } else {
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
    }

    const givingEntry = await prisma.givingEntry.create({
      data: {
        budgetPeriodId: periodId,
        dateGiven: dateGiven ? new Date(dateGiven) : new Date(),
        ...data
      },
      include: {
        budgetPeriod: {
          select: {
            month: true,
            year: true
          }
        }
      }
    })

    return NextResponse.json({ givingEntry }, { status: 201 })

  } catch (error) {
    console.error('Error creating giving entry:', error)
    return NextResponse.json(
      { error: 'Failed to create giving entry' },
      { status: 500 }
    )
  }
}

// PATCH: Update giving entry
export async function PATCH(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()

    const schema = z.object({
      id: z.string(),
      givingType: z.enum(['tithe', 'offering', 'missions', 'charity', 'other']).optional(),
      amount: z.number().positive().optional(),
      recipient: z.string().optional(),
      paymentMethod: z.enum(['check', 'credit_card', 'cash', 'transfer', 'other']).optional(),
      checkNumber: z.string().optional(),
      notes: z.string().optional(),
      dateGiven: z.string().optional(),
    })

    const validationResult = schema.safeParse(body)

    if (!validationResult.success) {
      return NextResponse.json(
        { error: validationResult.error.issues[0].message },
        { status: 400 }
      )
    }

    const { id, dateGiven, ...updateData } = validationResult.data

    // Verify ownership
    const givingEntry = await prisma.givingEntry.findUnique({
      where: { id },
      include: {
        budgetPeriod: true
      }
    })

    if (!givingEntry || givingEntry.budgetPeriod.userId !== session.user.id) {
      return NextResponse.json(
        { error: 'Giving entry not found' },
        { status: 404 }
      )
    }

    // Convert dateGiven if provided
    const data: any = { ...updateData }
    if (dateGiven) {
      data.dateGiven = new Date(dateGiven)
    }

    const updated = await prisma.givingEntry.update({
      where: { id },
      data,
      include: {
        budgetPeriod: {
          select: {
            month: true,
            year: true
          }
        }
      }
    })

    return NextResponse.json({ givingEntry: updated })

  } catch (error) {
    console.error('Error updating giving entry:', error)
    return NextResponse.json(
      { error: 'Failed to update giving entry' },
      { status: 500 }
    )
  }
}

// DELETE: Delete giving entry
export async function DELETE(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json(
        { error: 'Giving entry ID required' },
        { status: 400 }
      )
    }

    // Verify ownership
    const givingEntry = await prisma.givingEntry.findUnique({
      where: { id },
      include: {
        budgetPeriod: true
      }
    })

    if (!givingEntry || givingEntry.budgetPeriod.userId !== session.user.id) {
      return NextResponse.json(
        { error: 'Giving entry not found' },
        { status: 404 }
      )
    }

    await prisma.givingEntry.delete({
      where: { id }
    })

    return NextResponse.json({ message: 'Giving entry deleted successfully' })

  } catch (error) {
    console.error('Error deleting giving entry:', error)
    return NextResponse.json(
      { error: 'Failed to delete giving entry' },
      { status: 500 }
    )
  }
}
