import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import { MediaType } from '../backend';

export function useGetMediaTypePresetSize(mediaType: MediaType) {
  const { actor, isFetching } = useActor();

  return useQuery({
    queryKey: ['mediaTypePresetSize', mediaType],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getMediaTypePresetSize(mediaType);
    },
    enabled: !!actor && !isFetching,
  });
}
