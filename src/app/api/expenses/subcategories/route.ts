// API Route: Expense Subcategories
// Manage subcategories within main expense categories

import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db'
import { z } from 'zod'

// GET: Fetch expense subcategories
export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const categoryId = searchParams.get('categoryId')
    const activeOnly = searchParams.get('activeOnly') === 'true'

    if (!categoryId) {
      return NextResponse.json(
        { error: 'Category ID required' },
        { status: 400 }
      )
    }

    // Verify category belongs to user
    const category = await prisma.expenseCategory.findUnique({
      where: { id: categoryId }
    })

    if (!category || category.userId !== session.user.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const where: any = {
      categoryId
    }

    if (activeOnly) {
      where.isActive = true
    }

    const subcategories = await prisma.expenseSubcategory.findMany({
      where,
      include: {
        category: {
          select: {
            name: true,
            categoryType: true
          }
        }
      },
      orderBy: {
        sortOrder: 'asc'
      }
    })

    return NextResponse.json({ subcategories })

  } catch (error) {
    console.error('Error fetching expense subcategories:', error)
    return NextResponse.json(
      { error: 'Failed to fetch expense subcategories' },
      { status: 500 }
    )
  }
}

// POST: Create expense subcategory
export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()

    const schema = z.object({
      categoryId: z.string(),
      name: z.string().min(1, 'Name is required'),
      budgetedAmount: z.number().min(0).default(0),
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

    const { categoryId, ...data } = validationResult.data

    // Verify category belongs to user
    const category = await prisma.expenseCategory.findUnique({
      where: { id: categoryId }
    })

    if (!category || category.userId !== session.user.id) {
      return NextResponse.json(
        { error: 'Category not found' },
        { status: 404 }
      )
    }

    const subcategory = await prisma.expenseSubcategory.create({
      data: {
        categoryId,
        ...data
      },
      include: {
        category: {
          select: {
            name: true,
            categoryType: true
          }
        }
      }
    })

    return NextResponse.json({ subcategory }, { status: 201 })

  } catch (error) {
    console.error('Error creating expense subcategory:', error)
    return NextResponse.json(
      { error: 'Failed to create expense subcategory' },
      { status: 500 }
    )
  }
}

// PATCH: Update expense subcategory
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
      budgetedAmount: z.number().min(0).optional(),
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

    // Verify ownership through category
    const subcategory = await prisma.expenseSubcategory.findUnique({
      where: { id },
      include: {
        category: true
      }
    })

    if (!subcategory || subcategory.category.userId !== session.user.id) {
      return NextResponse.json(
        { error: 'Expense subcategory not found' },
        { status: 404 }
      )
    }

    const updated = await prisma.expenseSubcategory.update({
      where: { id },
      data: updateData,
      include: {
        category: {
          select: {
            name: true,
            categoryType: true
          }
        }
      }
    })

    return NextResponse.json({ subcategory: updated })

  } catch (error) {
    console.error('Error updating expense subcategory:', error)
    return NextResponse.json(
      { error: 'Failed to update expense subcategory' },
      { status: 500 }
    )
  }
}

// DELETE: Delete expense subcategory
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
        { error: 'Expense subcategory ID required' },
        { status: 400 }
      )
    }

    // Verify ownership
    const subcategory = await prisma.expenseSubcategory.findUnique({
      where: { id },
      include: {
        category: true
      }
    })

    if (!subcategory || subcategory.category.userId !== session.user.id) {
      return NextResponse.json(
        { error: 'Expense subcategory not found' },
        { status: 404 }
      )
    }

    await prisma.expenseSubcategory.delete({
      where: { id }
    })

    return NextResponse.json({ message: 'Expense subcategory deleted successfully' })

  } catch (error) {
    console.error('Error deleting expense subcategory:', error)
    return NextResponse.json(
      { error: 'Failed to delete expense subcategory' },
      { status: 500 }
    )
  }
}
