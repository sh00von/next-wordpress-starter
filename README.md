# Next.js WordPress Integration

A modern Next.js 15 application with WordPress REST API integration, built with TypeScript and shadcn/ui.

## Features

- ⚡ **Next.js 15** with App Router & Turbopack
- 🎨 **shadcn/ui** components
- 📱 **Responsive design**
- 🔗 **WordPress REST API** integration
- 🎯 **TypeScript** for type safety
- 🌙 **Dark mode** support
- 📄 **Dynamic routing** for posts/pages

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Configuration

Create a `.env.local` file in the root directory:

```bash
NEXT_PUBLIC_WORDPRESS_URL=https://your-site.com
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

The application will automatically use these environment variables for API calls.

## API Endpoints

- `/api/posts` - Blog posts with pagination & filtering
- `/api/posts/[slug]` - Individual post details
- `/api/categories` - Post categories
- `/api/tags` - Post tags
- `/api/authors` - Post authors
- `/api/media` - Media library
- `/api/pages` - WordPress pages

## Tech Stack

- **Framework**: Next.js 15
- **UI**: shadcn/ui + Tailwind CSS
- **Language**: TypeScript
- **API**: WordPress REST API

## Deployment

Deploy to Vercel, Netlify, or any Next.js-compatible platform.

**Environment Variables:**
- `NEXT_PUBLIC_WORDPRESS_URL` - Your WordPress site URL
- `NEXT_PUBLIC_BASE_URL` - Your app's base URL (for production)

## License

MIT