import { useState } from 'react';
import { toast } from 'sonner';

interface PhotoItem {
  id: string;
  url: string;
  prompt: string;
  width: number;
  height: number;
  createdAt: number;
}

export function usePhotoGeneration() {
  const [photos, setPhotos] = useState<PhotoItem[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const generatePhoto = async (prompt: string, dimensions: { width: number; height: number }): Promise<PhotoItem | null> => {
    setIsGenerating(true);
    
    try {
      // Simulate generation delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Create a placeholder image (in real implementation, this would call the backend)
      const canvas = document.createElement('canvas');
      canvas.width = dimensions.width;
      canvas.height = dimensions.height;
      const ctx = canvas.getContext('2d');
      
      if (ctx) {
        // Create gradient background
        const gradient = ctx.createLinearGradient(0, 0, dimensions.width, dimensions.height);
        gradient.addColorStop(0, '#FF6B6B');
        gradient.addColorStop(0.5, '#4ECDC4');
        gradient.addColorStop(1, '#FFE66D');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, dimensions.width, dimensions.height);
        
        // Add text
        ctx.fillStyle = 'white';
        ctx.font = 'bold 48px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('AI Generated Photo', dimensions.width / 2, dimensions.height / 2);
        
        // Add prompt text
        ctx.font = '24px Arial';
        ctx.fillText(prompt.substring(0, 50), dimensions.width / 2, dimensions.height / 2 + 60);
      }
      
      const url = canvas.toDataURL('image/png');
      
      const newPhoto: PhotoItem = {
        id: Date.now().toString(),
        url,
        prompt,
        width: dimensions.width,
        height: dimensions.height,
        createdAt: Date.now()
      };
      
      setPhotos(prev => [newPhoto, ...prev]);
      toast.success('Photo generated successfully!');
      
      return newPhoto;
    } catch (error) {
      toast.error('Failed to generate photo');
      console.error(error);
      return null;
    } finally {
      setIsGenerating(false);
    }
  };

  return {
    photos,
    isGenerating,
    generatePhoto
  };
}
