import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Loader2, Youtube } from 'lucide-react';
import { useThumbnailGeneration } from '@/hooks/useThumbnailGeneration';
import { ThumbnailPreview } from './ThumbnailPreview';

export function ThumbnailGenerator() {
  const [prompt, setPrompt] = useState('');
  const [headline, setHeadline] = useState('');
  const [subtext, setSubtext] = useState('');
  const { generateThumbnail, isGenerating } = useThumbnailGeneration();

  const handleGenerate = () => {
    if (!prompt.trim()) return;
    generateThumbnail(prompt, headline, subtext);
  };

  return (
    <div className="space-y-6">
      <Card className="border-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-display">
            <Youtube className="h-5 w-5 text-accent" />
            YouTube Thumbnail Generator
          </CardTitle>
          <CardDescription>
            Create eye-catching thumbnails optimized for YouTube (1280x720)
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="thumbnail-prompt">Background Description</Label>
            <Textarea
              id="thumbnail-prompt"
              placeholder="A vibrant gaming setup with neon lights and futuristic elements..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={3}
              className="resize-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="thumbnail-headline">Headline Text (Optional)</Label>
              <Input
                id="thumbnail-headline"
                placeholder="EPIC GAMING MOMENTS"
                value={headline}
                onChange={(e) => setHeadline(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="thumbnail-subtext">Subtext (Optional)</Label>
              <Input
                id="thumbnail-subtext"
                placeholder="You won't believe #5!"
                value={subtext}
                onChange={(e) => setSubtext(e.target.value)}
              />
            </div>
          </div>

          <div className="p-4 rounded-lg border bg-muted/30">
            <p className="text-sm text-muted-foreground">
              <strong>Tip:</strong> YouTube recommends 1280x720 resolution with a 16:9 aspect ratio for best results.
            </p>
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
                <Youtube className="h-4 w-4" />
                Generate Thumbnail
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      <ThumbnailPreview />
    </div>
  );
}
