# Deployment Guide

## Quick Deploy to Vercel

### Option 1: One-Click Deploy (Recommended)

1. Click the "Deploy to Vercel" button (add to README)
2. Import your GitHub repository
3. Configure environment variables:
   - Add `GEMINI_API_KEY` with your API key
4. Click "Deploy"
5. Done! Your app is live 🎉

### Option 2: Vercel CLI

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Login to Vercel:
   ```bash
   vercel login
   ```

3. Deploy:
   ```bash
   vercel
   ```

4. Add environment variables in Vercel dashboard:
   - Go to your project settings
   - Navigate to "Environment Variables"
   - Add `GEMINI_API_KEY`

5. Redeploy to apply changes:
   ```bash
   vercel --prod
   ```

## Environment Variables

Required variables:
- `GEMINI_API_KEY`: Your Google Gemini API key

Get your API key from: https://aistudio.google.com/app/apikey

## Deployment Considerations

### Memory and Timeout
- The scraper may need increased function timeout
- Default Vercel timeout: 10s (Hobby), 60s (Pro)
- Consider using Vercel Pro for production workloads

### Rate Limiting
- Implement rate limiting for API calls
- Consider caching frequently accessed profiles
- Use Redis for distributed rate limiting

### Monitoring
- Set up Vercel Analytics
- Monitor API errors in Vercel dashboard
- Set up alerts for high error rates

## Alternative Deployment Options

### Railway
1. Connect GitHub repository
2. Add environment variables
3. Deploy automatically

### Render
1. Create new Web Service
2. Connect repository
3. Add environment variables
4. Deploy

### Self-Hosting (Docker)
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t linkedin-summarizer .
docker run -p 3000:3000 -e GEMINI_API_KEY=your_key linkedin-summarizer
```

## Post-Deployment Checklist

- [ ] Verify API key is set correctly
- [ ] Test scraping with public profile
- [ ] Test scraping with public post
- [ ] Check error handling
- [ ] Monitor initial usage
- [ ] Set up custom domain (optional)
- [ ] Enable HTTPS (automatic on Vercel)
- [ ] Configure CORS if needed

## Troubleshooting

### "GEMINI_API_KEY is not set"
- Ensure environment variable is added in Vercel dashboard
- Redeploy after adding variables

### Scraping fails
- Verify the LinkedIn URL is public
- Check if LinkedIn has updated their HTML structure
- Review scraper logs in Vercel

### Timeout errors
- Consider upgrading to Vercel Pro for longer timeouts
- Optimize scraping logic
- Implement caching

## Support

For issues or questions:
- Check GitHub Issues
- Review Vercel documentation
- Contact support
