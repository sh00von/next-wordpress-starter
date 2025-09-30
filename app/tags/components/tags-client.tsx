'use client';

import { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Search, Tag, Loader2 } from 'lucide-react';
import Link from 'next/link';

interface Tag {
  id: number;
  name: string;
  slug: string;
  count: number;
}

interface TagsClientProps {
  initialTags: Tag[];
}

export function TagsClient({ initialTags }: TagsClientProps) {
  const [tags, setTags] = useState<Tag[]>(initialTags);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(initialTags.length >= 50);

  // Debounce search term
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Handle loading state when debounced search term changes
  useEffect(() => {
    if (debouncedSearchTerm.trim()) {
      setLoading(true);
      // Simulate loading delay
      setTimeout(() => setLoading(false), 200);
    } else {
      setLoading(false);
    }
  }, [debouncedSearchTerm]);

  // Filter tags based on debounced search term
  const filteredTags = tags.filter(tag =>
    tag.name.toLowerCase().includes(debouncedSearchTerm.toLowerCase())
  );

  // Handle search input change
  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
  };

  // Load more tags
  const loadMoreTags = async () => {
    setLoadingMore(true);
    try {
      const nextPage = currentPage + 1;
      const response = await fetch(`/api/tags?page=${nextPage}&per_page=50&orderby=count&order=desc`);
      const data = await response.json();
      
      if (data.error) {
        throw new Error(data.error);
      }
      
      setTags(prevTags => [...prevTags, ...data.tags]);
      setCurrentPage(nextPage);
      setHasMore(data.tags.length >= 50);
    } catch (error) {
      console.error('Error loading more tags:', error);
    } finally {
      setLoadingMore(false);
    }
  };

  return (
    <>
      {/* Search */}
      <div className="mb-8">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search tags..."
            value={searchTerm}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Results Count */}
      <div className="text-sm text-muted-foreground mb-6">
        {loading ? (
          <Skeleton className="h-4 w-48" />
        ) : (
          `Showing ${filteredTags.length} of ${tags.length} tags`
        )}
      </div>

      {/* Tags Grid - Compact Layout like Categories */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
        {loading ? (
          // Loading skeleton
          Array.from({ length: 6 }).map((_, index) => (
            <Card key={index} className="group overflow-hidden border hover:border-primary/50 transition-all duration-200">
              <CardHeader className="pb-1 px-2 pt-2">
                <div className="flex items-center gap-2">
                  <Skeleton className="w-5 h-5 rounded-full" />
                  <div className="flex-1">
                    <Skeleton className="h-3 w-3/4" />
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0 px-2 pb-2">
                <div className="flex items-center justify-between">
                  <Skeleton className="h-3 w-8" />
                  <Skeleton className="h-3 w-4" />
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          filteredTags.map((tag) => (
            <Link 
              key={tag.id} 
              href={`/posts?tag=${encodeURIComponent(tag.name)}`}
              className="block"
            >
              <Card className="group overflow-hidden border hover:border-primary/50 hover:bg-primary/5 transition-all duration-200 h-full">
                <CardHeader className="pb-1 px-2 pt-2">
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center">
                      <Tag className="w-2.5 h-2.5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-xs group-hover:text-primary transition-colors line-clamp-1">
                        {tag.name}
                      </CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0 px-2 pb-2">
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary" className="text-xs px-1 py-0.5 h-4">
                      {tag.count}
                    </Badge>
                    <div className="text-xs text-muted-foreground group-hover:text-primary transition-colors">
                      →
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))
        )}
      </div>

      {/* Load More Button */}
      {!loading && hasMore && !debouncedSearchTerm && (
        <div className="flex justify-center mt-8">
          <Button 
            onClick={loadMoreTags}
            disabled={loadingMore}
            variant="outline"
            className="min-w-32"
          >
            {loadingMore ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Loading...
              </>
            ) : (
              'See More'
            )}
          </Button>
        </div>
      )}

      {/* No Results */}
      {!loading && filteredTags.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          <p className="text-lg font-semibold mb-2">No tags found.</p>
          <p>Try adjusting your search term.</p>
        </div>
      )}
    </>
  );
}
