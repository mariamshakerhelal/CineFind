export const getImageUrl = (
  path: string | null,
  size: string
): string | null => {
  if (!path) {
    return null;
  }

  return `https://image.tmdb.org/t/p/${size}${path}`;
};