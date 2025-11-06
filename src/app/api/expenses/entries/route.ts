// API Route: Expense Entries
// Track individual expense transactions

import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db'
import { z } from 'zod'
import { getCurrentOrCreateBudgetPeriod } from '@/lib/budget-analysis'

// GET: Fetch expense entries
export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const budgetPeriodId = searchParams.get('budgetPeriodId')
    const subcategoryId = searchParams.get('subcategoryId')
    const categoryId = searchParams.get('categoryId')

    const where: any = {}

    if (budgetPeriodId) {
      where.budgetPeriodId = budgetPeriodId

      // Verify ownership
      const budgetPeriod = await prisma.budgetPeriod.findUnique({
        where: { id: budgetPeriodId }
      })

      if (!budgetPeriod || budgetPeriod.userId !== session.user.id) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
      }
    }

    if (subcategoryId) {
      where.subcategoryId = subcategoryId
    }

    if (categoryId) {
      where.subcategory = {
        categoryId
      }
    }

    const expenseEntries = await prisma.expenseEntry.findMany({
      where,
      include: {
        subcategory: {
          include: {
            category: {
              select: {
                name: true,
                categoryType: true
              }
            }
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
        transactionDate: 'desc'
      }
    })

    return NextResponse.json({ expenseEntries })

  } catch (error) {
    console.error('Error fetching expense entries:', error)
    return NextResponse.json(
      { error: 'Failed to fetch expense entries' },
      { status: 500 }
    )
  }
}

// POST: Create expense entry
export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()

    const schema = z.object({
      subcategoryId: z.string(),
      amount: z.number().positive('Amount must be positive'),
      description: z.string().optional(),
      transactionDate: z.string().optional(),
      paymentMethod: z.enum(['check', 'credit_card', 'cash', 'transfer', 'other']).optional(),
      checkNumber: z.string().optional(),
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

    const { subcategoryId, budgetPeriodId, transactionDate, ...data } = validationResult.data

    // Verify subcategory belongs to user
    const subcategory = await prisma.expenseSubcategory.findUnique({
      where: { id: subcategoryId },
      include: {
        category: true
      }
    })

    if (!subcategory || subcategory.category.userId !== session.user.id) {
      return NextResponse.json(
        { error: 'Subcategory not found' },
        { status: 404 }
      )
    }

    // Get or create budget period
    let periodId = budgetPeriodId
    if (!periodId) {
      const budgetPeriod = await getCurrentOrCreateBudgetPeriod(session.user.id)
      periodId = budgetPeriod.id
    }

    const expenseEntry = await prisma.expenseEntry.create({
      data: {
        budgetPeriodId: periodId,
        subcategoryId,
        transactionDate: transactionDate ? new Date(transactionDate) : new Date(),
        ...data
      },
      include: {
        subcategory: {
          include: {
            category: {
              select: {
                name: true,
                categoryType: true
              }
            }
          }
        }
      }
    })

    return NextResponse.json({ expenseEntry }, { status: 201 })

  } catch (error) {
    console.error('Error creating expense entry:', error)
    return NextResponse.json(
      { error: 'Failed to create expense entry' },
      { status: 500 }
    )
  }
}

// PATCH: Update expense entry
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
      description: z.string().optional(),
      transactionDate: z.string().optional(),
      paymentMethod: z.enum(['check', 'credit_card', 'cash', 'transfer', 'other']).optional(),
      checkNumber: z.string().optional(),
      notes: z.string().optional(),
    })

    const validationResult = schema.safeParse(body)

    if (!validationResult.success) {
      return NextResponse.json(
        { error: validationResult.error.issues[0].message },
        { status: 400 }
      )
    }

    const { id, transactionDate, ...updateData } = validationResult.data

    // Verify ownership
    const expenseEntry = await prisma.expenseEntry.findUnique({
      where: { id },
      include: {
        budgetPeriod: true,
        subcategory: {
          include: {
            category: true
          }
        }
      }
    })

    if (!expenseEntry || expenseEntry.budgetPeriod.userId !== session.user.id) {
      return NextResponse.json(
        { error: 'Expense entry not found' },
        { status: 404 }
      )
    }

    // Convert transactionDate if provided
    const data: any = { ...updateData }
    if (transactionDate) {
      data.transactionDate = new Date(transactionDate)
    }

    const updated = await prisma.expenseEntry.update({
      where: { id },
      data,
      include: {
        subcategory: {
          include: {
            category: {
              select: {
                name: true,
                categoryType: true
              }
            }
          }
        }
      }
    })

    return NextResponse.json({ expenseEntry: updated })

  } catch (error) {
    console.error('Error updating expense entry:', error)
    return NextResponse.json(
      { error: 'Failed to update expense entry' },
      { status: 500 }
    )
  }
}

// DELETE: Delete expense entry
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
        { error: 'Expense entry ID required' },
        { status: 400 }
      )
    }

    // Verify ownership
    const expenseEntry = await prisma.expenseEntry.findUnique({
      where: { id },
      include: {
        budgetPeriod: true
      }
    })

    if (!expenseEntry || expenseEntry.budgetPeriod.userId !== session.user.id) {
      return NextResponse.json(
        { error: 'Expense entry not found' },
        { status: 404 }
      )
    }

    await prisma.expenseEntry.delete({
      where: { id }
    })

    return NextResponse.json({ message: 'Expense entry deleted successfully' })

  } catch (error) {
    console.error('Error deleting expense entry:', error)
    return NextResponse.json(
      { error: 'Failed to delete expense entry' },
      { status: 500 }
    )
  }
}
