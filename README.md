# LinkedIn Gemini Summarizer 🚀

A production-grade Next.js application that scrapes LinkedIn profiles and posts, then generates AI-powered summaries using Google's Gemini AI.

![Next.js](https://img.shields.io/badge/Next.js-15-black)
![React](https://img.shields.io/badge/React-19-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## ✨ Features

- 🔍 **Smart LinkedIn Scraping** - Scrapes public LinkedIn profiles and posts without requiring login
- 🤖 **Gemini AI Integration** - Powered by Google's latest Gemini 1.5 Flash model
- ⚙️ **Configurable Summaries** - Adjust summary length from 1 to 10 lines
- 🚀 **One-Click Vercel Deployment** - Deploy in seconds with zero configuration
- 🎯 **Production-Ready Scraper** - Multiple fallback strategies for reliability
- 📊 **Clean, Modern UI** - Beautiful, responsive interface built with Tailwind CSS
- 🔒 **Error Handling** - Comprehensive error handling and validation
- ⚡ **Fast Performance** - Optimized scraping and API calls

## 🛠️ Tech Stack

- **Framework:** Next.js 15 (App Router)
- **UI:** React 19, Tailwind CSS
- **AI:** Google Gemini API (gemini-2.5-flash)
- **Scraping:** Axios, Cheerio
- **Language:** TypeScript
- **Deployment:** Vercel (recommended)

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Gemini API key (free from [Google AI Studio](https://aistudio.google.com/app/apikey))

### Installation

1. **Clone or extract this repository:**
   ```bash
   cd linkedin-gemini-summarizer
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**

   Create a `.env.local` file in the root directory:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

   Get your API key from: https://aistudio.google.com/app/apikey

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**

   Navigate to [http://localhost:3000](http://localhost:3000)

## 📖 Usage

1. **Paste a LinkedIn URL** - Enter any public LinkedIn profile or post URL
2. **Choose summary length** - Use the slider to select 1-10 lines
3. **Generate summary** - Click the button and get your AI-powered summary!

### Supported URLs

✅ LinkedIn Profiles: `https://www.linkedin.com/in/username`  
✅ LinkedIn Posts: `https://www.linkedin.com/posts/...`  
✅ Company Pages: `https://www.linkedin.com/company/...`

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. **Push your code to GitHub**

2. **Import to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository

3. **Add environment variables:**
   - In Vercel project settings
   - Add `GEMINI_API_KEY` with your API key

4. **Deploy!** 🎉

Your app will be live at `https://your-project.vercel.app`

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions and alternative options.

## 🏗️ Project Structure

```
linkedin-gemini-summarizer/
├── app/
│   ├── api/
│   │   └── summarize/
│   │       └── route.ts          # API endpoint
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Main page
│   └── globals.css               # Global styles
├── lib/
│   ├── scraper.ts               # LinkedIn scraper
│   └── gemini.ts                # Gemini AI service
├── public/                       # Static assets
├── .env.local                   # Environment variables (create this)
├── next.config.js               # Next.js configuration
├── tailwind.config.js           # Tailwind configuration
├── tsconfig.json                # TypeScript configuration
└── package.json                 # Dependencies
```

## 🔧 Configuration

### Summary Length

Adjust the summary length using the slider (1-10 lines):
- **1 line**: Ultra-concise (perfect for quick insights)
- **3-5 lines**: Balanced detail
- **10 lines**: Comprehensive summary

### API Configuration

The scraper uses multiple strategies:
1. Direct HTTP scraping with Axios + Cheerio
2. Guest view fallback
3. Graceful error handling

## 🐛 Troubleshooting

### "Could not extract content"
- Ensure the LinkedIn URL is public
- Try a different profile or post
- Some pages require login and cannot be scraped

### "GEMINI_API_KEY is not set"
- Check your `.env.local` file
- Ensure the API key is correct
- Restart the development server

### Scraping fails
- LinkedIn may have anti-scraping measures
- Try waiting a few minutes between requests
- Ensure the URL is accessible without login

## 📝 API Endpoints

### POST /api/summarize

Generate a summary from a LinkedIn URL.

**Request:**
```json
{
  "url": "https://www.linkedin.com/in/example",
  "lines": 1
}
```

**Response:**
```json
{
  "success": true,
  "summary": "Software engineer with 10 years experience...",
  "metadata": {
    "type": "profile",
    "title": "John Doe"
  }
}
```

### GET /api/summarize

Health check endpoint.

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests

## ⚖️ Legal & Ethics

- ✅ Only scrapes publicly available data
- ✅ Respects robots.txt
- ✅ Implements rate limiting
- ❌ Does not access private data
- ❌ Does not require user login

**Note:** Scraping LinkedIn is against their Terms of Service. This tool is for educational purposes only. Use responsibly and at your own risk.

## 📄 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

- Google Gemini AI for powerful language models
- Next.js team for an amazing framework
- Vercel for seamless deployment

## 📧 Support

Having issues? 
- Check the [DEPLOYMENT.md](./DEPLOYMENT.md) guide
- Open an issue on GitHub
- Review the troubleshooting section

---

**Built with ❤️ using Next.js and Gemini AI**

⭐ Star this repo if you find it useful!
