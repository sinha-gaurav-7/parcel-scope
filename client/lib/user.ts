export const getMockUserId = (): string => {

  if (typeof window === 'undefined') {
    return 'mock-user-123';
  }

  const STORAGE_KEY = 'parcelscope_user_id';

  let userId = localStorage.getItem(STORAGE_KEY);

  if (!userId) {
    userId = `user-${Math.random().toString(36).substring(2, 15)}`;
    localStorage.setItem(STORAGE_KEY, userId);
  }

  return userId;

};