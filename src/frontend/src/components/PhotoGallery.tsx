import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Download } from 'lucide-react';
import { Badge } from './ui/badge';

interface PhotoItem {
  id: string;
  url: string;
  prompt: string;
  width: number;
  height: number;
  createdAt: number;
}

interface PhotoGalleryProps {
  photos: PhotoItem[];
}

export function PhotoGallery({ photos }: PhotoGalleryProps) {
  if (photos.length === 0) {
    return (
      <Card className="border-dashed">
        <CardContent className="flex flex-col items-center justify-center py-12 text-center">
          <p className="text-muted-foreground">No photos generated yet</p>
          <p className="text-sm text-muted-foreground mt-1">
            Create your first photo using the generator above
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-display font-semibold">Generated Photos</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {photos.map((photo) => (
          <Card key={photo.id} className="overflow-hidden group hover:shadow-glow-sm transition-all">
            <div className="aspect-square relative overflow-hidden bg-muted">
              <img
                src={photo.url}
                alt={photo.prompt}
                className="w-full h-full object-cover transition-transform group-hover:scale-105"
              />
            </div>
            <CardContent className="p-4 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm line-clamp-2 flex-1">{photo.prompt}</p>
                <Badge variant="secondary" className="shrink-0">
                  {photo.width}x{photo.height}
                </Badge>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="w-full gap-2"
                onClick={() => {
                  const link = document.createElement('a');
                  link.href = photo.url;
                  link.download = `photo-${photo.id}.png`;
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
