import { NextRequest, NextResponse } from 'next/server';

interface WordPressAuthor {
  id: number;
  name: string;
  display_name: string;
  nicename: string;
}

interface WordPressCategory {
  id: number;
  name: string;
}

interface WordPressTag {
  id: number;
  name: string;
  slug: string;
}

interface WordPressPost {
  id: number;
  title: {
    rendered: string;
  };
  excerpt: {
    rendered: string;
  };
  date: string;
  slug: string;
  content: {
    rendered: string;
  };
  _embedded?: {
    author?: WordPressAuthor[];
    'wp:term'?: [WordPressCategory[], WordPressTag[]];
    'wp:featuredmedia'?: Array<{
      source_url: string;
    }>;
  };
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = searchParams.get('page') || '1';
    const perPage = searchParams.get('per_page') || '10';
    const search = searchParams.get('search') || '';
    const author = searchParams.get('author') || '';
    const category = searchParams.get('category') || '';
    const tag = searchParams.get('tag') || '';
    const sortBy = searchParams.get('sort_by') || 'date';
    const sortOrder = searchParams.get('sort_order') || 'desc';

    const wordpressUrl = process.env.NEXT_PUBLIC_WORDPRESS_URL || 'https://www.omgubuntu.co.uk';
    
    // Build WordPress API URL
    let apiUrl = `${wordpressUrl}/wp-json/wp/v2/posts?per_page=${perPage}&page=${page}&_embed`;
    
    if (search) {
      apiUrl += `&search=${encodeURIComponent(search)}`;
    }
    
    if (author) {
      // First, get author ID by name
      const authorsResponse = await fetch(`${wordpressUrl}/wp-json/wp/v2/users?per_page=100&has_published_posts=true`);
      const authors = await authorsResponse.json();
      const authorObj = authors.find((auth: WordPressAuthor) => 
        auth.name?.toLowerCase() === author.toLowerCase() ||
        auth.display_name?.toLowerCase() === author.toLowerCase() ||
        auth.nicename?.toLowerCase() === author.toLowerCase()
      );
      
      if (authorObj) {
        apiUrl += `&author=${authorObj.id}`;
      }
    }
    
    if (category && category !== 'all') {
      // First, get category ID by name
      const categoriesResponse = await fetch(`${wordpressUrl}/wp-json/wp/v2/categories`);
      const categories = await categoriesResponse.json();
      const categoryObj = categories.find((cat: WordPressCategory) => 
        cat.name.toLowerCase() === category.toLowerCase()
      );
      
      if (categoryObj) {
        apiUrl += `&categories=${categoryObj.id}`;
      }
    }
    
    if (tag) {
      // First, try to find tag by search (more efficient)
      let tagObj = null;
      
      try {
        // Try search first (WordPress API search)
        const searchResponse = await fetch(`${wordpressUrl}/wp-json/wp/v2/tags?search=${encodeURIComponent(tag)}&per_page=50`);
        const searchTags = await searchResponse.json();
        
        console.log(`Searching for tag: "${tag}"`);
        console.log(`Found ${searchTags.length} tags in search results`);
        
        tagObj = searchTags.find((t: WordPressTag) => 
          t.name.toLowerCase() === tag.toLowerCase() ||
          t.slug.toLowerCase() === tag.toLowerCase()
        );
        
        if (tagObj) {
          console.log(`Found tag by search: ${tagObj.name} (ID: ${tagObj.id})`);
        }
        
        // If not found by search, try pagination
        if (!tagObj) {
          console.log('Tag not found by search, trying pagination...');
          let page = 1;
          const perPage = 100;
          
          while (!tagObj && page <= 3) { // Search up to 3 pages (300 tags)
            const tagsResponse = await fetch(`${wordpressUrl}/wp-json/wp/v2/tags?per_page=${perPage}&page=${page}`);
            const tags = await tagsResponse.json();
            
            console.log(`Checking page ${page}, found ${tags.length} tags`);
            
            tagObj = tags.find((t: WordPressTag) => 
              t.name.toLowerCase() === tag.toLowerCase() ||
              t.slug.toLowerCase() === tag.toLowerCase()
            );
            
            if (tagObj) {
              console.log(`Found tag by pagination: ${tagObj.name} (ID: ${tagObj.id})`);
              break;
            }
            if (tags.length < perPage) break; // No more tags
            page++;
          }
        }
        
        if (tagObj) {
          apiUrl += `&tags=${tagObj.id}`;
          console.log(`Added tag filter to API URL: tags=${tagObj.id}`);
        } else {
          console.log(`Tag "${tag}" not found in any search method`);
        }
      } catch (error) {
        console.error('Error searching for tag:', error);
      }
    }

    // Add ordering
    if (sortBy === 'date') {
      apiUrl += `&orderby=date&order=${sortOrder}`;
    } else if (sortBy === 'title') {
      apiUrl += `&orderby=title&order=${sortOrder}`;
    }

    const response = await fetch(apiUrl, {
      cache: 'no-store' // Always fetch fresh data
    });
    
    if (!response.ok) {
      throw new Error(`WordPress API error: ${response.status}`);
    }

    const posts = await response.json();
    const totalPages = response.headers.get('X-WP-TotalPages');
    const totalPosts = response.headers.get('X-WP-Total');

    // Transform posts data
    const transformedPosts = posts.map((post: WordPressPost) => ({
      id: post.id,
      title: post.title.rendered,
      excerpt: post.excerpt.rendered.replace(/<[^>]*>/g, '').substring(0, 150) + '...',
      date: new Date(post.date).toLocaleDateString(),
      author: post._embedded?.author?.[0]?.name || 
              post._embedded?.author?.[0]?.display_name || 
              post._embedded?.author?.[0]?.nicename || 
              'Unknown',
      categories: post._embedded?.['wp:term']?.[0]?.map((cat: WordPressCategory) => cat.name) || [],
      tags: post._embedded?.['wp:term']?.[1]?.map((tag: WordPressTag) => tag.name) || [],
      featuredImage: post._embedded?.['wp:featuredmedia']?.[0]?.source_url,
      slug: post.slug,
      content: post.content.rendered
    }));

    return NextResponse.json({
      posts: transformedPosts,
      pagination: {
        currentPage: parseInt(page),
        totalPages: parseInt(totalPages || '1'),
        totalPosts: parseInt(totalPosts || '0'),
        perPage: parseInt(perPage)
      }
    });

  } catch (error) {
    console.error('Error fetching posts:', error);
    return NextResponse.json(
      { error: 'Failed to fetch posts' },
      { status: 500 }
    );
  }
}
