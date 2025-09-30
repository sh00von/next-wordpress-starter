
import { Suspense } from 'react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { PostsClient } from '@/app/posts/components/posts-client';

export const metadata = {
  title: 'Posts | Next.js WordPress App',
  description: 'Browse all posts from your WordPress site with pagination, search, and filtering.',
  openGraph: {
    title: 'Posts | Next.js WordPress App',
    description: 'Browse all posts from your WordPress site with pagination, search, and filtering.',
    type: 'website',
  },
};
// Fetch data on the server without caching for real-time data
async function getPostsData(searchParams: { [key: string]: string | string[] | undefined }) {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
  
  // Build API URL with search parameters
  const apiParams = new URLSearchParams();
  apiParams.set('per_page', '6');
  
  // Add search parameters if they exist
  if (searchParams.page) apiParams.set('page', searchParams.page.toString());
  if (searchParams.search) apiParams.set('search', searchParams.search.toString());
  if (searchParams.author) apiParams.set('author', searchParams.author.toString());
  if (searchParams.category) apiParams.set('category', searchParams.category.toString());
  if (searchParams.tag) apiParams.set('tag', searchParams.tag.toString());
  if (searchParams.sort_by) apiParams.set('sort_by', searchParams.sort_by.toString());
  if (searchParams.sort_order) apiParams.set('sort_order', searchParams.sort_order.toString());
  
  try {
    const [postsResponse, categoriesResponse] = await Promise.all([
      fetch(`${baseUrl}/api/posts?${apiParams.toString()}`, {
        cache: 'no-store' // Always fetch fresh data
      }),
      fetch(`${baseUrl}/api/categories`, {
        cache: 'no-store' // Always fetch fresh data
      })
    ]);

    // Check if responses are ok before parsing JSON
    if (!postsResponse.ok) {
      console.error('Posts API error:', postsResponse.status, postsResponse.statusText);
      throw new Error(`Posts API error: ${postsResponse.status}`);
    }
    
    if (!categoriesResponse.ok) {
      console.error('Categories API error:', categoriesResponse.status, categoriesResponse.statusText);
      throw new Error(`Categories API error: ${categoriesResponse.status}`);
    }

    const [postsData, categoriesData] = await Promise.all([
      postsResponse.json(),
      categoriesResponse.json()
    ]);

    if (postsData.error || categoriesData.error) {
      throw new Error(postsData.error || categoriesData.error);
    }

    return {
      posts: postsData.posts || [],
      categories: categoriesData.categories || [],
      pagination: postsData.pagination || { currentPage: 1, totalPages: 1, totalPosts: 0, perPage: 6 }
    };
  } catch (error) {
    console.error('Error fetching data:', error);
    return {
      posts: [],
      categories: [],
      pagination: { currentPage: 1, totalPages: 1, totalPosts: 0, perPage: 6 }
    };
  }
}

interface PostsPageProps {
  searchParams: { [key: string]: string | string[] | undefined };
}

export default async function PostsPage({ searchParams }: PostsPageProps) {
  const awaitedSearchParams = await searchParams;
  const { posts, categories, pagination } = await getPostsData(awaitedSearchParams);

  return (
    <div className="min-h-screen">
      <Header currentPage="posts" />

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8 fade-in">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">
            {awaitedSearchParams.author ? `Posts by ${awaitedSearchParams.author}` :
             awaitedSearchParams.category ? `Posts in ${awaitedSearchParams.category}` :
             awaitedSearchParams.tag ? `Posts tagged with ${awaitedSearchParams.tag}` :
             'Latest Posts'}
          </h1>
          <p className="text-muted-foreground">
            {awaitedSearchParams.author ? `All posts written by ${awaitedSearchParams.author}` :
             awaitedSearchParams.category ? `All posts in the ${awaitedSearchParams.category} category` :
             awaitedSearchParams.tag ? `All posts tagged with ${awaitedSearchParams.tag}` :
             'Browse the latest posts from your WordPress site.'}
          </p>
        </div>

        <Suspense fallback={<div>Loading posts...</div>}>
          <PostsClient 
            initialPosts={posts} 
            initialCategories={categories} 
            initialPagination={pagination}
          />
        </Suspense>
      </main>
      
      <Footer />
    </div>
  );
}
