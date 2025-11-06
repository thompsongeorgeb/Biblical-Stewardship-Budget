// API Route: Expense Categories
// Manage main expense categories with percentage-based budgeting

import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db'
import { z } from 'zod'

// GET: Fetch expense categories
export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const activeOnly = searchParams.get('activeOnly') === 'true'

    const where: any = {
      userId: session.user.id
    }

    if (activeOnly) {
      where.isActive = true
    }

    const categories = await prisma.expenseCategory.findMany({
      where,
      include: {
        subcategories: {
          where: activeOnly ? { isActive: true } : {},
          orderBy: { sortOrder: 'asc' }
        }
      },
      orderBy: {
        sortOrder: 'asc'
      }
    })

    return NextResponse.json({ categories })

  } catch (error) {
    console.error('Error fetching expense categories:', error)
    return NextResponse.json(
      { error: 'Failed to fetch expense categories' },
      { status: 500 }
    )
  }
}

// POST: Create expense category
export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()

    const schema = z.object({
      name: z.string().min(1, 'Name is required'),
      categoryType: z.string(),
      budgetPercentage: z.number().min(0).max(100).default(0),
      sortOrder: z.number().default(0),
      isActive: z.boolean().default(true),
    })

    const validationResult = schema.safeParse(body)

    if (!validationResult.success) {
      return NextResponse.json(
        { error: validationResult.error.issues[0].message },
        { status: 400 }
      )
    }

    const category = await prisma.expenseCategory.create({
      data: {
        userId: session.user.id,
        ...validationResult.data
      }
    })

    return NextResponse.json({ category }, { status: 201 })

  } catch (error) {
    console.error('Error creating expense category:', error)
    return NextResponse.json(
      { error: 'Failed to create expense category' },
      { status: 500 }
    )
  }
}

// PATCH: Update expense category
export async function PATCH(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()

    const schema = z.object({
      id: z.string(),
      name: z.string().min(1).optional(),
      categoryType: z.string().optional(),
      budgetPercentage: z.number().min(0).max(100).optional(),
      sortOrder: z.number().optional(),
      isActive: z.boolean().optional(),
    })

    const validationResult = schema.safeParse(body)

    if (!validationResult.success) {
      return NextResponse.json(
        { error: validationResult.error.issues[0].message },
        { status: 400 }
      )
    }

    const { id, ...updateData } = validationResult.data

    // Verify ownership
    const category = await prisma.expenseCategory.findUnique({
      where: { id }
    })

    if (!category || category.userId !== session.user.id) {
      return NextResponse.json(
        { error: 'Expense category not found' },
        { status: 404 }
      )
    }

    const updated = await prisma.expenseCategory.update({
      where: { id },
      data: updateData
    })

    return NextResponse.json({ category: updated })

  } catch (error) {
    console.error('Error updating expense category:', error)
    return NextResponse.json(
      { error: 'Failed to update expense category' },
      { status: 500 }
    )
  }
}

// DELETE: Delete expense category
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
        { error: 'Expense category ID required' },
        { status: 400 }
      )
    }

    // Verify ownership
    const category = await prisma.expenseCategory.findUnique({
      where: { id }
    })

    if (!category || category.userId !== session.user.id) {
      return NextResponse.json(
        { error: 'Expense category not found' },
        { status: 404 }
      )
    }

    await prisma.expenseCategory.delete({
      where: { id }
    })

    return NextResponse.json({ message: 'Expense category deleted successfully' })

  } catch (error) {
    console.error('Error deleting expense category:', error)
    return NextResponse.json(
      { error: 'Failed to delete expense category' },
      { status: 500 }
    )
  }
}
