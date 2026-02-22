import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Download, Trash2, Image, Palette, Youtube, Video } from 'lucide-react';
import { ContentItem } from '@/hooks/useContentHistory';

interface ContentCardProps {
  content: ContentItem;
  onDelete: () => void;
}

const typeIcons = {
  photo: Image,
  logo: Palette,
  thumbnail: Youtube,
  video: Video
};

const typeColors = {
  photo: 'bg-primary/10 text-primary',
  logo: 'bg-secondary/10 text-secondary',
  thumbnail: 'bg-accent/10 text-accent',
  video: 'bg-primary/10 text-primary'
};

export function ContentCard({ content, onDelete }: ContentCardProps) {
  const Icon = typeIcons[content.type];
  const isVideo = content.type === 'video';

  return (
    <Card className="overflow-hidden group hover:shadow-glow-sm transition-all">
      <div className={`aspect-${isVideo ? 'video' : 'square'} relative overflow-hidden bg-muted`}>
        {isVideo ? (
          <video
            src={content.url}
            className="w-full h-full object-cover"
            preload="metadata"
          />
        ) : (
          <img
            src={content.url}
            alt={content.prompt}
            className="w-full h-full object-cover transition-transform group-hover:scale-105"
          />
        )}
        <div className="absolute top-2 left-2">
          <Badge className={typeColors[content.type]}>
            <Icon className="h-3 w-3 mr-1" />
            {content.type}
          </Badge>
        </div>
      </div>
      <CardContent className="p-4 space-y-3">
        <p className="text-sm line-clamp-2">{content.prompt}</p>
        <div className="text-xs text-muted-foreground">
          {new Date(content.createdAt).toLocaleDateString()}
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            className="flex-1 gap-2"
            onClick={() => {
              const link = document.createElement('a');
              link.href = content.url;
              link.download = `${content.type}-${content.id}.${isVideo ? 'mp4' : 'png'}`;
              link.click();
            }}
          >
            <Download className="h-4 w-4" />
            Download
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={onDelete}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
