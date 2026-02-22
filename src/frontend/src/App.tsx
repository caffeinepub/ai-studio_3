import { useState } from 'react';
import { Layout } from './components/Layout';
import { ContentTypeSelector } from './components/ContentTypeSelector';
import { PhotoGenerator } from './components/PhotoGenerator';
import { LogoGenerator } from './components/LogoGenerator';
import { ThumbnailGenerator } from './components/ThumbnailGenerator';
import { VideoGenerator } from './components/VideoGenerator';
import { ContentHistory } from './components/ContentHistory';

export type ContentType = 'photo' | 'logo' | 'thumbnail' | 'video';
export type ViewMode = 'generate' | 'history';

function App() {
  const [selectedType, setSelectedType] = useState<ContentType>('photo');
  const [viewMode, setViewMode] = useState<ViewMode>('generate');

  const renderGenerator = () => {
    switch (selectedType) {
      case 'photo':
        return <PhotoGenerator />;
      case 'logo':
        return <LogoGenerator />;
      case 'thumbnail':
        return <ThumbnailGenerator />;
      case 'video':
        return <VideoGenerator />;
      default:
        return <PhotoGenerator />;
    }
  };

  return (
    <Layout viewMode={viewMode} onViewModeChange={setViewMode}>
      {viewMode === 'generate' ? (
        <div className="space-y-8 animate-fade-in">
          <ContentTypeSelector
            selectedType={selectedType}
            onTypeChange={setSelectedType}
          />
          {renderGenerator()}
        </div>
      ) : (
        <ContentHistory />
      )}
    </Layout>
  );
}

export default App;
