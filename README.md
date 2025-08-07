# Beleş Yapay Zeka

Modern AI-powered image and text generation platform.

## Features

- 🖼️ **Image Generation**: Create images using AI models (Flux, Turbo, GPTImage)
- 📝 **Text Generation**: Generate AI responses with markdown support
- 🎨 **Modern UI**: Premium glassmorphism design with animations
- 📱 **Responsive**: Works on all devices

## Tech Stack

- **Backend**: Node.js, Express.js
- **Frontend**: HTML5, CSS3, JavaScript
- **AI APIs**: Pollinations AI
- **Deployment**: Vercel

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open browser at http://localhost:3000
```

## Deployment to Vercel

1. Connect your GitHub repo to Vercel
2. Vercel will automatically detect the configuration from `vercel.json`
3. Deploy with one click

## API Endpoints

- `GET /api/models` - Get available AI models
- `GET /api/image` - Generate images
- `GET /api/text/:prompt` - Generate text responses

## Environment

No environment variables required for basic functionality.

## License

MIT License
