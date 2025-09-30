
import { Suspense } from 'react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { PagesClient } from '@/app/pages/components/pages-client';
import { PagesLoadingSkeleton } from '@/app/pages/components/loading-skeleton';

export const metadata = {
  title: 'Pages | Next.js WordPress App',
  description: 'Custom pages from your WordPress site.',
  openGraph: {
    title: 'Pages | Next.js WordPress App',
    description: 'Custom pages from your WordPress site.',
    type: 'website',
  },
};

// Fetch pages data on the server without caching for real-time data
async function getPagesData() {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
  
  try {
    const response = await fetch(`${baseUrl}/api/pages`, {
      cache: 'no-store' // Always fetch fresh data
    });

    if (!response.ok) {
      console.error('Pages API error:', response.status, response.statusText);
      throw new Error(`Pages API error: ${response.status}`);
    }

    const data = await response.json();

    if (data.error) {
      throw new Error(data.error);
    }

    return data.pages || [];
  } catch (error) {
    console.error('Error fetching pages:', error);
    return [];
  }
}

export default async function PagesPage() {
  const pages = await getPagesData();

  return (
    <div className="min-h-screen">
      <Header currentPage="pages" />

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8 fade-in">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Pages</h1>
          <p className="text-muted-foreground">
            Custom pages from your WordPress site.
          </p>
        </div>

        <Suspense fallback={<PagesLoadingSkeleton />}>
          <PagesClient initialPages={pages} />
        </Suspense>
      </main>
      
      <Footer />
    </div>
  );
}
