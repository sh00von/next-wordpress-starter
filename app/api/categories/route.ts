import { NextResponse } from 'next/server';

interface WordPressCategory {
  id: number;
  name: string;
  slug: string;
  count: number;
  description: string;
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const perPage = parseInt(searchParams.get('per_page') || '50');
    const page = parseInt(searchParams.get('page') || '1');
    const hideEmpty = searchParams.get('hide_empty') === 'true';
    
    const wordpressUrl = process.env.NEXT_PUBLIC_WORDPRESS_URL || 'https://www.omgubuntu.co.uk';
    
    // Build URL with parameters
    let apiUrl = `${wordpressUrl}/wp-json/wp/v2/categories?per_page=${perPage}&page=${page}&context=view`;
    if (hideEmpty) {
      apiUrl += '&hide_empty=true';
    }
    
    const response = await fetch(apiUrl, {
      cache: 'no-store' // Always fetch fresh data
    });
    
    if (!response.ok) {
      throw new Error(`WordPress API error: ${response.status}`);
    }

    const categories = await response.json();
    const totalPages = response.headers.get('X-WP-TotalPages');
    const totalCategories = response.headers.get('X-WP-Total');

    // Transform categories data
    const transformedCategories = categories.map((category: WordPressCategory) => ({
      id: category.id,
      name: category.name,
      slug: category.slug,
      count: category.count,
      description: category.description
    }));

    return NextResponse.json({
      categories: transformedCategories,
      totalPages: totalPages ? parseInt(totalPages) : 1,
      totalCategories: totalCategories ? parseInt(totalCategories) : transformedCategories.length
    });

  } catch (error) {
    console.error('Error fetching categories:', error);
    return NextResponse.json(
      { error: 'Failed to fetch categories' },
      { status: 500 }
    );
  }
}
