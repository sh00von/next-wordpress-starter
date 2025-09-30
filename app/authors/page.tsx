
import { Suspense } from 'react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { AuthorsClient } from '@/app/authors/components/authors-client';

export const metadata = {
  title: 'Authors | Next.js WordPress App',
  description: 'Meet the writers and contributors from your WordPress site.',
  openGraph: {
    title: 'Authors | Next.js WordPress App',
    description: 'Meet the writers and contributors from your WordPress site.',
    type: 'website',
  },
};

// Fetch authors data on the server without caching for real-time data
async function getAuthorsData() {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
  
  try {
    const response = await fetch(`${baseUrl}/api/authors`, {
      cache: 'no-store' // Always fetch fresh data
    });

    if (!response.ok) {
      console.error('Authors API error:', response.status, response.statusText);
      throw new Error(`Authors API error: ${response.status}`);
    }

    const data = await response.json();

    if (data.error) {
      throw new Error(data.error);
    }

    return data.authors || [];
  } catch (error) {
    console.error('Error fetching authors:', error);
    return [];
  }
}

export default async function AuthorsPage() {
  const authors = await getAuthorsData();

  return (
    <div className="min-h-screen">
      <Header currentPage="authors" />

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8 fade-in">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Authors</h1>
          <p className="text-muted-foreground">
            Meet the writers and contributors from your WordPress site.
          </p>
        </div>

        <Suspense fallback={<div>Loading authors...</div>}>
          <AuthorsClient initialAuthors={authors} />
        </Suspense>
      </main>
      
      <Footer />
    </div>
  );
}
