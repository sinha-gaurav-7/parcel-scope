import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getFavorites, addFavorite, removeFavorite } from '@/lib/api-client';
import { FavoritesResponse } from '@/types/parcel';  // ← Import from types
import { getMockUserId } from '@/lib/user';

/**
 * Custom hook for managing favorites
 * Handles fetching, adding, and removing favorites with optimistic updates
 */
export function useFavorites() {
  const queryClient = useQueryClient();
  const userId = getMockUserId();

  // Fetch user's favorites
  const { data: favoritesData } = useQuery<FavoritesResponse>({
    queryKey: ['favorites', userId],
    queryFn: () => getFavorites(userId),
  });

  const favoriteIds = favoritesData?.favorites || [];

  // Add favorite mutation with optimistic update
  const addFavoriteMutation = useMutation({
    mutationFn: (parcelId: number) => addFavorite(userId, parcelId),
    
    onMutate: async (parcelId) => {
      await queryClient.cancelQueries({ queryKey: ['favorites', userId] });

      const previousFavorites = queryClient.getQueryData<FavoritesResponse>(['favorites', userId]);

      queryClient.setQueryData<FavoritesResponse>(
        ['favorites', userId],
        (old) => ({
          favorites: [...(old?.favorites || []), parcelId]
        })
      );

      return { previousFavorites };
    },

    onError: (err, parcelId, context) => {
      if (context?.previousFavorites) {
        queryClient.setQueryData(['favorites', userId], context.previousFavorites);
      }
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['favorites', userId] });
    },
  });

  // Remove favorite mutation with optimistic update
  const removeFavoriteMutation = useMutation({
    mutationFn: (parcelId: number) => removeFavorite(userId, parcelId),
    
    onMutate: async (parcelId) => {
      await queryClient.cancelQueries({ queryKey: ['favorites', userId] });

      const previousFavorites = queryClient.getQueryData<FavoritesResponse>(['favorites', userId]);

      queryClient.setQueryData<FavoritesResponse>(
        ['favorites', userId],
        (old) => ({
          favorites: (old?.favorites || []).filter((id: number) => id !== parcelId)
        })
      );

      return { previousFavorites };
    },

    onError: (err, parcelId, context) => {
      if (context?.previousFavorites) {
        queryClient.setQueryData(['favorites', userId], context.previousFavorites);
      }
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['favorites', userId] });
    },
  });

  const isFavorite = (parcelId: number) => {
    return favoriteIds.includes(parcelId);
  };

  const toggleFavorite = (parcelId: number) => {
    if (isFavorite(parcelId)) {
      removeFavoriteMutation.mutate(parcelId);
    } else {
      addFavoriteMutation.mutate(parcelId);
    }
  };

  return {
    favoriteIds,
    isFavorite,
    toggleFavorite,
    isLoading: addFavoriteMutation.isPending || removeFavoriteMutation.isPending,
  };
}