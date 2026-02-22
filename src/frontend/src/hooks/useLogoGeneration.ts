import { useState } from 'react';
import { toast } from 'sonner';

interface LogoItem {
  id: string;
  url: string;
  prompt: string;
  style: string;
  transparent: boolean;
  width: number;
  height: number;
  createdAt: number;
}

export function useLogoGeneration() {
  const [logos, setLogos] = useState<LogoItem[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isLoading] = useState(false);

  const generateLogo = async (
    prompt: string,
    style: string,
    transparent: boolean,
    dimensions: { width: number; height: number }
  ) => {
    setIsGenerating(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const canvas = document.createElement('canvas');
      canvas.width = dimensions.width;
      canvas.height = dimensions.height;
      const ctx = canvas.getContext('2d');
      
      if (ctx) {
        if (!transparent) {
          ctx.fillStyle = 'white';
          ctx.fillRect(0, 0, dimensions.width, dimensions.height);
        }
        
        // Draw a simple logo shape
        const centerX = dimensions.width / 2;
        const centerY = dimensions.height / 2;
        const radius = Math.min(dimensions.width, dimensions.height) / 3;
        
        ctx.fillStyle = '#4ECDC4';
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = 'white';
        ctx.font = `bold ${radius / 2}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LOGO', centerX, centerY);
      }
      
      const url = canvas.toDataURL('image/png');
      
      const newLogo: LogoItem = {
        id: Date.now().toString(),
        url,
        prompt,
        style,
        transparent,
        width: dimensions.width,
        height: dimensions.height,
        createdAt: Date.now()
      };
      
      setLogos(prev => [newLogo, ...prev]);
      toast.success('Logo generated successfully!');
    } catch (error) {
      toast.error('Failed to generate logo');
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  return {
    logos,
    isLoading,
    isGenerating,
    generateLogo
  };
}
