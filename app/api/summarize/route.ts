import { NextRequest, NextResponse } from 'next/server'
import { linkedInScraper } from '@/lib/scraper'
import { geminiService } from '@/lib/gemini'

export const maxDuration = 60 // Maximum execution time in seconds
export const dynamic = 'force-dynamic' // Disable caching

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { url, lines = 1 } = body

    // Validate input
    if (!url) {
      return NextResponse.json(
        { error: 'URL is required' },
        { status: 400 }
      )
    }

    if (!url.includes('linkedin.com')) {
      return NextResponse.json(
        { error: 'Please provide a valid LinkedIn URL' },
        { status: 400 }
      )
    }

    if (lines < 1 || lines > 10) {
      return NextResponse.json(
        { error: 'Lines must be between 1 and 10' },
        { status: 400 }
      )
    }

    // Step 1: Scrape LinkedIn content
    console.log(`Scraping LinkedIn URL: ${url}`)
    const scrapedData = await linkedInScraper.scrape(url)

    if (!scrapedData.content || scrapedData.content.length < 50) {
      return NextResponse.json(
        { 
          error: 'Could not extract sufficient content from the LinkedIn page. The profile/post might be private or protected.',
          details: 'Please ensure the LinkedIn URL is public and accessible without login.'
        },
        { status: 422 }
      )
    }

    // Step 2: Generate summary with Gemini
    console.log(`Generating ${lines}-line summary with Gemini`)
    const summary = await geminiService.summarize(scrapedData.content, lines)

    // Return the summary
    return NextResponse.json({
      success: true,
      summary,
      metadata: {
        type: scrapedData.type,
        title: scrapedData.title,
        ...scrapedData.metadata
      }
    })

  } catch (error: any) {
    console.error('API Error:', error)

    // Return appropriate error response
    return NextResponse.json(
      { 
        error: error.message || 'An unexpected error occurred',
        details: process.env.NODE_ENV === 'development' ? error.stack : undefined
      },
      { status: 500 }
    )
  }
}

// Health check endpoint
export async function GET() {
  return NextResponse.json({
    status: 'ok',
    service: 'LinkedIn Gemini Summarizer API',
    endpoints: {
      POST: '/api/summarize - Generate summary from LinkedIn URL'
    }
  })
}
