import { Sparkles, History, Moon, Sun } from 'lucide-react';
import { Button } from './ui/button';
import { useEffect, useState } from 'react';
import { SiCaffeine } from 'react-icons/si';

type ViewMode = 'generate' | 'history';

interface LayoutProps {
  children: React.ReactNode;
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
}

export function Layout({ children, viewMode, onViewModeChange }: LayoutProps) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const isDark = document.documentElement.classList.contains('dark');
    setTheme(isDark ? 'dark' : 'light');
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.documentElement.classList.toggle('dark');
  };

  const currentYear = new Date().getFullYear();
  const appIdentifier = encodeURIComponent(window.location.hostname || 'ai-studio');

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src="/assets/generated/app-icon.dim_512x512.png" 
              alt="AI Studio" 
              className="h-10 w-10 rounded-lg shadow-md"
            />
            <div>
              <h1 className="text-xl font-display font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                AI SDS STUDIO
              </h1>
              <p className="text-xs text-muted-foreground">Create Amazing Content</p>
            </div>
          </div>

          <nav className="flex items-center gap-2">
            <Button
              variant={viewMode === 'generate' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => onViewModeChange('generate')}
              className="gap-2"
            >
              <Sparkles className="h-4 w-4" />
              <span className="hidden sm:inline">Generate</span>
            </Button>
            <Button
              variant={viewMode === 'history' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => onViewModeChange('history')}
              className="gap-2"
            >
              <History className="h-4 w-4" />
              <span className="hidden sm:inline">History</span>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="ml-2"
            >
              {theme === 'light' ? (
                <Moon className="h-5 w-5" />
              ) : (
                <Sun className="h-5 w-5" />
              )}
            </Button>
          </nav>
        </div>
      </header>

      {/* Hero Banner */}
      {viewMode === 'generate' && (
        <div className="w-full border-b border-border/40">
          <div className="container py-8">
            <div className="relative overflow-hidden rounded-2xl">
              <img
                src="/assets/generated/hero-banner.dim_1200x400.png"
                alt="AI Studio Banner"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20" />
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 container py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-border/40 bg-muted/30">
        <div className="container py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p>© {currentYear} AI Studio. All rights reserved.</p>
            <p className="flex items-center gap-1.5">
              Built with <SiCaffeine className="h-4 w-4 text-primary" /> using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-foreground hover:text-primary transition-colors"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
