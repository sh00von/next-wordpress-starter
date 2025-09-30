import { NextResponse } from 'next/server';

interface WordPressPage {
  id: number;
  title: {
    rendered: string;
  };
  excerpt: {
    rendered: string;
  };
  slug: string;
  date: string;
  modified: string;
  link: string;
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const perPage = parseInt(searchParams.get('per_page') || '50');
    const page = parseInt(searchParams.get('page') || '1');
    const parent = searchParams.get('parent') || '';
    
    const wordpressUrl = process.env.NEXT_PUBLIC_WORDPRESS_URL || 'https://www.omgubuntu.co.uk';
    
    // Build URL with parameters
    let apiUrl = `${wordpressUrl}/wp-json/wp/v2/pages?per_page=${perPage}&page=${page}&context=view`;
    if (parent) {
      apiUrl += `&parent=${parent}`;
    }
    
    // Fetch pages from WordPress API
    const response = await fetch(apiUrl, {
      cache: 'no-store' // Always fetch fresh data
    });
    
    if (!response.ok) {
      throw new Error(`WordPress API error: ${response.status}`);
    }

    const pages = await response.json();
    const totalPages = response.headers.get('X-WP-TotalPages');
    const totalPagesCount = response.headers.get('X-WP-Total');

    // Transform to include essential information
    const transformedPages = pages.map((page: WordPressPage) => ({
      id: page.id,
      title: page.title.rendered,
      excerpt: page.excerpt.rendered,
      slug: page.slug,
      date: page.date,
      modified: page.modified,
      link: page.link,
    }));

    return NextResponse.json({ 
      pages: transformedPages,
      totalPages: totalPages ? parseInt(totalPages) : 1,
      totalPagesCount: totalPagesCount ? parseInt(totalPagesCount) : transformedPages.length
    });
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
