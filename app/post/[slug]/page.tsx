import type { Metadata } from 'next';
export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
  const response = await fetch(`${baseUrl}/api/posts/${params.slug}`);
  if (!response.ok) return {};
  const data = await response.json();
  const post = data.post as Post;
  return {
    title: stripHtml(post.title),
    description: stripHtml(post.excerpt) || stripHtml(post.content).slice(0, 160),
    openGraph: {
      title: stripHtml(post.title),
      description: stripHtml(post.excerpt) || stripHtml(post.content).slice(0, 160),
      type: 'article',
      url: post.link,
      images: post.featuredImage ? [{ url: post.featuredImage }] : undefined,
    },
  };
}
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Calendar, User, ExternalLink, Clock, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Image from 'next/image';

// Helper functions
function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, '');
}

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

function formatRelativeTime(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
  
  if (diffInHours < 1) return 'Just now';
  if (diffInHours < 24) return `${diffInHours}h ago`;
  if (diffInHours < 168) return `${Math.floor(diffInHours / 24)}d ago`;
  return formatDate(dateString);
}

function estimateReadingTime(content: string): number {
  const wordsPerMinute = 200;
  const wordCount = stripHtml(content).split(/\s+/).length;
  return Math.ceil(wordCount / wordsPerMinute);
}

interface Author {
  id: number;
  name: string;
  slug: string;
  description?: string;
  avatar?: string;
}

interface Post {
  id: number;
  title: string;
  content: string;
  excerpt: string;
  date: string;
  modified: string;
  author: string | Author;
  categories?: Array<{ id: number; name: string; slug: string }>;
  tags?: Array<{ id: number; name: string; slug: string }>;
  featuredImage?: string;
  slug: string;
  link: string;
  status: string;
  type: string;
}

interface PostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function PostPage({ params }: PostPageProps) {
  // Await params before using
  const { slug } = await params;
  
  // Fetch post from our API
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
  const response = await fetch(`${baseUrl}/api/posts/${slug}`, {
    cache: 'no-store' // Always fetch fresh data
  });

  if (!response.ok) {
    notFound();
  }

  const data = await response.json();
  const post = data.post as Post;

  const readingTime = estimateReadingTime(post.content);

  return (
    <div className="min-h-screen bg-background">
      <Header currentPage="posts" />


      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <article className="space-y-8">
          {/* Post Header */}
          <header className="space-y-6">
            {/* Meta Information */}
            <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                <span>{formatRelativeTime(post.date)}</span>
              </div>
              {post.author && (
                <div className="flex items-center gap-1">
                  <User className="h-4 w-4" />
                  <span>{typeof post.author === 'string' ? post.author : post.author.name}</span>
                </div>
              )}
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>{readingTime} min read</span>
              </div>
              {post.modified !== post.date && (
                <Badge variant="outline" className="text-xs">
                  Updated {formatRelativeTime(post.modified)}
                </Badge>
              )}
            </div>
            
            {/* Title */}
            <h1 className="text-4xl md:text-5xl font-bold leading-tight tracking-tight">
              {stripHtml(post.title)}
            </h1>

            {/* Categories and Tags */}
            {((post.categories && post.categories.length > 0) || (post.tags && post.tags.length > 0)) && (
              <div className="flex flex-wrap gap-2">
                {(post.categories ?? []).map((category) => (
                  <Badge key={category.id} variant="secondary" className="text-xs">
                    {category.name}
                  </Badge>
                ))}
                {(post.tags ?? []).map((tag) => (
                  <Badge key={tag.id} variant="outline" className="text-xs">
                    #{tag.name}
                  </Badge>
                ))}
              </div>
            )}
          </header>

          {/* Featured Image */}
          {post.featuredImage && (
            <div className="relative aspect-video w-full overflow-hidden rounded-lg border">
              <Image
                src={post.featuredImage}
                alt={stripHtml(post.title)}
                fill
                className="object-cover"
                priority
              />
            </div>
          )}

          <Separator />

          {/* Post Content */}
          <div className="prose prose-gray dark:prose-invert max-w-none prose-headings:scroll-m-20 prose-headings:tracking-tight prose-h1:text-4xl prose-h1:font-extrabold prose-h2:text-3xl prose-h2:font-semibold prose-h3:text-2xl prose-h3:font-semibold prose-p:leading-7 prose-p:[&:not(:first-child)]:mt-6 prose-blockquote:border-l-2 prose-blockquote:border-border prose-blockquote:pl-6 prose-blockquote:italic prose-ul:my-6 prose-ul:ml-6 prose-ul:list-disc prose-ol:my-6 prose-ol:ml-6 prose-ol:list-decimal prose-li:mt-2 prose-code:relative prose-code:rounded prose-code:bg-muted prose-code:px-[0.3rem] prose-code:py-[0.2rem] prose-code:font-mono prose-code:text-sm prose-code:font-semibold prose-pre:my-6 prose-pre:overflow-x-auto prose-pre:rounded-lg prose-pre:border prose-pre:bg-muted prose-pre:p-4 prose-pre:text-sm prose-a:text-primary prose-a:underline prose-a:underline-offset-4 prose-table:w-full prose-th:border prose-th:border-border prose-th:bg-muted prose-th:px-4 prose-th:py-2 prose-th:text-left prose-th:font-medium prose-td:border prose-td:border-border prose-td:px-4 prose-td:py-2">
            <div dangerouslySetInnerHTML={{ __html: post.content }} />
          </div>

          {/* Post Footer */}
          <footer className="pt-8 border-t space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">
                  Originally published on the source WordPress site
                </p>
                <Button asChild variant="outline" size="sm" className="gap-2">
                  <a 
                    href={post.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Read Original Article
                  </a>
                </Button>
              </div>
              
              <div className="flex items-center gap-2">
                <Button asChild variant="ghost" size="sm">
                  <Link href="/posts" className="flex items-center gap-2">
                    <ArrowLeft className="h-4 w-4" />
                    More Posts
                  </Link>
                </Button>
              </div>
            </div>

          </footer>
        </article>
      </main>

      <Footer />
    </div>
  );
}
