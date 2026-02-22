import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Download, Loader2 } from 'lucide-react';
import { useThumbnailGeneration } from '@/hooks/useThumbnailGeneration';
import { Badge } from './ui/badge';

export function ThumbnailPreview() {
  const { thumbnails, isLoading } = useThumbnailGeneration();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-accent" />
      </div>
    );
  }

  if (thumbnails.length === 0) {
    return (
      <Card className="border-dashed">
        <CardContent className="flex flex-col items-center justify-center py-12 text-center">
          <p className="text-muted-foreground">No thumbnails generated yet</p>
          <p className="text-sm text-muted-foreground mt-1">
            Create your first thumbnail using the generator above
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-display font-semibold">Generated Thumbnails</h3>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {thumbnails.map((thumbnail) => (
          <Card key={thumbnail.id} className="overflow-hidden group hover:shadow-glow-sm transition-all">
            <div className="aspect-video relative overflow-hidden bg-muted">
              <img
                src={thumbnail.url}
                alt={thumbnail.prompt}
                className="w-full h-full object-cover transition-transform group-hover:scale-105"
              />
            </div>
            <CardContent className="p-4 space-y-3">
              <div className="space-y-2">
                <p className="text-sm line-clamp-2">{thumbnail.prompt}</p>
                {thumbnail.headline && (
                  <p className="text-xs text-muted-foreground">
                    <strong>Headline:</strong> {thumbnail.headline}
                  </p>
                )}
              </div>
              <div className="flex items-center justify-between">
                <Badge variant="secondary">1280x720</Badge>
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2"
                  onClick={() => {
                    const link = document.createElement('a');
                    link.href = thumbnail.url;
                    link.download = `thumbnail-${thumbnail.id}.jpg`;
                    link.click();
                  }}
                >
                  <Download className="h-4 w-4" />
                  Download
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
