// API Route: Income Entries
// Track individual income receipts

import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db'
import { z } from 'zod'
import { getCurrentOrCreateBudgetPeriod } from '@/lib/budget-analysis'

// GET: Fetch income entries
export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const budgetPeriodId = searchParams.get('budgetPeriodId')
    const incomeSourceId = searchParams.get('incomeSourceId')

    const where: any = {}

    if (budgetPeriodId) {
      where.budgetPeriodId = budgetPeriodId
    }

    if (incomeSourceId) {
      where.incomeSourceId = incomeSourceId
    }

    // Verify budget period belongs to user if specified
    if (budgetPeriodId) {
      const budgetPeriod = await prisma.budgetPeriod.findUnique({
        where: { id: budgetPeriodId }
      })

      if (!budgetPeriod || budgetPeriod.userId !== session.user.id) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
      }
    }

    const incomeEntries = await prisma.incomeEntry.findMany({
      where,
      include: {
        incomeSource: {
          select: {
            name: true,
            sourceType: true
          }
        },
        budgetPeriod: {
          select: {
            month: true,
            year: true
          }
        }
      },
      orderBy: {
        dateReceived: 'desc'
      }
    })

    return NextResponse.json({ incomeEntries })

  } catch (error) {
    console.error('Error fetching income entries:', error)
    return NextResponse.json(
      { error: 'Failed to fetch income entries' },
      { status: 500 }
    )
  }
}

// POST: Create income entry
export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()

    const schema = z.object({
      incomeSourceId: z.string(),
      amount: z.number().positive('Amount must be positive'),
      dateReceived: z.string().optional(),
      notes: z.string().optional(),
      budgetPeriodId: z.string().optional(),
    })

    const validationResult = schema.safeParse(body)

    if (!validationResult.success) {
      return NextResponse.json(
        { error: validationResult.error.issues[0].message },
        { status: 400 }
      )
    }

    const { incomeSourceId, amount, dateReceived, notes, budgetPeriodId } = validationResult.data

    // Verify income source belongs to user
    const incomeSource = await prisma.incomeSource.findUnique({
      where: { id: incomeSourceId }
    })

    if (!incomeSource || incomeSource.userId !== session.user.id) {
      return NextResponse.json(
        { error: 'Income source not found' },
        { status: 404 }
      )
    }

    // Get or create budget period
    let periodId = budgetPeriodId
    if (!periodId) {
      const budgetPeriod = await getCurrentOrCreateBudgetPeriod(session.user.id)
      periodId = budgetPeriod.id
    }

    const incomeEntry = await prisma.incomeEntry.create({
      data: {
        budgetPeriodId: periodId,
        incomeSourceId,
        amount,
        dateReceived: dateReceived ? new Date(dateReceived) : new Date(),
        notes
      },
      include: {
        incomeSource: {
          select: {
            name: true,
            sourceType: true
          }
        }
      }
    })

    return NextResponse.json({ incomeEntry }, { status: 201 })

  } catch (error) {
    console.error('Error creating income entry:', error)
    return NextResponse.json(
      { error: 'Failed to create income entry' },
      { status: 500 }
    )
  }
}

// PATCH: Update income entry
export async function PATCH(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()

    const schema = z.object({
      id: z.string(),
      amount: z.number().positive().optional(),
      dateReceived: z.string().optional(),
      notes: z.string().optional(),
    })

    const validationResult = schema.safeParse(body)

    if (!validationResult.success) {
      return NextResponse.json(
        { error: validationResult.error.issues[0].message },
        { status: 400 }
      )
    }

    const { id, ...updateData } = validationResult.data

    // Verify ownership through budget period
    const incomeEntry = await prisma.incomeEntry.findUnique({
      where: { id },
      include: {
        budgetPeriod: true
      }
    })

    if (!incomeEntry || incomeEntry.budgetPeriod.userId !== session.user.id) {
      return NextResponse.json(
        { error: 'Income entry not found' },
        { status: 404 }
      )
    }

    // Convert dateReceived to Date if provided
    const data: any = { ...updateData }
    if (data.dateReceived) {
      data.dateReceived = new Date(data.dateReceived)
    }

    const updated = await prisma.incomeEntry.update({
      where: { id },
      data,
      include: {
        incomeSource: {
          select: {
            name: true,
            sourceType: true
          }
        }
      }
    })

    return NextResponse.json({ incomeEntry: updated })

  } catch (error) {
    console.error('Error updating income entry:', error)
    return NextResponse.json(
      { error: 'Failed to update income entry' },
      { status: 500 }
    )
  }
}

// DELETE: Delete income entry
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
        { error: 'Income entry ID required' },
        { status: 400 }
      )
    }

    // Verify ownership
    const incomeEntry = await prisma.incomeEntry.findUnique({
      where: { id },
      include: {
        budgetPeriod: true
      }
    })

    if (!incomeEntry || incomeEntry.budgetPeriod.userId !== session.user.id) {
      return NextResponse.json(
        { error: 'Income entry not found' },
        { status: 404 }
      )
    }

    await prisma.incomeEntry.delete({
      where: { id }
    })

    return NextResponse.json({ message: 'Income entry deleted successfully' })

  } catch (error) {
    console.error('Error deleting income entry:', error)
    return NextResponse.json(
      { error: 'Failed to delete income entry' },
      { status: 500 }
    )
  }
}
