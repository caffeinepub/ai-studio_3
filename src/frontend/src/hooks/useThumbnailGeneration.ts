import { useState } from 'react';
import { toast } from 'sonner';

interface ThumbnailItem {
  id: string;
  url: string;
  prompt: string;
  headline?: string;
  subtext?: string;
  createdAt: number;
}

export function useThumbnailGeneration() {
  const [thumbnails, setThumbnails] = useState<ThumbnailItem[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isLoading] = useState(false);

  const generateThumbnail = async (prompt: string, headline?: string, subtext?: string) => {
    setIsGenerating(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const canvas = document.createElement('canvas');
      canvas.width = 1280;
      canvas.height = 720;
      const ctx = canvas.getContext('2d');
      
      if (ctx) {
        // Background gradient
        const gradient = ctx.createLinearGradient(0, 0, 1280, 720);
        gradient.addColorStop(0, '#FF6B6B');
        gradient.addColorStop(1, '#FFE66D');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 1280, 720);
        
        // Add headline if provided
        if (headline) {
          ctx.fillStyle = 'white';
          ctx.strokeStyle = 'black';
          ctx.lineWidth = 8;
          ctx.font = 'bold 80px Arial';
          ctx.textAlign = 'center';
          ctx.strokeText(headline, 640, 300);
          ctx.fillText(headline, 640, 300);
        }
        
        // Add subtext if provided
        if (subtext) {
          ctx.font = 'bold 48px Arial';
          ctx.strokeText(subtext, 640, 420);
          ctx.fillText(subtext, 640, 420);
        }
      }
      
      const url = canvas.toDataURL('image/jpeg', 0.9);
      
      const newThumbnail: ThumbnailItem = {
        id: Date.now().toString(),
        url,
        prompt,
        headline,
        subtext,
        createdAt: Date.now()
      };
      
      setThumbnails(prev => [newThumbnail, ...prev]);
      toast.success('Thumbnail generated successfully!');
    } catch (error) {
      toast.error('Failed to generate thumbnail');
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  return {
    thumbnails,
    isLoading,
    isGenerating,
    generateThumbnail
  };
}
