import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { PenTool, FileText, Users, Tag, Hash, Image as ImageIcon, Zap, Palette, Code } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
export default function Home() {
  return (
    <div className="min-h-screen">
      <Header currentPage="home" />

      {/* Hero Section */}
      <section className="relative fade-in">
        {/* Grid Pattern Background - Full Width */}
        <div className="absolute inset-0 w-full">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#e5e7eb" strokeWidth="0.5" strokeOpacity="0.1"/>
              </pattern>
              <linearGradient id="gridGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" style={{stopColor: 'white', stopOpacity: 1}} />
                <stop offset="100%" style={{stopColor: 'white', stopOpacity: 0.2}} />
              </linearGradient>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" mask="url(#gridMask)" />
            <mask id="gridMask">
              <rect width="100%" height="100%" fill="url(#gridGradient)" />
            </mask>
          </svg>
        </div>
        
        <div className="max-w-4xl mx-auto px-4 py-6 relative z-10">
          <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight text-foreground">
            next-wordpress
          </h1>
          
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-3xl">
            A modern Next.js starter template that seamlessly integrates with WordPress REST API. 
            Perfect for building headless WordPress applications with TypeScript and shadcn/ui.
          </p>
          
          <div className="flex flex-wrap gap-4 mb-8">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full border-2 border-blue-500 bg-transparent"></div>
              <span className="text-sm text-muted-foreground">TypeScript Ready</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full border-2 border-green-500 bg-transparent"></div>
              <span className="text-sm text-muted-foreground">Responsive Design</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full border-2 border-purple-500 bg-transparent"></div>
              <span className="text-sm text-muted-foreground">Dark Mode</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full border-2 border-orange-500 bg-transparent"></div>
              <span className="text-sm text-muted-foreground">API Integration</span>
            </div>
          </div>
          
          <div className="flex items-center gap-3 mb-6">
        <Image
              src="/wordpress.svg"
              alt="WordPress"
              width={32}
              height={32}
              className="w-8 h-8"
            />
            <Image
              src="/nextjs_icon_dark.svg"
              alt="Next.js"
              width={32}
              height={32}
              className="w-8 h-8"
            />

          </div>
          
          <div className="mb-6">
            <a href="https://www.producthunt.com/products/headless-wordpress-nextjs-starter?embed=true&utm_source=badge-featured&utm_medium=badge&utm_source=badge-headless&#0045;wordpress&#0045;nextjs&#0045;starter" target="_blank">
              <img src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1021615&theme=light&t=1759311027310" alt="Headless&#0032;Wordpress&#0032;NextJS&#0032;Starter - WordPress&#0032;content&#0044;&#0032;Next&#0046;js&#0032;speed | Product Hunt" style={{width: '200px', height: '43px'}} width="200" height="43" />
            </a>
          </div>
          </div>
        </div>
      </section>

      
      {/* Feature Cards Grid */}
      <section className="max-w-4xl mx-auto px-4 py-6 slide-in-left">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-4">Explore Content</h2>
          <p className="text-muted-foreground">
            Browse through all the content from your WordPress site with our intuitive interface.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Link href="/posts">
            <Card className="h-full hover:shadow-lg transition-all duration-300 cursor-pointer group relative overflow-hidden animate-in">
              {/* Grid Pattern Background */}
              <div className="absolute inset-0">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="grid-posts" width="30" height="30" patternUnits="userSpaceOnUse">
                      <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e5e7eb" strokeWidth="0.3" strokeOpacity="0.08"/>
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid-posts)" />
                </svg>
              </div>
              <CardHeader className="relative z-10">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <PenTool className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Posts</CardTitle>
                <CardDescription>
                  Browse all posts from your WordPress site with pagination, search, and filtering.
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link href="/authors">
            <Card className="h-full hover:shadow-lg transition-all duration-300 cursor-pointer group relative overflow-hidden animate-in-delay">
              {/* Grid Pattern Background */}
              <div className="absolute inset-0">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="grid-authors" width="30" height="30" patternUnits="userSpaceOnUse">
                      <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e5e7eb" strokeWidth="0.3" strokeOpacity="0.08"/>
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid-authors)" />
                </svg>
              </div>
              <CardHeader className="relative z-10">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Authors</CardTitle>
                <CardDescription>
                  Discover all authors and their contributions to your WordPress site.
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link href="/categories">
            <Card className="h-full hover:shadow-lg transition-all duration-300 cursor-pointer group relative overflow-hidden">
              {/* Grid Pattern Background */}
              <div className="absolute inset-0">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="grid-categories" width="30" height="30" patternUnits="userSpaceOnUse">
                      <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e5e7eb" strokeWidth="0.3" strokeOpacity="0.08"/>
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid-categories)" />
                </svg>
              </div>
              <CardHeader className="relative z-10">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Hash className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Categories</CardTitle>
                <CardDescription>
                  Organize and browse content by categories with post counts and descriptions.
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link href="/tags">
            <Card className="h-full hover:shadow-lg transition-all duration-300 cursor-pointer group relative overflow-hidden">
              {/* Grid Pattern Background */}
              <div className="absolute inset-0">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="grid-tags" width="30" height="30" patternUnits="userSpaceOnUse">
                      <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e5e7eb" strokeWidth="0.3" strokeOpacity="0.08"/>
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid-tags)" />
                </svg>
              </div>
              <CardHeader className="relative z-10">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Tag className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Tags</CardTitle>
                <CardDescription>
                  Explore content by tags with usage statistics and easy navigation.
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link href="/media">
            <Card className="h-full hover:shadow-lg transition-all duration-300 cursor-pointer group relative overflow-hidden">
              {/* Grid Pattern Background */}
              <div className="absolute inset-0">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="grid-media" width="30" height="30" patternUnits="userSpaceOnUse">
                      <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e5e7eb" strokeWidth="0.3" strokeOpacity="0.08"/>
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid-media)" />
                </svg>
              </div>
              <CardHeader className="relative z-10">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <ImageIcon className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Media</CardTitle>
                <CardDescription>
                  Browse images and media files with infinite loading and masonry layout.
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link href="/pages">
            <Card className="h-full hover:shadow-lg transition-all duration-300 cursor-pointer group relative overflow-hidden">
              {/* Grid Pattern Background */}
              <div className="absolute inset-0">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="grid-pages" width="30" height="30" patternUnits="userSpaceOnUse">
                      <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e5e7eb" strokeWidth="0.3" strokeOpacity="0.08"/>
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid-pages)" />
                </svg>
              </div>
              <CardHeader className="relative z-10">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <FileText className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Pages</CardTitle>
                <CardDescription>
                  View all static pages from your WordPress site with hierarchical structure.
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="max-w-4xl mx-auto px-4 py-6 slide-in-right">
        <Card className="relative overflow-hidden bg-card">
          {/* Grid Pattern Background */}
          <div className="absolute inset-0">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid-cta" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e5e7eb" strokeWidth="0.3" strokeOpacity="0.08"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid-cta)" />
            </svg>
          </div>
          
          <CardContent className="p-12 text-center">
            <div className="relative z-10">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 bg-primary rounded-3xl flex items-center justify-center shadow-lg">
                  <Zap className="w-10 h-10 text-primary-foreground" />
                </div>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
                Ready to Get Started?
              </h2>
              
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
                Start building your next WordPress application with our modern Next.js starter template. 
                Get up and running in minutes with TypeScript, shadcn/ui, and all the tools you need.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <a href="https://github.com/sh00von/next-wordpress-starter" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="group px-8 py-3 text-lg">
                    <Code className="mr-2 h-5 w-5" />
                    View on GitHub
                  </Button>
                </a>
                <a href="https://shovon.site" target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" size="lg" className="group px-8 py-3 text-lg">
                    <Palette className="mr-2 h-5 w-5" />
                    Visit Portfolio
                  </Button>
                </a>
              </div>
              
              <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
                <span>Free to use</span>
                <span>MIT License</span>
                <span>Active community</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      <Footer />

    </div>
  );
}