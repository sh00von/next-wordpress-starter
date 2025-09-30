
import { Suspense } from 'react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { CategoriesClient } from '@/app/categories/components/categories-client';

export const metadata = {
  title: 'Categories | Next.js WordPress App',
  description: 'Browse posts by category from your WordPress site.',
  openGraph: {
    title: 'Categories | Next.js WordPress App',
    description: 'Browse posts by category from your WordPress site.',
    type: 'website',
  },
};

// Fetch categories data on the server without caching
async function getCategoriesData() {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
  
  try {
    const response = await fetch(`${baseUrl}/api/categories`, {
      cache: 'no-store' // Always fetch fresh data
    });

    if (!response.ok) {
      console.error('Categories API error:', response.status, response.statusText);
      throw new Error(`Categories API error: ${response.status}`);
    }

    const data = await response.json();

    if (data.error) {
      throw new Error(data.error);
    }

    return data.categories || [];
  } catch (error) {
    console.error('Error fetching categories:', error);
    return [];
  }
}

export default async function CategoriesPage() {
  const categories = await getCategoriesData();

  return (
    <div className="min-h-screen">
      <Header currentPage="categories" />

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8 fade-in">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Categories</h1>
          <p className="text-muted-foreground">
            Browse posts by category from your WordPress site.
          </p>
        </div>

        <Suspense>
          <CategoriesClient initialCategories={categories} />
        </Suspense>
      </main>
      
      <Footer />
    </div>
  );
}
