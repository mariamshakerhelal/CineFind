type ImageSize = "w185" | "w342" | "w500" | "w780" | "original" | "w92";
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/";
export const getImageUrl = (
  path: string | null,
  size: ImageSize
): string | null => {
  if (!path) {
    return null;
  }

  return `${IMAGE_BASE_URL}${size}${path}`;
};