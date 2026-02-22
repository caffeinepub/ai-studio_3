import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Download, Loader2 } from 'lucide-react';
import { useVideoGeneration } from '@/hooks/useVideoGeneration';
import { Badge } from './ui/badge';

export function VideoPlayer() {
  const { videos, isLoading } = useVideoGeneration();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (videos.length === 0) {
    return (
      <Card className="border-dashed">
        <CardContent className="flex flex-col items-center justify-center py-12 text-center">
          <p className="text-muted-foreground">No videos generated yet</p>
          <p className="text-sm text-muted-foreground mt-1">
            Create your first video using the generator above
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-display font-semibold">Generated Videos</h3>
      <div className="grid grid-cols-1 gap-4">
        {videos.map((video) => (
          <Card key={video.id} className="overflow-hidden hover:shadow-glow-sm transition-all">
            <div className="aspect-video relative overflow-hidden bg-black">
              <video
                src={video.url}
                controls
                className="w-full h-full"
                preload="metadata"
              >
                Your browser does not support the video tag.
              </video>
            </div>
            <CardContent className="p-4 space-y-3">
              <p className="text-sm line-clamp-2">{video.prompt}</p>
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">{video.duration}s</Badge>
                  <Badge variant="outline">{video.width}x{video.height}</Badge>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2"
                  onClick={() => {
                    const link = document.createElement('a');
                    link.href = video.url;
                    link.download = `video-${video.id}.mp4`;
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
