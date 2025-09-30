'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Search, FileText, Calendar, ExternalLink } from 'lucide-react';
import Link from 'next/link';

interface Page {
  id: number;
  title: string;
  excerpt: string;
  slug: string;
  date: string;
  modified: string;
  link: string;
}

interface PagesClientProps {
  initialPages: Page[];
}

export function PagesClient({ initialPages }: PagesClientProps) {
  const [pages] = useState<Page[]>(initialPages);
  const [searchTerm, setSearchTerm] = useState('');

  // Filter pages based on search term
  const filteredPages = pages.filter(page =>
    page.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    page.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      {/* Search */}
      <div className="mb-8">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search pages..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Results Count */}
      <div className="text-sm text-muted-foreground mb-6">
        Showing {filteredPages.length} of {pages.length} pages
      </div>

      {/* Pages List */}
      <div className="space-y-4">
        {filteredPages.map((page) => (
          <div key={page.id} className="border rounded-lg p-6 hover:border-primary/50 hover:bg-primary/5 transition-all duration-200 group">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <FileText className="w-4 h-4 text-primary" />
                  <Link href={`/page/${page.slug}`}>
                    <h3 className="text-lg font-semibold group-hover:text-primary transition-colors cursor-pointer hover:underline">
                      {page.title}
                    </h3>
                  </Link>
                </div>
                
                {page.excerpt && (
                  <p className="text-muted-foreground mb-3 line-clamp-2">
                    {page.excerpt}
                  </p>
                )}
                
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    <span>Created: {new Date(page.date).toLocaleDateString()}</span>
                  </div>
                  {page.modified !== page.date && (
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>Updated: {new Date(page.modified).toLocaleDateString()}</span>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="flex items-center gap-2 ml-4">
                <Link 
                  href={`/page/${page.slug}`}
                  className="text-sm text-primary hover:underline"
                >
                  View Page
                </Link>
                <a 
                  href={page.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* No Results */}
      {filteredPages.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          <p className="text-lg font-semibold mb-2">No pages found.</p>
          <p>Try adjusting your search term.</p>
        </div>
      )}
    </>
  );
}
