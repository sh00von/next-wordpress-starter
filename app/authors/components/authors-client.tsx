'use client';

import { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Search, User } from 'lucide-react';
import Link from 'next/link';

interface Author {
  id: number;
  name: string;
  slug: string;
}

interface AuthorsClientProps {
  initialAuthors: Author[];
}

export function AuthorsClient({ initialAuthors }: AuthorsClientProps) {
  const [authors] = useState<Author[]>(initialAuthors);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);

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

  // Filter authors based on debounced search term
  const filteredAuthors = authors.filter(author =>
    author.name.toLowerCase().includes(debouncedSearchTerm.toLowerCase())
  );

  // Handle search input change
  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
  };

  return (
    <>
      {/* Search */}
      <div className="mb-8">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search authors..."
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
          `Showing ${filteredAuthors.length} of ${authors.length} authors`
        )}
      </div>

      {/* Authors Grid - Compact Layout like Categories */}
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
          filteredAuthors.map((author) => (
            <Link 
              key={author.id} 
              href={`/posts?author=${encodeURIComponent(author.name)}`}
              className="block"
            >
              <Card className="group overflow-hidden border hover:border-primary/50 hover:bg-primary/5 transition-all duration-200 h-full">
                <CardHeader className="pb-1 px-2 pt-2">
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center">
                      <User className="w-2.5 h-2.5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-xs group-hover:text-primary transition-colors line-clamp-1">
                        {author.name}
                      </CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0 px-2 pb-2">
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary" className="text-xs px-1 py-0.5 h-4">
                      Author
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

      {/* No Results */}
      {!loading && filteredAuthors.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          <p className="text-lg font-semibold mb-2">No authors found.</p>
          <p>Try adjusting your search term.</p>
        </div>
      )}
    </>
  );
}
