import { Request, Response } from 'express';
import { 
  getUserFavorites, 
  addUserFavorite, 
  removeUserFavorite 
} from '../services/favoriteService';

/**
 * GET /v1/favorites
 * Get all favorites for a user
 */
export const getFavorites = async (req: Request, res: Response) => {
  try {
    const { user_id } = req.query;

    console.log(`📥 GET /v1/favorites - User: ${user_id}`);

    if (!user_id || typeof user_id !== 'string') {
      return res.status(400).json({
        error: 'Missing user_id parameter',
        message: 'Please provide user_id as a query parameter'
      });
    }

    const favorites = await getUserFavorites(user_id);

    res.json({
      user_id,
      favorites,
      count: favorites.length
    });

  } catch (error) {
    console.error('❌ Error in getFavorites:', error);
    res.status(500).json({
      error: 'Failed to fetch favorites',
      message: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};

/**
 * POST /v1/favorites
 * Add a parcel to favorites
 */
export const addFavorite = async (req: Request, res: Response) => {
  try {
    const { user_id, parcel_id } = req.body;

    console.log(`💙 POST /v1/favorites - User: ${user_id}, Parcel: ${parcel_id}`);

    if (!user_id || !parcel_id) {
      return res.status(400).json({
        error: 'Missing required fields',
        message: 'Please provide user_id and parcel_id in request body'
      });
    }

    const result = await addUserFavorite(user_id, parcel_id);

    if (!result.success) {
      return res.status(409).json({
        error: 'Already favorited',
        message: 'This parcel is already in your favorites'
      });
    }

    res.status(201).json({
      message: 'Parcel added to favorites',
      favorite: result.favorite
    });

  } catch (error) {
    console.error('❌ Error in addFavorite:', error);
    res.status(500).json({
      error: 'Failed to add favorite',
      message: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};

/**
 * DELETE /v1/favorites/:parcel_id
 * Remove a parcel from favorites
 */
export const removeFavorite = async (req: Request, res: Response) => {
  try {
    const { parcel_id } = req.params;
    const { user_id } = req.query;

    console.log(`💔 DELETE /v1/favorites/${parcel_id} - User: ${user_id}`);

    if (!user_id || typeof user_id !== 'string') {
      return res.status(400).json({
        error: 'Missing user_id parameter',
        message: 'Please provide user_id as a query parameter'
      });
    }

    const result = await removeUserFavorite(user_id, Number(parcel_id));

    if (!result.success) {
      return res.status(404).json({
        error: 'Favorite not found',
        message: 'This parcel was not in your favorites'
      });
    }

    res.json({
      message: 'Parcel removed from favorites',
      parcel_id: Number(parcel_id)
    });

  } catch (error) {
    console.error(`❌ Error in removeFavorite:`, error);
    res.status(500).json({
      error: 'Failed to remove favorite',
      message: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};