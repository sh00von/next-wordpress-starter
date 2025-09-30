import { NextResponse } from 'next/server';

interface WordPressAuthor {
  id: number;
  name: string;
  display_name: string;
  nicename: string;
  slug: string;
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const perPage = parseInt(searchParams.get('per_page') || '50');
    const page = parseInt(searchParams.get('page') || '1');
    
    const wordpressUrl = process.env.NEXT_PUBLIC_WORDPRESS_URL || 'https://www.omgubuntu.co.uk';
    
    // Fetch authors from WordPress API with parameters
    const response = await fetch(`${wordpressUrl}/wp-json/wp/v2/users?per_page=${perPage}&page=${page}&has_published_posts=true&context=view`, {
      cache: 'no-store' // Always fetch fresh data
    });
    
    if (!response.ok) {
      throw new Error(`WordPress API error: ${response.status}`);
    }

    const authors = await response.json();
    const totalPages = response.headers.get('X-WP-TotalPages');
    const totalAuthors = response.headers.get('X-WP-Total');

    // Transform to include all available name fields
    const authorNames = authors.map((author: WordPressAuthor) => ({
      id: author.id,
      name: author.name || author.display_name || author.nicename || 'Unknown Author',
      slug: author.slug,
      display_name: author.display_name,
      nicename: author.nicename,
    }));

    return NextResponse.json({ 
      authors: authorNames,
      totalPages: totalPages ? parseInt(totalPages) : 1,
      totalAuthors: totalAuthors ? parseInt(totalAuthors) : authorNames.length
    });
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
