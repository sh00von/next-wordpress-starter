import { NextResponse } from 'next/server';

interface WordPressTag {
  id: number;
  name: string;
  slug: string;
  count: number;
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const perPage = parseInt(searchParams.get('per_page') || '50');
    const page = parseInt(searchParams.get('page') || '1');
    const hideEmpty = searchParams.get('hide_empty') === 'true';
    const orderby = searchParams.get('orderby') || 'count';
    const order = searchParams.get('order') || 'desc';
    
    const wordpressUrl = process.env.NEXT_PUBLIC_WORDPRESS_URL || 'https://www.omgubuntu.co.uk';
    
    // Build URL with parameters
    let apiUrl = `${wordpressUrl}/wp-json/wp/v2/tags?per_page=${perPage}&page=${page}&context=view&orderby=${orderby}&order=${order}`;
    if (hideEmpty) {
      apiUrl += '&hide_empty=true';
    }
    
    // Fetch tags from WordPress API
    const response = await fetch(apiUrl, {
      cache: 'no-store' // Always fetch fresh data
    });
    
    if (!response.ok) {
      throw new Error(`WordPress API error: ${response.status}`);
    }

    const tags = await response.json();
    const totalPages = response.headers.get('X-WP-TotalPages');
    const totalTags = response.headers.get('X-WP-Total');

    // Transform to include essential information
    const transformedTags = tags.map((tag: WordPressTag) => ({
      id: tag.id,
      name: tag.name,
      slug: tag.slug,
      count: tag.count,
    }));

    return NextResponse.json({ 
      tags: transformedTags,
      totalPages: totalPages ? parseInt(totalPages) : 1,
      totalTags: totalTags ? parseInt(totalTags) : transformedTags.length
    });
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
