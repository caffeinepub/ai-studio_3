import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Switch } from './ui/switch';
import { Loader2, Palette } from 'lucide-react';
import { useLogoGeneration } from '@/hooks/useLogoGeneration';
import { LogoPreview } from './LogoPreview';

const stylePresets = [
  { value: 'minimalist', label: 'Minimalist' },
  { value: 'geometric', label: 'Geometric' },
  { value: 'abstract', label: 'Abstract' },
  { value: 'wordmark', label: 'Wordmark' },
  { value: 'modern', label: 'Modern' },
  { value: 'vintage', label: 'Vintage' }
];

const logoSizes = [
  { label: 'Small (256x256)', width: 256, height: 256 },
  { label: 'Medium (512x512)', width: 512, height: 512 },
  { label: 'Large (1024x1024)', width: 1024, height: 1024 }
];

export function LogoGenerator() {
  const [prompt, setPrompt] = useState('');
  const [style, setStyle] = useState('minimalist');
  const [transparent, setTransparent] = useState(true);
  const [selectedSize, setSelectedSize] = useState('512x512');
  const { generateLogo, isGenerating } = useLogoGeneration();

  const handleGenerate = () => {
    if (!prompt.trim()) return;
    
    const [width, height] = selectedSize.split('x').map(Number);
    generateLogo(prompt, style, transparent, { width, height });
  };

  return (
    <div className="space-y-6">
      <Card className="border-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-display">
            <Palette className="h-5 w-5 text-secondary" />
            Logo Generator
          </CardTitle>
          <CardDescription>
            Design a unique logo for your brand with AI assistance
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="logo-prompt">Logo Description</Label>
            <Textarea
              id="logo-prompt"
              placeholder="A modern tech company logo with a lightning bolt symbol..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={4}
              className="resize-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="logo-style">Style</Label>
              <Select value={style} onValueChange={setStyle}>
                <SelectTrigger id="logo-style">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {stylePresets.map((preset) => (
                    <SelectItem key={preset.value} value={preset.value}>
                      {preset.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="logo-size">Size</Label>
              <Select value={selectedSize} onValueChange={setSelectedSize}>
                <SelectTrigger id="logo-size">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {logoSizes.map((size) => (
                    <SelectItem key={`${size.width}x${size.height}`} value={`${size.width}x${size.height}`}>
                      {size.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center justify-between p-4 rounded-lg border bg-muted/30">
            <div className="space-y-0.5">
              <Label htmlFor="transparent-bg">Transparent Background</Label>
              <p className="text-sm text-muted-foreground">
                Enable for PNG with transparency
              </p>
            </div>
            <Switch
              id="transparent-bg"
              checked={transparent}
              onCheckedChange={setTransparent}
            />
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
                <Palette className="h-4 w-4" />
                Generate Logo
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      <LogoPreview />
    </div>
  );
}
