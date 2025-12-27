import axios from 'axios'
import { ParcelsResponse, ParcelFilters, Parcel, ParcelDetail, FavoritesResponse } from '@/types/parcel'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json'
    },
    timeout: 10000,
});

export const getParcels = async (filters ?: ParcelFilters): Promise<ParcelsResponse> => {
    const response = await apiClient.get<ParcelsResponse>('/v1/parcels', {
        params: filters,
    });
    return response.data;
};

export const getParcelById = async (id: number): Promise<ParcelDetail> => {
    const response = await apiClient.get<ParcelDetail>(`v1/parcels/${id}`);
    return response.data;
}

export const searchParcels = async (query: string, limit: number): Promise<{query: string, results: Parcel[], count: number}> => {
    const response = await apiClient.get(`/v1/search`, {
        params: {q: query, limit},
    })
    return response.data;
}

export const getFavorites = async (userId: string): Promise<FavoritesResponse> => {
  const response = await apiClient.get<FavoritesResponse>('/v1/favorites', {
    params: { user_id: userId },
  });
  return response.data;
};

export const addFavorite = async ( userId: string, parcelId: number ): Promise< { message: string } > => {
    const response = await apiClient.post('/v1/favorites', {
        params: { user_id: userId, parcel_id: parcelId }
    });
    return response.data;
}

export const removeFavorite = async ( userId: string, parcelId: number): Promise< {message: string} > => {
    const response = await apiClient.delete(`v1/favorites/${parcelId}`, {
        params: { user_id: userId}
    })
    return response.data;
}








