// API Route: Income Sources
// Manage income sources (W2, 1099, gig work, retirement, etc.)

import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db'
import { z } from 'zod'

// GET: Fetch all income sources for user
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

    const incomeSources = await prisma.incomeSource.findMany({
      where,
      orderBy: {
        createdAt: 'desc'
      }
    })

    return NextResponse.json({ incomeSources })

  } catch (error) {
    console.error('Error fetching income sources:', error)
    return NextResponse.json(
      { error: 'Failed to fetch income sources' },
      { status: 500 }
    )
  }
}

// POST: Create new income source
export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()

    const schema = z.object({
      name: z.string().min(1, 'Name is required'),
      sourceType: z.enum(['w2', '1099', 'gig', 'retirement', 'social_security', 'investment', 'other']),
      isTaxable: z.boolean().default(true),
      isActive: z.boolean().default(true),
    })

    const validationResult = schema.safeParse(body)

    if (!validationResult.success) {
      return NextResponse.json(
        { error: validationResult.error.issues[0].message },
        { status: 400 }
      )
    }

    const { name, sourceType, isTaxable, isActive } = validationResult.data

    const incomeSource = await prisma.incomeSource.create({
      data: {
        userId: session.user.id,
        name,
        sourceType,
        isTaxable,
        isActive
      }
    })

    return NextResponse.json({ incomeSource }, { status: 201 })

  } catch (error) {
    console.error('Error creating income source:', error)
    return NextResponse.json(
      { error: 'Failed to create income source' },
      { status: 500 }
    )
  }
}

// PATCH: Update income source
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
      sourceType: z.enum(['w2', '1099', 'gig', 'retirement', 'social_security', 'investment', 'other']).optional(),
      isTaxable: z.boolean().optional(),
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
    const incomeSource = await prisma.incomeSource.findUnique({
      where: { id }
    })

    if (!incomeSource || incomeSource.userId !== session.user.id) {
      return NextResponse.json(
        { error: 'Income source not found' },
        { status: 404 }
      )
    }

    const updated = await prisma.incomeSource.update({
      where: { id },
      data: updateData
    })

    return NextResponse.json({ incomeSource: updated })

  } catch (error) {
    console.error('Error updating income source:', error)
    return NextResponse.json(
      { error: 'Failed to update income source' },
      { status: 500 }
    )
  }
}

// DELETE: Delete income source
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
        { error: 'Income source ID required' },
        { status: 400 }
      )
    }

    // Verify ownership
    const incomeSource = await prisma.incomeSource.findUnique({
      where: { id }
    })

    if (!incomeSource || incomeSource.userId !== session.user.id) {
      return NextResponse.json(
        { error: 'Income source not found' },
        { status: 404 }
      )
    }

    await prisma.incomeSource.delete({
      where: { id }
    })

    return NextResponse.json({ message: 'Income source deleted successfully' })

  } catch (error) {
    console.error('Error deleting income source:', error)
    return NextResponse.json(
      { error: 'Failed to delete income source' },
      { status: 500 }
    )
  }
}
