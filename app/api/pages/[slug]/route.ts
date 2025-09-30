import { NextRequest, NextResponse } from 'next/server';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const baseUrl = process.env.NEXT_PUBLIC_WORDPRESS_URL;
    
    if (!baseUrl) {
      return NextResponse.json({ error: 'WordPress URL not configured' }, { status: 500 });
    }

    // Fetch page by slug from WordPress
    const response = await fetch(`${baseUrl}/wp-json/wp/v2/pages?slug=${slug}&_embed`, {
      cache: 'no-store'
    });

    if (!response.ok) {
      return NextResponse.json({ error: 'Page not found' }, { status: 404 });
    }

    const pages = await response.json();
    
    if (!pages || pages.length === 0) {
      return NextResponse.json({ error: 'Page not found' }, { status: 404 });
    }

    const page = pages[0];
    
    // Extract author name
    let authorName = 'Unknown';
    if (page._embedded && page._embedded.author && page._embedded.author[0]) {
      const author = page._embedded.author[0];
      authorName = author.name || author.display_name || author.nicename || 'Unknown';
    }

    // Extract featured image
    let featuredImage = null;
    if (page._embedded && page._embedded['wp:featuredmedia'] && page._embedded['wp:featuredmedia'][0]) {
      featuredImage = page._embedded['wp:featuredmedia'][0].source_url;
    }

    // Transform the page data
    const transformedPage = {
      id: page.id,
      title: page.title.rendered,
      content: page.content.rendered,
      date: page.date,
      author: authorName,
      slug: page.slug,
      featuredImage,
      parent: page.parent,
      excerpt: page.excerpt.rendered
    };

    return NextResponse.json({ page: transformedPage });
  } catch (error) {
    console.error('Error fetching page:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
