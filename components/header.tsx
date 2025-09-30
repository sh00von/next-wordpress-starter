'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/theme-toggle';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

interface HeaderProps {
  showNavigation?: boolean;
  currentPage?: string;
}

export function Header({ showNavigation = true, currentPage }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const router = useRouter();

  const handlePostsClick = () => {
    // Force navigation to /posts without any query parameters
    router.push('/posts');
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="border-b">
      <div className="max-w-4xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <span className="text-lg font-semibold">next-wordpress</span>
            </Link>
          </div>
          
          {showNavigation && (
            <>
              {/* Desktop Navigation */}
              <div className="hidden sm:flex items-center gap-4">
                <nav className="flex items-center gap-4">
                  <button 
                    onClick={handlePostsClick}
                    className={`text-sm hover:text-muted-foreground transition-colors ${
                      currentPage === 'posts' ? 'text-primary' : ''
                    }`}
                  >
                    Posts
                  </button>
                  <Link 
                    href="/authors" 
                    className={`text-sm hover:text-muted-foreground transition-colors ${
                      currentPage === 'authors' ? 'text-primary' : ''
                    }`}
                  >
                    Authors
                  </Link>
                  <Link 
                    href="/categories" 
                    className={`text-sm hover:text-muted-foreground transition-colors ${
                      currentPage === 'categories' ? 'text-primary' : ''
                    }`}
                  >
                    Categories
                  </Link>
                  <Link 
                    href="/tags" 
                    className={`text-sm hover:text-muted-foreground transition-colors ${
                      currentPage === 'tags' ? 'text-primary' : ''
                    }`}
                  >
                    Tags
                  </Link>
                  <Link 
                    href="/media" 
                    className={`text-sm hover:text-muted-foreground transition-colors ${
                      currentPage === 'media' ? 'text-primary' : ''
                    }`}
                  >
                    Media
                  </Link>
                </nav>
                
                <div className="flex items-center gap-3">
                  <ThemeToggle />
                </div>
              </div>
              
              {/* Mobile Menu Button */}
              <div className="flex sm:hidden items-center gap-2">
                <ThemeToggle />
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                  {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
                </Button>
              </div>
            </>
          )}

          {!showNavigation && (
            <div className="flex items-center gap-3">
              <Link href="/">
                <Button variant="ghost" size="sm">
                  Home
                </Button>
              </Link>
              <ThemeToggle />
            </div>
          )}
        </div>
        
        {/* Mobile Menu */}
        {showNavigation && isMobileMenuOpen && (
          <div className="sm:hidden mt-4 pb-4 border-t pt-4 animate-in">
            <nav className="flex flex-col gap-3">
              <button 
                onClick={handlePostsClick}
                className={`text-sm hover:text-muted-foreground transition-colors py-2 hover:bg-muted/50 rounded-md px-2 -mx-2 text-left ${
                  currentPage === 'posts' ? 'text-primary bg-muted/50' : ''
                }`}
              >
                Posts
              </button>
              <Link 
                href="/authors" 
                className={`text-sm hover:text-muted-foreground transition-colors py-2 hover:bg-muted/50 rounded-md px-2 -mx-2 ${
                  currentPage === 'authors' ? 'text-primary bg-muted/50' : ''
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Authors
              </Link>
              <Link 
                href="/categories" 
                className={`text-sm hover:text-muted-foreground transition-colors py-2 hover:bg-muted/50 rounded-md px-2 -mx-2 ${
                  currentPage === 'categories' ? 'text-primary bg-muted/50' : ''
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Categories
              </Link>
              <Link 
                href="/tags" 
                className={`text-sm hover:text-muted-foreground transition-colors py-2 hover:bg-muted/50 rounded-md px-2 -mx-2 ${
                  currentPage === 'tags' ? 'text-primary bg-muted/50' : ''
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Tags
              </Link>
              <Link 
                href="/media" 
                className={`text-sm hover:text-muted-foreground transition-colors py-2 hover:bg-muted/50 rounded-md px-2 -mx-2 ${
                  currentPage === 'media' ? 'text-primary bg-muted/50' : ''
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Media
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
