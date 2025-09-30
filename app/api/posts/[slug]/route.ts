import { NextRequest, NextResponse } from 'next/server';


interface WordPressTerm {
  id: number;
  name: string;
  slug: string;
}


export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;

    const wordpressUrl = process.env.NEXT_PUBLIC_WORDPRESS_URL || 'https://www.omgubuntu.co.uk';
    
    // Fetch post by slug
    const response = await fetch(
      `${wordpressUrl}/wp-json/wp/v2/posts?slug=${slug}&_embed`,
      {
        cache: 'no-store' // Always fetch fresh data
      }
    );
    
    if (!response.ok) {
      throw new Error(`WordPress API error: ${response.status}`);
    }

    const posts = await response.json();

    if (posts.length === 0) {
      return NextResponse.json(
        { error: 'Post not found' },
        { status: 404 }
      );
    }

    const post = posts[0];

    // Transform post data
    const transformedPost = {
      id: post.id,
      title: post.title.rendered,
      content: post.content.rendered,
      excerpt: post.excerpt.rendered,
      date: new Date(post.date).toLocaleDateString(),
      modified: new Date(post.modified).toLocaleDateString(),
      author: {
        id: post._embedded?.author?.[0]?.id,
        name: post._embedded?.author?.[0]?.name || 
              post._embedded?.author?.[0]?.display_name || 
              post._embedded?.author?.[0]?.nicename || 
              'Unknown',
        slug: post._embedded?.author?.[0]?.slug,
        description: post._embedded?.author?.[0]?.description,
        avatar: post._embedded?.author?.[0]?.avatar_urls?.['96']
      },
      categories: post._embedded?.['wp:term']?.[0]?.map((cat: WordPressTerm) => ({
        id: cat.id,
        name: cat.name,
        slug: cat.slug
      })) || [],
      tags: post._embedded?.['wp:term']?.[1]?.map((tag: WordPressTerm) => ({
        id: tag.id,
        name: tag.name,
        slug: tag.slug
      })) || [],
      featuredImage: post._embedded?.['wp:featuredmedia']?.[0]?.source_url,
      slug: post.slug,
      link: post.link,
      status: post.status,
      type: post.type
    };

    return NextResponse.json({
      post: transformedPost
    });

  } catch (error) {
    console.error('Error fetching post:', error);
    return NextResponse.json(
      { error: 'Failed to fetch post' },
      { status: 500 }
    );
  }
}
