import Image from 'next/image';

export function Footer() {
  return (
    <footer className="border-t">
      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Footer Content */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Left Side - Branding */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <span className="text-base font-semibold">next-wordpress</span>
            </div>
            <p className="text-xs text-muted-foreground">
              Starter template for Headless WordPress with Next.js
            </p>
          </div>

          {/* Right Side - Copyright */}
          <div className="flex items-center">
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()}. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
