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

Update WordPress URL in `lib/wordpress.ts`:

```typescript
const WORDPRESS_API_URL = 'https://your-site.com/wp-json/wp/v2';
```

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

## License

MIT