
import { Suspense } from 'react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { MediaClient } from '@/app/media/components/media-client';

export const metadata = {
  title: 'Media | Next.js WordPress App',
  description: 'Images and files from your WordPress site.',
  openGraph: {
    title: 'Media | Next.js WordPress App',
    description: 'Images and files from your WordPress site.',
    type: 'website',
  },
};

// Fetch media data on the server without caching for real-time data
async function getMediaData() {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
  
  try {
    const response = await fetch(`${baseUrl}/api/media?per_page=20&page=1`, {
      cache: 'no-store' // Always fetch fresh data
    });

    if (!response.ok) {
      console.error('Media API error:', response.status, response.statusText);
      throw new Error(`Media API error: ${response.status}`);
    }

    const data = await response.json();

    if (data.error) {
      throw new Error(data.error);
    }

    return data.media || [];
  } catch (error) {
    console.error('Error fetching media:', error);
    return [];
  }
}

export default async function MediaPage() {
  const media = await getMediaData();

  return (
    <div className="min-h-screen">
      <Header currentPage="media" />

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8 fade-in">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Media</h1>
          <p className="text-muted-foreground">
            Images and files from your WordPress site.
          </p>
        </div>

        <Suspense fallback={<div>Loading media...</div>}>
          <MediaClient initialMedia={media} />
        </Suspense>
      </main>
      
      <Footer />
    </div>
  );
}
