// API Route: Scripture
// Get scripture verses for display

import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import {
  getDailyScripture,
  getScriptureForCategory,
  getRandomScriptureFromCategory,
  getAllScripturesForCategory
} from '@/lib/scripture-engine'

// GET: Get scripture
export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type') // 'daily', 'category', 'random', 'all'
    const category = searchParams.get('category')

    switch (type) {
      case 'daily':
        const dailyScripture = await getDailyScripture()
        return NextResponse.json({ scripture: dailyScripture })

      case 'category':
        if (!category) {
          return NextResponse.json(
            { error: 'Category required for category type' },
            { status: 400 }
          )
        }
        const categoryScripture = await getScriptureForCategory(category)
        if (!categoryScripture) {
          return NextResponse.json(
            { error: 'No scripture found for category' },
            { status: 404 }
          )
        }
        return NextResponse.json({ scripture: categoryScripture })

      case 'random':
        if (!category) {
          return NextResponse.json(
            { error: 'Category required for random type' },
            { status: 400 }
          )
        }
        const randomScripture = await getRandomScriptureFromCategory(category)
        if (!randomScripture) {
          return NextResponse.json(
            { error: 'No scripture found for category' },
            { status: 404 }
          )
        }
        return NextResponse.json({ scripture: randomScripture })

      case 'all':
        if (!category) {
          return NextResponse.json(
            { error: 'Category required for all type' },
            { status: 400 }
          )
        }
        const allScriptures = await getAllScripturesForCategory(category)
        return NextResponse.json({ scriptures: allScriptures })

      default:
        // Default to daily scripture
        const defaultScripture = await getDailyScripture()
        return NextResponse.json({ scripture: defaultScripture })
    }

  } catch (error) {
    console.error('Error fetching scripture:', error)
    return NextResponse.json(
      { error: 'Failed to fetch scripture' },
      { status: 500 }
    )
  }
}
