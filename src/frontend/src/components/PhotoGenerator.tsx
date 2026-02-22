import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Loader2, Sparkles } from 'lucide-react';
import { usePhotoGeneration } from '@/hooks/usePhotoGeneration';
import { useContentHistory } from '@/hooks/useContentHistory';
import { PhotoGallery } from './PhotoGallery';

const dimensionPresets = [
  { label: 'Square (512x512)', width: 512, height: 512 },
  { label: 'Landscape (1920x1080)', width: 1920, height: 1080 },
  { label: 'Portrait (1080x1920)', width: 1080, height: 1920 },
  { label: 'Social Media (1080x1080)', width: 1080, height: 1080 }
];

export function PhotoGenerator() {
  const [prompt, setPrompt] = useState('');
  const [selectedDimension, setSelectedDimension] = useState('512x512');
  const { photos, generatePhoto, isGenerating } = usePhotoGeneration();
  const { addContent } = useContentHistory();

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    const [width, height] = selectedDimension.split('x').map(Number);
    const newPhoto = await generatePhoto(prompt, { width, height });
    
    // Add to content history if generation was successful
    if (newPhoto) {
      addContent({
        id: newPhoto.id,
        type: 'photo',
        url: newPhoto.url,
        prompt: newPhoto.prompt,
        createdAt: newPhoto.createdAt
      });
    }
  };

  return (
    <div className="space-y-6">
      <Card className="border-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-display">
            <Sparkles className="h-5 w-5 text-primary" />
            Photo Generator
          </CardTitle>
          <CardDescription>
            Describe the photo you want to create and let AI bring it to life
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="photo-prompt">Prompt</Label>
            <Textarea
              id="photo-prompt"
              placeholder="A serene mountain landscape at sunset with vibrant colors..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={4}
              className="resize-none"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="photo-dimensions">Dimensions</Label>
            <Select value={selectedDimension} onValueChange={setSelectedDimension}>
              <SelectTrigger id="photo-dimensions">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {dimensionPresets.map((preset) => (
                  <SelectItem key={`${preset.width}x${preset.height}`} value={`${preset.width}x${preset.height}`}>
                    {preset.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Button
            onClick={handleGenerate}
            disabled={!prompt.trim() || isGenerating}
            className="w-full gap-2"
            size="lg"
          >
            {isGenerating ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                Generate Photo
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      <PhotoGallery photos={photos} />
    </div>
  );
}
