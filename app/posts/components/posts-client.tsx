'use client';

import { useState, useEffect, useCallback } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Card, CardDescription, CardTitle } from '@/components/ui/card';
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination';
import { Search, SortAsc, SortDesc, User, Tag } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Skeleton } from '@/components/ui/skeleton';

interface Post {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  categories: string[];
  tags: string[];
  featuredImage?: string;
  slug: string;
}

interface Category {
  id: number;
  name: string;
  slug: string;
}

interface PostsClientProps {
  initialPosts: Post[];
  initialCategories: Category[];
  initialPagination: {
    currentPage: number;
    totalPages: number;
    totalPosts: number;
    perPage: number;
  };
}

export function PostsClient({ initialPosts, initialCategories, initialPagination }: PostsClientProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(searchParams.get('search') || '');
  const [authorFilter, setAuthorFilter] = useState(searchParams.get('author') || '');
  const [categoryFilter, setCategoryFilter] = useState(searchParams.get('category') || '');
  const [tagFilter, setTagFilter] = useState(searchParams.get('tag') || '');
  const [sortBy, setSortBy] = useState<'date' | 'title'>((searchParams.get('sort_by') as 'date' | 'title') || 'date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>((searchParams.get('sort_order') as 'asc' | 'desc') || 'desc');
  const [currentPage, setCurrentPage] = useState(initialPagination.currentPage);
  const [totalPages, setTotalPages] = useState(initialPagination.totalPages);
  const [totalPosts, setTotalPosts] = useState(initialPagination.totalPosts);
  const postsPerPage = initialPagination.perPage;

  // Update URL with current filters and page
  const updateURL = useCallback((page: number, search: string, author: string, category: string, tag: string, sort: string, order: string) => {
    const params = new URLSearchParams();
    
    if (page > 1) params.set('page', page.toString());
    if (search) params.set('search', search);
    if (author) params.set('author', author);
    if (category) params.set('category', category);
    if (tag) params.set('tag', tag);
    if (sort !== 'date') params.set('sort_by', sort);
    if (order !== 'desc') params.set('sort_order', order);
    
    const queryString = params.toString();
    const newURL = queryString ? `${pathname}?${queryString}` : pathname;
    
    router.push(newURL, { scroll: false });
  }, [router, pathname]);

  // Fetch posts from API with current filters and pagination
  const fetchPosts = useCallback(async (page: number) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        per_page: postsPerPage.toString(),
        sort_by: sortBy,
        sort_order: sortOrder,
      });

      if (debouncedSearchTerm) {
        params.append('search', debouncedSearchTerm);
      }
      if (authorFilter) {
        params.append('author', authorFilter);
      }
      if (categoryFilter) {
        params.append('category', categoryFilter);
      }
      if (tagFilter) {
        params.append('tag', tagFilter);
      }

      const response = await fetch(`/api/posts?${params.toString()}`);
      const data = await response.json();

      if (data.error) {
        throw new Error(data.error);
      }

      setPosts(data.posts);
      setTotalPages(data.pagination.totalPages);
      setTotalPosts(data.pagination.totalPosts);
    } catch (error) {
      console.error('Error fetching posts:', error);
    } finally {
      setLoading(false);
    }
  }, [debouncedSearchTerm, authorFilter, categoryFilter, tagFilter, sortBy, sortOrder, postsPerPage]);

  // Track if this is the initial render
  const [isInitialRender, setIsInitialRender] = useState(true);

  // Debounce search term
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Update URL when debounced search term changes
  useEffect(() => {
    if (!isInitialRender) {
      updateURL(currentPage, debouncedSearchTerm, authorFilter, categoryFilter, tagFilter, sortBy, sortOrder);
    }
  }, [debouncedSearchTerm, isInitialRender, updateURL, currentPage, authorFilter, categoryFilter, tagFilter, sortBy, sortOrder]);

  // Listen for URL changes and reset filters when navigating to /posts without query params
  useEffect(() => {
    const currentSearchParams = new URLSearchParams(window.location.search);
    const hasQueryParams = currentSearchParams.toString().length > 0;
    
    // If we're on /posts without query params, reset all filters
    if (!hasQueryParams && (searchTerm || authorFilter || categoryFilter || tagFilter || currentPage > 1)) {
      setSearchTerm('');
      setDebouncedSearchTerm('');
      setAuthorFilter('');
      setCategoryFilter('');
      setTagFilter('');
      setCurrentPage(1);
      setSortBy('date');
      setSortOrder('desc');
      
      // Fetch fresh posts without filters
      fetchPosts(1);
    }
  }, [pathname, searchParams, fetchPosts, authorFilter, categoryFilter, currentPage, searchTerm, tagFilter]);

  // Load posts when filters or page changes (skip initial load)
  useEffect(() => {
    // Skip only the very first render since we already have data from server
    if (isInitialRender) {
      setIsInitialRender(false);
      return;
    }
    
    // For all subsequent changes, fetch posts
    fetchPosts(currentPage);
  }, [currentPage, debouncedSearchTerm, authorFilter, categoryFilter, tagFilter, sortBy, sortOrder, fetchPosts, isInitialRender]);

  const handlePageChange = (page: number) => {
    setLoading(true); // Show loading immediately
    setCurrentPage(page);
    updateURL(page, searchTerm, authorFilter, categoryFilter, tagFilter, sortBy, sortOrder);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Search and Filters */}
      <div className="mb-8 space-y-4">
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search posts..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1); // Reset to first page when search changes
              }}
              className="pl-10"
            />
          </div>


          {/* Sort */}
          <div className="flex gap-2">
            <Select value={sortBy} onValueChange={(value: 'date' | 'title') => {
              setLoading(true); // Show loading immediately
              setSortBy(value);
              updateURL(currentPage, searchTerm, authorFilter, categoryFilter, tagFilter, value, sortOrder);
            }}>
              <SelectTrigger className="w-full sm:w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="date">Date</SelectItem>
                <SelectItem value="title">Title</SelectItem>
              </SelectContent>
            </Select>
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setLoading(true); // Show loading immediately
                const newOrder = sortOrder === 'asc' ? 'desc' : 'asc';
                setSortOrder(newOrder);
                updateURL(currentPage, searchTerm, authorFilter, categoryFilter, tagFilter, sortBy, newOrder);
              }}
              className="px-3"
            >
              {sortOrder === 'asc' ? <SortAsc className="w-4 h-4" /> : <SortDesc className="w-4 h-4" />}
            </Button>
          </div>
        </div>

        {/* Results Count and Filters */}
        <div className="flex items-center justify-between">
          {loading ? (
            <Skeleton className="h-4 w-48" />
          ) : (
        <div className="text-sm text-muted-foreground">
              Showing {posts.length} of {totalPosts} posts
            </div>
          )}
          <div className="flex items-center gap-2">
            {authorFilter && (
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="text-xs">
                  Author: {authorFilter}
                </Badge>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setLoading(true); // Show loading immediately
                    setAuthorFilter('');
                    setCurrentPage(1);
                    updateURL(1, searchTerm, '', categoryFilter, tagFilter, sortBy, sortOrder);
                  }}
                  className="text-xs h-6 px-2"
                >
                  Clear
                </Button>
              </div>
            )}
            {categoryFilter && (
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="text-xs">
                  Category: {categoryFilter}
                </Badge>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setLoading(true); // Show loading immediately
                    setCategoryFilter('');
                    setCurrentPage(1);
                    updateURL(1, searchTerm, authorFilter, '', tagFilter, sortBy, sortOrder);
                  }}
                  className="text-xs h-6 px-2"
                >
                  Clear
                </Button>
              </div>
            )}
            {tagFilter && (
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="text-xs">
                  Tag: {tagFilter}
                </Badge>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setLoading(true); // Show loading immediately
                    setTagFilter('');
                    setCurrentPage(1);
                    updateURL(1, searchTerm, authorFilter, categoryFilter, '', sortBy, sortOrder);
                  }}
                  className="text-xs h-6 px-2"
                >
                  Clear
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

       {/* Posts Grid - Two Column Layout */}
       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
         {loading ? (
           // Loading skeleton for posts
           Array.from({ length: 6 }).map((_, index) => (
             <Card key={index} className="overflow-hidden border bg-card/50 backdrop-blur-sm p-0 min-h-48 sm:min-h-40">
               <div className="flex flex-col sm:flex-row h-full">
                 {/* Image Skeleton */}
                 <div className="relative sm:w-48 sm:flex-shrink-0 h-40 sm:h-full overflow-hidden">
                   <Skeleton className="w-full h-full" />
                 </div>
                 
                 {/* Content Skeleton */}
                 <div className="flex-1 p-3 sm:p-4 flex flex-col justify-between min-h-0">
                   <div className="flex-1 min-h-0">
                     {/* Title Skeleton */}
                     <Skeleton className="h-5 w-full mb-2" />
                     <Skeleton className="h-4 w-3/4 mb-2" />
                     
                     {/* Excerpt Skeleton */}
                     <Skeleton className="h-3 w-full mb-1" />
                     <Skeleton className="h-3 w-2/3 mb-2" />
                   </div>
                   
                   {/* Bottom Section Skeleton */}
                   <div className="space-y-1 mt-auto">
                     {/* Author Skeleton */}
                     <div className="flex items-center gap-2">
                       <Skeleton className="w-5 h-5 rounded-full" />
                       <Skeleton className="h-3 w-20" />
                     </div>
                     
                     {/* Tags Skeleton */}
                     <div className="flex gap-1">
                       <Skeleton className="h-5 w-16" />
                       <Skeleton className="h-5 w-12" />
                     </div>
                   </div>
                 </div>
               </div>
             </Card>
           ))
         ) : (
           posts.map((post, index) => (
           <Card key={post.id} className="group overflow-hidden border hover:border-primary/50 transition-all duration-300 cursor-pointer bg-card/50 backdrop-blur-sm p-0 min-h-48 sm:min-h-40">
             <Link href={`/post/${post.slug}`} className="block h-full">
               <div className="flex flex-col sm:flex-row h-full">
                 {/* Image Section - Left Side */}
                {post.featuredImage && (
                   <div className="relative sm:w-48 sm:flex-shrink-0 h-40 sm:h-full overflow-hidden">
                    <Image
                      src={post.featuredImage}
                      alt={post.title}
                      fill
                       className="object-cover group-hover:scale-105 transition-transform duration-500"
                       sizes="(max-width: 640px) 100vw, 192px"
                       priority={index < 4}
                       style={{
                         objectFit: 'cover',
                         objectPosition: 'center'
                       }}
                     />
                     
                     {/* Floating Category Badge */}
                     <div className="absolute top-2 left-2">
                       {post.categories[0] && (
                         <Badge className="bg-primary/90 text-primary-foreground text-xs px-2 py-1">
                           {post.categories[0]}
                         </Badge>
                       )}
                     </div>
                  </div>
                )}
                 
                 {/* Content Section - Right Side */}
                 <div className="flex-1 p-3 sm:p-4 flex flex-col justify-between min-h-0">
                   <div className="flex-1 min-h-0">
                     {/* Title */}
                     <CardTitle className="text-base sm:text-lg font-bold mb-2 line-clamp-2 group-hover:text-primary transition-colors duration-200 leading-tight">
                    {post.title}
                  </CardTitle>
                     
                     {/* Excerpt */}
                     <CardDescription className="text-xs sm:text-sm text-muted-foreground line-clamp-2 mb-2 leading-relaxed">
                    {post.excerpt}
                  </CardDescription>
                </div>
                   
                   {/* Bottom Section */}
                   <div className="space-y-1 mt-auto">
                     {/* Meta Information */}
                     <div className="flex items-center gap-2">
                       <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                         <User className="w-3 h-3 text-primary" />
                  </div>
                       <div className="min-w-0 flex-1">
                         <p className="text-xs font-medium truncate">{post.author}</p>
                  </div>
                </div>
                     
                     {/* Tags */}
                {post.tags.length > 0 && (
                       <div className="flex gap-1">
                         <Badge variant="outline" className="text-xs px-1.5 py-0.5 border-border/30 hover:border-primary/50 transition-colors">
                        <Tag className="w-2 h-2 mr-1" />
                           {post.tags[0]}
                         </Badge>
                         {post.tags.length > 1 && (
                           <Badge variant="outline" className="text-xs px-1.5 py-0.5 border-border/30">
                             +{post.tags.length - 1}
                      </Badge>
                         )}
                  </div>
                )}
                   </div>
                 </div>
               </div>
            </Link>
          </Card>
         ))
         )}
      </div>

      {/* Pagination */}
      {loading ? (
        <div className="flex justify-center">
          <div className="flex items-center gap-2">
            <Skeleton className="h-10 w-20" />
            <Skeleton className="h-10 w-8" />
            <Skeleton className="h-10 w-8" />
            <Skeleton className="h-10 w-8" />
            <Skeleton className="h-10 w-20" />
          </div>
        </div>
      ) : (
        totalPages > 1 && (
          <Pagination className="justify-center">
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious 
            onClick={() => handlePageChange(currentPage - 1)}
                className={currentPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
              />
            </PaginationItem>
            
            {/* First page */}
            {currentPage > 3 && (
              <>
                <PaginationItem>
                  <PaginationLink 
                    onClick={() => handlePageChange(1)}
                    className="cursor-pointer"
                  >
                    1
                  </PaginationLink>
                </PaginationItem>
                {currentPage > 4 && (
                  <PaginationItem>
                    <span className="px-2 text-muted-foreground">...</span>
                  </PaginationItem>
                )}
              </>
            )}
            
            {/* Pages around current page */}
            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter(page => 
                page >= Math.max(1, currentPage - 2) && 
                page <= Math.min(totalPages, currentPage + 2)
              )
              .map((page) => (
                <PaginationItem key={page}>
                  <PaginationLink 
                onClick={() => handlePageChange(page)}
                    isActive={currentPage === page}
                    className="cursor-pointer"
              >
                {page}
                  </PaginationLink>
                </PaginationItem>
              ))}
            
            {/* Last page */}
            {currentPage < totalPages - 2 && (
              <>
                {currentPage < totalPages - 3 && (
                  <PaginationItem>
                    <span className="px-2 text-muted-foreground">...</span>
                  </PaginationItem>
                )}
                <PaginationItem>
                  <PaginationLink 
                    onClick={() => handlePageChange(totalPages)}
                    className="cursor-pointer"
                  >
                    {totalPages}
                  </PaginationLink>
                </PaginationItem>
              </>
            )}
            
            <PaginationItem>
              <PaginationNext 
            onClick={() => handlePageChange(currentPage + 1)}
                className={currentPage === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
        )
      )}
    </>
  );
}
