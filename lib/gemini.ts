import { GoogleGenerativeAI } from '@google/generative-ai'

export class GeminiService {
  private genAI: GoogleGenerativeAI
  private model: any

  constructor() {
    const apiKey = process.env.GEMINI_API_KEY

    if (!apiKey) {
      throw new Error('GEMINI_API_KEY is not set in environment variables')
    }

    this.genAI = new GoogleGenerativeAI(apiKey)
    this.model = this.genAI.getGenerativeModel({ model: 'gemini-2.5-flash' })
  }

  /**
   * Generate a summary of the scraped LinkedIn content
   * @param content - The scraped content to summarize
   * @param lines - Number of lines for the summary (1-10)
   * @returns The AI-generated summary
   */
  async summarize(content: string, lines: number = 1): Promise<string> {
    try {
      const prompt = this.buildPrompt(content, lines)

      const result = await this.model.generateContent(prompt)
      const response = await result.response
      const summary = response.text()

      return summary.trim()
    } catch (error: any) {
      console.error('Gemini API error:', error)
      throw new Error(`Failed to generate summary: ${error.message}`)
    }
  }

  /**
   * Build an optimized prompt for LinkedIn content summarization
   */
  private buildPrompt(content: string, lines: number): string {
    const lineInstruction = lines === 1 
      ? 'in ONE concise line (maximum 20 words)'
      : `in EXACTLY ${lines} lines (each line should be a complete sentence)`

    return `You are a professional LinkedIn content analyzer. Analyze the following LinkedIn content and provide a clear, informative summary ${lineInstruction}.

The summary should:
- Capture the most important information
- Be professional and concise
- Focus on key achievements, skills, or main points
- Use clear, direct language
- Each line should be a complete, standalone sentence

LinkedIn Content:
${content}

Provide the summary now (${lines} ${lines === 1 ? 'line' : 'lines'} only):`
  }

  /**
   * Generate streaming summary (for future enhancement)
   */
  async summarizeStream(content: string, lines: number = 1): Promise<ReadableStream> {
    const prompt = this.buildPrompt(content, lines)

    const result = await this.model.generateContentStream(prompt)

    // Create a readable stream from the async generator
    const stream = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of result.stream) {
            const text = chunk.text()
            controller.enqueue(new TextEncoder().encode(text))
          }
          controller.close()
        } catch (error) {
          controller.error(error)
        }
      }
    })

    return stream
  }
}

// Export singleton instance
export const geminiService = new GeminiService()
