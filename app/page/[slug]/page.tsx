import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Card, CardContent } from '@/components/ui/card';
import { Calendar, User, ArrowLeft } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

// Utility function to decode HTML entities
function decodeHtmlEntities(text: string): string {
  return text
    .replace(/&#8216;/g, "'")
    .replace(/&#8217;/g, "'")
    .replace(/&#8220;/g, '"')
    .replace(/&#8221;/g, '"')
    .replace(/&#8230;/g, '...')
    .replace(/&hellip;/g, '...')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&#8211;/g, '–')
    .replace(/&#8212;/g, '—');
}


// Fetch individual page data
async function getPageData(slug: string) {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
  
  try {
    const response = await fetch(`${baseUrl}/api/pages/${slug}`, {
      cache: 'no-store' // Always fetch fresh data
    });

    if (!response.ok) {
      if (response.status === 404) {
        notFound();
      }
      throw new Error('Failed to fetch page');
    }

    const data = await response.json();
    return data.page;
  } catch (error) {
    console.error('Error fetching page:', error);
    notFound();
  }
}

interface PageProps {
  params: { slug: string };
}

export default async function PagePage({ params }: PageProps) {
  const { slug } = await params;
  const page = await getPageData(slug);

  return (
    <div className="min-h-screen bg-background">
      <Header currentPage="pages" />

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8 fade-in">
        {/* Back Button */}
        <div className="mb-6">
          <Link 
            href="/pages" 
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Pages
          </Link>
        </div>

        <article>
          {/* Page Header */}
          <div className="mb-8">
             <h1 
               className="text-3xl md:text-4xl font-bold mb-4 text-foreground"
               dangerouslySetInnerHTML={{ 
                 __html: decodeHtmlEntities(page.title)
               }}
             />
            
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{new Date(page.date).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>{page.author}</span>
              </div>
            </div>

            {page.featuredImage && (
              <div className="mb-6">
                <Image
                  src={page.featuredImage}
                  alt={page.title}
                  width={800}
                  height={400}
                  className="w-full h-64 md:h-80 object-cover rounded-lg"
                />
              </div>
            )}
          </div>

          {/* Page Content */}
          <Card className="scale-in">
            <CardContent className="p-6 md:p-8">
               <div 
                 className="prose prose-gray dark:prose-invert max-w-none prose-headings:text-foreground prose-p:text-foreground prose-strong:text-foreground prose-a:text-primary hover:prose-a:text-primary/80"
                 dangerouslySetInnerHTML={{ 
                   __html: decodeHtmlEntities(page.content)
                 }}
               />
            </CardContent>
          </Card>
        </article>
      </main>
      
      <Footer />
    </div>
  );
}
