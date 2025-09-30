'use client';

import { useState, useEffect, useCallback } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Search, Image as ImageIcon, Calendar, Loader2 } from 'lucide-react';
import Image from 'next/image';

interface MediaItem {
  id: number;
  title: string;
  source_url: string;
  mime_type: string;
  alt_text: string;
  date: string;
}

interface MediaClientProps {
  initialMedia: MediaItem[];
}

export function MediaClient({ initialMedia }: MediaClientProps) {
  const [media, setMedia] = useState<MediaItem[]>(initialMedia);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(initialMedia.length >= 20);
  const [totalMedia, setTotalMedia] = useState(0);
  
  // Get total media count efficiently
  useEffect(() => {
    const getTotalCount = async () => {
      try {
        const response = await fetch('/api/media?total_only=true&per_page=1');
        const data = await response.json();
        if (data.totalMedia) {
          setTotalMedia(data.totalMedia);
          setHasMore(initialMedia.length < data.totalMedia);
          console.log('Total media count:', data.totalMedia);
          console.log('Has more media:', initialMedia.length < data.totalMedia);
        }
      } catch (error) {
        console.error('Error getting total media count:', error);
      }
    };
    
    getTotalCount();
  }, [initialMedia.length]);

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
      setTimeout(() => setLoading(false), 200);
    } else {
      setLoading(false);
    }
  }, [debouncedSearchTerm]);

  // Filter media based on debounced search term
  const filteredMedia = media.filter(item =>
    item.title.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
    item.alt_text.toLowerCase().includes(debouncedSearchTerm.toLowerCase())
  );

  // Only show images
  const imageMedia = filteredMedia.filter(item => item.mime_type.startsWith('image/'));

  // Load more media
  const loadMoreMedia = useCallback(async () => {
    if (loadingMore || !hasMore) {
      console.log('Skipping load more:', { loadingMore, hasMore });
      return;
    }
    
    console.log('Starting to load more media, page:', currentPage + 1);
    setLoadingMore(true);
    try {
      const nextPage = currentPage + 1;
      const response = await fetch(`/api/media?page=${nextPage}&per_page=20`);
      const data = await response.json();
      
      if (data.error) {
        throw new Error(data.error);
      }
      
      console.log('Loaded media:', data.media.length, 'items');
      setMedia(prevMedia => [...prevMedia, ...data.media]);
      setCurrentPage(nextPage);
      setHasMore(data.media.length >= 20);
      
      // Update total media count if we got it from the response
      if (data.totalMedia) {
        setTotalMedia(data.totalMedia);
      }
    } catch (error) {
      console.error('Error loading more media:', error);
    } finally {
      setLoadingMore(false);
    }
  }, [currentPage, loadingMore, hasMore]);

  // Intersection Observer for auto loading
  useEffect(() => {
    if (debouncedSearchTerm || !hasMore) return; // Don't auto-load during search or when no more content

    const observer = new IntersectionObserver(
      (entries) => {
        const target = entries[0];
        if (target.isIntersecting && hasMore && !loadingMore) {
          console.log('Loading more media...'); // Debug log
          loadMoreMedia();
        }
      },
      {
        threshold: 0.1,
        rootMargin: '100px',
      }
    );

    // Use setTimeout to ensure DOM is ready
    const timeoutId = setTimeout(() => {
      const sentinel = document.getElementById('load-more-sentinel');
      if (sentinel) {
        console.log('Sentinel found, observing...'); // Debug log
        observer.observe(sentinel);
      } else {
        console.log('Sentinel not found'); // Debug log
      }
    }, 100);

    return () => {
      clearTimeout(timeoutId);
      const sentinel = document.getElementById('load-more-sentinel');
      if (sentinel) {
        observer.unobserve(sentinel);
      }
    };
  }, [hasMore, loadingMore, debouncedSearchTerm, loadMoreMedia]);

  return (
    <>
      {/* Search */}
      <div className="mb-8">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search media..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Results Count */}
      <div className="text-sm text-muted-foreground mb-6">
        {loading ? (
          <Skeleton className="h-4 w-48" />
        ) : (
          `Showing ${filteredMedia.length} of ${totalMedia || media.length} media items`
        )}
      </div>

      {/* Images Section */}
      {loading ? (
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <ImageIcon className="w-5 h-5" />
            Images
          </h2>
          <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
            {Array.from({ length: 8 }).map((_, index) => (
              <div key={index} className="break-inside-avoid">
                <div className="border rounded-lg overflow-hidden">
                  <Skeleton className="w-full h-48" />
                  <div className="p-3">
                    <Skeleton className="h-4 w-full mb-2" />
                    <Skeleton className="h-3 w-20" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : imageMedia.length > 0 ? (
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <ImageIcon className="w-5 h-5" />
            Images ({imageMedia.length})
          </h2>
          <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
            {imageMedia.map((item) => (
              <div key={item.id} className="break-inside-avoid">
                <div className="border rounded-lg overflow-hidden hover:border-primary/50 transition-all duration-200 group">
                  <div className="relative w-full overflow-hidden">
                    <Image
                      src={item.source_url}
                      alt={item.alt_text || item.title}
                      width={400}
                      height={300}
                      className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-300"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, (max-width: 1536px) 33vw, 25vw"
                    />
                  </div>
                  <div className="p-3">
                    <h3 className="font-medium text-sm line-clamp-2 mb-2">
                      {item.title}
                    </h3>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Calendar className="w-3 h-3" />
                      <span>{new Date(item.date).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}


      {/* Auto Load More Sentinel */}
      {!loading && hasMore && !debouncedSearchTerm && (
        <div id="load-more-sentinel" className="h-20 flex items-center justify-center">
          {loadingMore ? (
            <div className="flex items-center gap-2 text-muted-foreground">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Loading more media...</span>
            </div>
          ) : (
            <Button 
              onClick={loadMoreMedia}
              variant="outline"
              className="min-w-32"
            >
              Load More
            </Button>
          )}
        </div>
      )}

      {/* End of Content */}
      {!loading && !hasMore && !debouncedSearchTerm && (
        <div className="text-center py-8 text-muted-foreground">
          <p>You&apos;ve reached the end of the media gallery.</p>
        </div>
      )}

      {/* No Results */}
      {!loading && filteredMedia.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          <p className="text-lg font-semibold mb-2">No media found.</p>
          <p>Try adjusting your search term.</p>
        </div>
      )}
    </>
  );
}
