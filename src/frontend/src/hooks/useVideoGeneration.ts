import { useState } from 'react';
import { toast } from 'sonner';

interface VideoItem {
  id: string;
  url: string;
  prompt: string;
  duration: number;
  width: number;
  height: number;
  createdAt: number;
}

export function useVideoGeneration() {
  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isLoading] = useState(false);

  const generateVideo = async (
    prompt: string,
    duration: number,
    dimensions: { width: number; height: number }
  ) => {
    setIsGenerating(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Create a simple canvas animation and convert to video
      // In a real implementation, this would call the backend
      const canvas = document.createElement('canvas');
      canvas.width = dimensions.width;
      canvas.height = dimensions.height;
      const ctx = canvas.getContext('2d');
      
      if (ctx) {
        const gradient = ctx.createLinearGradient(0, 0, dimensions.width, dimensions.height);
        gradient.addColorStop(0, '#4ECDC4');
        gradient.addColorStop(1, '#FF6B6B');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, dimensions.width, dimensions.height);
        
        ctx.fillStyle = 'white';
        ctx.font = 'bold 64px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('AI Generated Video', dimensions.width / 2, dimensions.height / 2);
        ctx.font = '32px Arial';
        ctx.fillText(`${duration}s duration`, dimensions.width / 2, dimensions.height / 2 + 60);
      }
      
      // Create a data URL (placeholder for actual video)
      const url = canvas.toDataURL('image/png');
      
      const newVideo: VideoItem = {
        id: Date.now().toString(),
        url,
        prompt,
        duration,
        width: dimensions.width,
        height: dimensions.height,
        createdAt: Date.now()
      };
      
      setVideos(prev => [newVideo, ...prev]);
      toast.success('Video generated successfully!');
    } catch (error) {
      toast.error('Failed to generate video');
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  return {
    videos,
    isLoading,
    isGenerating,
    generateVideo
  };
}
