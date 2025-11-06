// API Route: Get and Update Action Items
import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db'
import { z } from 'zod'

// GET: Fetch action items for current user
export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    const budgetPeriodId = searchParams.get('budgetPeriodId')

    // Build where clause
    const where: any = {
      userId: session.user.id
    }

    if (status) {
      where.status = status
    }

    if (budgetPeriodId) {
      where.budgetPeriodId = budgetPeriodId
    }

    const actionItems = await prisma.actionItem.findMany({
      where,
      orderBy: [
        { priority: 'desc' },
        { createdAt: 'desc' }
      ],
      include: {
        budgetPeriod: {
          select: {
            month: true,
            year: true
          }
        }
      }
    })

    return NextResponse.json({ actionItems })

  } catch (error) {
    console.error('Error fetching action items:', error)
    return NextResponse.json(
      { error: 'Failed to fetch action items' },
      { status: 500 }
    )
  }
}

// PATCH: Update action item
export async function PATCH(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()

    const updateSchema = z.object({
      id: z.string(),
      status: z.enum(['active', 'in_progress', 'completed', 'dismissed']).optional(),
      progressPercentage: z.number().min(0).max(100).optional(),
      currentAmount: z.number().optional(),
    })

    const validationResult = updateSchema.safeParse(body)

    if (!validationResult.success) {
      return NextResponse.json(
        { error: validationResult.error.issues[0].message },
        { status: 400 }
      )
    }

    const { id, status, progressPercentage, currentAmount } = validationResult.data

    // Verify ownership
    const actionItem = await prisma.actionItem.findUnique({
      where: { id }
    })

    if (!actionItem || actionItem.userId !== session.user.id) {
      return NextResponse.json(
        { error: 'Action item not found' },
        { status: 404 }
      )
    }

    // Update action item
    const updateData: any = {}

    if (status !== undefined) {
      updateData.status = status
      if (status === 'completed') {
        updateData.completedAt = new Date()
        updateData.progressPercentage = 100
      }
    }

    if (progressPercentage !== undefined) {
      updateData.progressPercentage = progressPercentage
    }

    if (currentAmount !== undefined) {
      updateData.currentAmount = currentAmount

      // Auto-calculate progress percentage if target amount exists
      if (actionItem.targetAmount) {
        const target = Number(actionItem.targetAmount)
        const percentage = Math.min(100, Math.floor((currentAmount / target) * 100))
        updateData.progressPercentage = percentage

        // Auto-complete if reached target
        if (percentage >= 100) {
          updateData.status = 'completed'
          updateData.completedAt = new Date()
        }
      }
    }

    const updated = await prisma.actionItem.update({
      where: { id },
      data: updateData
    })

    return NextResponse.json({ actionItem: updated })

  } catch (error) {
    console.error('Error updating action item:', error)
    return NextResponse.json(
      { error: 'Failed to update action item' },
      { status: 500 }
    )
  }
}

// DELETE: Delete action item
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
        { error: 'Action item ID required' },
        { status: 400 }
      )
    }

    // Verify ownership
    const actionItem = await prisma.actionItem.findUnique({
      where: { id }
    })

    if (!actionItem || actionItem.userId !== session.user.id) {
      return NextResponse.json(
        { error: 'Action item not found' },
        { status: 404 }
      )
    }

    await prisma.actionItem.delete({
      where: { id }
    })

    return NextResponse.json({ message: 'Action item deleted successfully' })

  } catch (error) {
    console.error('Error deleting action item:', error)
    return NextResponse.json(
      { error: 'Failed to delete action item' },
      { status: 500 }
    )
  }
}
