import { NextResponse } from 'next/server';

interface WordPressMediaItem {
  id: number;
  title: {
    rendered: string;
  };
  source_url: string;
  mime_type: string;
  alt_text: string;
  date: string;
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const perPage = parseInt(searchParams.get('per_page') || '20');
    const page = parseInt(searchParams.get('page') || '1');
    const mediaType = searchParams.get('media_type') || '';
    const orderby = searchParams.get('orderby') || 'date';
    const order = searchParams.get('order') || 'desc';
    const getTotalOnly = searchParams.get('total_only') === 'true';
    
    const wordpressUrl = process.env.NEXT_PUBLIC_WORDPRESS_URL || 'https://www.omgubuntu.co.uk';
    
    // Build URL with parameters
    let apiUrl = `${wordpressUrl}/wp-json/wp/v2/media?per_page=${getTotalOnly ? '1' : perPage}&page=${page}&context=view&orderby=${orderby}&order=${order}`;
    if (mediaType) {
      apiUrl += `&media_type=${mediaType}`;
    }
    
    // Fetch media from WordPress API
    const response = await fetch(apiUrl, {
      cache: 'no-store' // Always fetch fresh data
    });
    
    if (!response.ok) {
      throw new Error(`WordPress API error: ${response.status}`);
    }

    const media = await response.json();
    const totalPages = response.headers.get('X-WP-TotalPages');
    const totalMedia = response.headers.get('X-WP-Total');

    // If only requesting total count, return just the counts
    if (getTotalOnly) {
      return NextResponse.json({ 
        totalPages: totalPages ? parseInt(totalPages) : 1,
        totalMedia: totalMedia ? parseInt(totalMedia) : 0
      });
    }

    // Transform to include essential information
    const transformedMedia = media.map((item: WordPressMediaItem) => ({
      id: item.id,
      title: item.title.rendered,
      source_url: item.source_url,
      mime_type: item.mime_type,
      alt_text: item.alt_text,
      date: item.date,
    }));

    return NextResponse.json({ 
      media: transformedMedia,
      totalPages: totalPages ? parseInt(totalPages) : 1,
      totalMedia: totalMedia ? parseInt(totalMedia) : transformedMedia.length
    });
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
