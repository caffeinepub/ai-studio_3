import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Download, Loader2 } from 'lucide-react';
import { useLogoGeneration } from '@/hooks/useLogoGeneration';
import { Badge } from './ui/badge';

export function LogoPreview() {
  const { logos, isLoading } = useLogoGeneration();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-secondary" />
      </div>
    );
  }

  if (logos.length === 0) {
    return (
      <Card className="border-dashed">
        <CardContent className="flex flex-col items-center justify-center py-12 text-center">
          <p className="text-muted-foreground">No logos generated yet</p>
          <p className="text-sm text-muted-foreground mt-1">
            Create your first logo using the generator above
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-display font-semibold">Generated Logos</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {logos.map((logo) => (
          <Card key={logo.id} className="overflow-hidden group hover:shadow-glow-sm transition-all">
            <div className="aspect-square relative overflow-hidden" style={{
              backgroundImage: 'repeating-conic-gradient(oklch(var(--muted)) 0% 25%, transparent 0% 50%) 50% / 20px 20px'
            }}>
              <img
                src={logo.url}
                alt={logo.prompt}
                className="w-full h-full object-contain p-8 transition-transform group-hover:scale-105"
              />
            </div>
            <CardContent className="p-4 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm line-clamp-2 flex-1">{logo.prompt}</p>
                <Badge variant="outline" className="shrink-0">
                  {logo.style}
                </Badge>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span>{logo.width}x{logo.height}</span>
                {logo.transparent && <Badge variant="secondary" className="text-xs">Transparent</Badge>}
              </div>
              <Button
                variant="outline"
                size="sm"
                className="w-full gap-2"
                onClick={() => {
                  const link = document.createElement('a');
                  link.href = logo.url;
                  link.download = `logo-${logo.id}.png`;
                  link.click();
                }}
              >
                <Download className="h-4 w-4" />
                Download
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
