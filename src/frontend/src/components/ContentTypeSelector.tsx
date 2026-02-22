import { Image, Palette, Youtube, Video } from 'lucide-react';
import { Card } from './ui/card';
import { cn } from '@/lib/utils';

export type ContentType = 'photo' | 'logo' | 'thumbnail' | 'video';

interface ContentTypeSelectorProps {
  selectedType: ContentType;
  onTypeChange: (type: ContentType) => void;
}

const contentTypes = [
  {
    id: 'photo' as ContentType,
    label: 'Photo',
    description: 'Generate stunning photos',
    icon: Image,
    gradient: 'from-primary to-accent'
  },
  {
    id: 'logo' as ContentType,
    label: 'Logo',
    description: 'Create unique logos',
    icon: Palette,
    gradient: 'from-secondary to-primary'
  },
  {
    id: 'thumbnail' as ContentType,
    label: 'YouTube Thumbnail',
    description: 'Design eye-catching thumbnails',
    icon: Youtube,
    gradient: 'from-accent to-secondary'
  },
  {
    id: 'video' as ContentType,
    label: 'Video',
    description: 'Generate video content',
    icon: Video,
    gradient: 'from-primary to-secondary'
  }
];

export function ContentTypeSelector({ selectedType, onTypeChange }: ContentTypeSelectorProps) {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-display font-bold mb-2">Choose Content Type</h2>
        <p className="text-muted-foreground">Select what you want to create with AI</p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {contentTypes.map((type) => {
          const Icon = type.icon;
          const isSelected = selectedType === type.id;
          
          return (
            <Card
              key={type.id}
              className={cn(
                'relative overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-glow-sm',
                isSelected && 'ring-2 ring-primary shadow-glow-md'
              )}
              onClick={() => onTypeChange(type.id)}
            >
              <div className="p-6 space-y-3">
                <div className={cn(
                  'w-12 h-12 rounded-xl bg-gradient-to-br flex items-center justify-center',
                  type.gradient
                )}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-lg">{type.label}</h3>
                  <p className="text-sm text-muted-foreground">{type.description}</p>
                </div>
              </div>
              {isSelected && (
                <div className="absolute top-2 right-2 w-3 h-3 rounded-full bg-primary animate-pulse" />
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}
