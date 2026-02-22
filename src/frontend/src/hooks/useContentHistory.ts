import { useState, useEffect } from 'react';
import { toast } from 'sonner';

export interface ContentItem {
  id: string;
  type: 'photo' | 'logo' | 'thumbnail' | 'video';
  url: string;
  prompt: string;
  createdAt: number;
}

export function useContentHistory() {
  const [allContent, setAllContent] = useState<ContentItem[]>([]);

  // Load content from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('ai-studio-content');
    if (stored) {
      try {
        setAllContent(JSON.parse(stored));
      } catch (error) {
        console.error('Failed to load content history', error);
      }
    }
  }, []);

  // Save content to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('ai-studio-content', JSON.stringify(allContent));
  }, [allContent]);

  const deleteContent = (id: string) => {
    setAllContent(prev => prev.filter(item => item.id !== id));
    toast.success('Content deleted');
  };

  const addContent = (item: ContentItem) => {
    setAllContent(prev => [item, ...prev]);
  };

  return {
    allContent,
    deleteContent,
    addContent
  };
}
