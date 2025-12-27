interface Favorite {
  id: number;
  user_id: string;
  parcel_id: number;
  created_at: Date;
}

/**
 * In-memory storage for favorites (mock)
 * In production, this would be PostgreSQL
 */
let favoritesStorage: Favorite[] = [];
let nextId = 1;

/**
 * Get all favorites for a user
 */
export const getUserFavorites = async (userId: string): Promise<number[]> => {
  console.log(`📊 Getting favorites for user: ${userId}`);
  console.log(`📊 Current storage:`, favoritesStorage);
  
  const userFavorites = favoritesStorage
    .filter(fav => fav.user_id === userId)
    .map(fav => fav.parcel_id);
  
  console.log(`📊 User favorites:`, userFavorites);
  
  return userFavorites;
};

/**
 * Add a favorite
 */
export const addUserFavorite = async (
  userId: string,
  parcelId: number
): Promise<{ success: boolean; favorite?: Favorite }> => {
  console.log(`➕ Adding favorite - User: ${userId}, Parcel: ${parcelId}`);
  
  // Check if already exists
  const exists = favoritesStorage.some(
    fav => fav.user_id === userId && fav.parcel_id === parcelId
  );

  if (exists) {
    console.log(`⚠️ Favorite already exists`);
    return { success: false };
  }

  // Add to storage
  const favorite: Favorite = {
    id: nextId++,
    user_id: userId,
    parcel_id: parcelId,
    created_at: new Date()
  };

  favoritesStorage.push(favorite);
  
  console.log(`✅ Favorite added:`, favorite);
  console.log(`📊 Storage now:`, favoritesStorage);

  return { success: true, favorite };
};

/**
 * Remove a favorite
 */
export const removeUserFavorite = async (
  userId: string,
  parcelId: number
): Promise<{ success: boolean }> => {
  console.log(`➖ Removing favorite - User: ${userId}, Parcel: ${parcelId}`);
  console.log(`📊 Storage before:`, favoritesStorage);
  
  const initialLength = favoritesStorage.length;
  
  favoritesStorage = favoritesStorage.filter(
    fav => !(fav.user_id === userId && fav.parcel_id === parcelId)
  );

  const removed = favoritesStorage.length < initialLength;
  
  console.log(`📊 Storage after:`, favoritesStorage);
  console.log(`${removed ? '✅' : '⚠️'} Removed: ${removed}`);

  return { success: removed };
};