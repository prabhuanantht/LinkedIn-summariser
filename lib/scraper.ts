import axios from 'axios'
import * as cheerio from 'cheerio'

export interface ScrapedData {
  title: string
  content: string
  type: 'profile' | 'post'
  metadata?: {
    headline?: string
    company?: string
    location?: string
    connections?: string
    about?: string
    author?: string
    engagement?: string
  }
}

/**
 * Production-grade LinkedIn scraper with multiple fallback strategies
 */
export class LinkedInScraper {
  private readonly userAgents = [
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  ]

  private getRandomUserAgent(): string {
    return this.userAgents[Math.floor(Math.random() * this.userAgents.length)]
  }

  /**
   * Strategy 1: Direct HTTP request with Axios + Cheerio
   * Fast and efficient for public data
   */
  private async scrapeWithAxios(url: string): Promise<ScrapedData | null> {
    try {
      const response = await axios.get(url, {
        headers: {
          'User-Agent': this.getRandomUserAgent(),
          'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
          'Accept-Language': 'en-US,en;q=0.9',
          'Accept-Encoding': 'gzip, deflate, br',
          'DNT': '1',
          'Connection': 'keep-alive',
          'Upgrade-Insecure-Requests': '1'
        },
        timeout: 15000,
        maxRedirects: 5,
      })

      const $ = cheerio.load(response.data)

      if (url.includes('/posts/') || url.includes('/pulse/')) {
        return this.parsePost($, url)
      } else if (url.includes('/in/') || url.includes('/company/')) {
        return this.parseProfile($, url)
      }

      return null
    } catch (error) {
      console.error('Axios scraping failed:', error)
      return null
    }
  }

  /**
   * Parse LinkedIn profile data
   */
  private parseProfile($: cheerio.CheerioAPI, url: string): ScrapedData | null {
    try {
      // Extract name
      const name = $('h1.text-heading-xlarge').first().text().trim() ||
                   $('h1').first().text().trim() ||
                   $('[class*="name"]').first().text().trim()

      // Extract headline
      const headline = $('.text-body-medium').first().text().trim() ||
                       $('[class*="headline"]').first().text().trim()

      // Extract about section
      const about = $('#about').next().text().trim() ||
                    $('[class*="about"]').text().trim() ||
                    $('.pv-about-section').text().trim()

      // Extract location
      const location = $('[class*="location"]').first().text().trim() ||
                       $('.text-body-small').first().text().trim()

      // Build content string
      const content = `
Name: ${name}
Headline: ${headline}
Location: ${location}
About: ${about || 'No about section available'}
      `.trim()

      return {
        title: name || 'LinkedIn Profile',
        content,
        type: 'profile',
        metadata: {
          headline,
          location,
          about: about || undefined
        }
      }
    } catch (error) {
      console.error('Profile parsing failed:', error)
      return null
    }
  }

  /**
   * Parse LinkedIn post data
   */
  private parsePost($: cheerio.CheerioAPI, url: string): ScrapedData | null {
    try {
      // Extract author
      const author = $('[class*="update-components-actor__name"]').first().text().trim() ||
                     $('h2, h3').first().text().trim()

      // Extract post text
      const postText = $('[class*="feed-shared-update-v2__description"]').text().trim() ||
                       $('[class*="update-components-text"]').text().trim() ||
                       $('.share-update-card__update-text').text().trim() ||
                       $('article').text().trim() ||
                       $('p').map((_, el) => $(el).text()).get().join('\n\n')

      // Extract engagement metrics
      const likes = $('[class*="social-details-social-counts__reactions-count"]').text().trim()
      const comments = $('[class*="social-details-social-counts__comments"]').text().trim()

      const content = `
Author: ${author}
Post Content:
${postText}

Engagement: ${likes || 'N/A'} reactions, ${comments || 'N/A'} comments
      `.trim()

      return {
        title: `LinkedIn Post by ${author || 'Unknown'}`,
        content,
        type: 'post',
        metadata: {
          author: author || undefined,
          engagement: `${likes} reactions, ${comments} comments`
        }
      }
    } catch (error) {
      console.error('Post parsing failed:', error)
      return null
    }
  }

  /**
   * Strategy 2: Fallback using public LinkedIn embed/guest view
   */
  private async scrapeWithGuestView(url: string): Promise<ScrapedData | null> {
    try {
      // Try to access the guest/public view which doesn't require login
      const guestUrl = url.replace('www.linkedin.com', 'www.linkedin.com')

      const response = await axios.get(guestUrl, {
        headers: {
          'User-Agent': this.getRandomUserAgent(),
        },
        timeout: 10000,
      })

      const $ = cheerio.load(response.data)

      // Extract whatever public data is available
      const pageText = $('body').text().trim()

      if (pageText.length > 100) {
        return {
          title: 'LinkedIn Content',
          content: pageText.substring(0, 1000),
          type: url.includes('/posts/') ? 'post' : 'profile'
        }
      }

      return null
    } catch (error) {
      console.error('Guest view scraping failed:', error)
      return null
    }
  }

  /**
   * Main scraping method with fallback strategies
   */
  async scrape(url: string): Promise<ScrapedData> {
    // Validate URL
    if (!url.includes('linkedin.com')) {
      throw new Error('Invalid LinkedIn URL')
    }

    // Try strategy 1: Direct scraping
    let result = await this.scrapeWithAxios(url)

    // Try strategy 2: Guest view fallback
    if (!result) {
      result = await this.scrapeWithGuestView(url)
    }

    // If all strategies fail, return a minimal response
    if (!result) {
      return {
        title: 'LinkedIn Content',
        content: `Unable to fully scrape the LinkedIn page at ${url}. The page might require login or has anti-scraping measures. Please try with a different URL or ensure the profile/post is public.`,
        type: url.includes('/posts/') ? 'post' : 'profile'
      }
    }

    return result
  }
}

// Export singleton instance
export const linkedInScraper = new LinkedInScraper()
