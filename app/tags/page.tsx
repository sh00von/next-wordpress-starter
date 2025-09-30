
import { Suspense } from 'react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { TagsClient } from '@/app/tags/components/tags-client';

export const metadata = {
  title: 'Tags | Next.js WordPress App',
  description: 'Explore content by tags from your WordPress site.',
  openGraph: {
    title: 'Tags | Next.js WordPress App',
    description: 'Explore content by tags from your WordPress site.',
    type: 'website',
  },
};

// Fetch tags data on the server without caching for real-time data
async function getTagsData() {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
  
  try {
    const response = await fetch(`${baseUrl}/api/tags?per_page=50&page=1&orderby=count&order=desc`, {
      cache: 'no-store' // Always fetch fresh data
    });

    if (!response.ok) {
      console.error('Tags API error:', response.status, response.statusText);
      throw new Error(`Tags API error: ${response.status}`);
    }

    const data = await response.json();

    if (data.error) {
      throw new Error(data.error);
    }

    return data.tags || [];
  } catch (error) {
    console.error('Error fetching tags:', error);
    return [];
  }
}

export default async function TagsPage() {
  const tags = await getTagsData();

  return (
    <div className="min-h-screen">
      <Header currentPage="tags" />

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8 fade-in">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Tags</h1>
          <p className="text-muted-foreground">
            Explore content by tags from your WordPress site.
          </p>
        </div>

        <Suspense fallback={<div>Loading tags...</div>}>
          <TagsClient initialTags={tags} />
        </Suspense>
      </main>
      
      <Footer />
    </div>
  );
}
