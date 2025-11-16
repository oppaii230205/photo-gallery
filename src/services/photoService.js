/**
 * Photo Service - API integration for Lorem Picsum
 * API Documentation: https://picsum.photos/
 */

const BASE_URL = "https://picsum.photos";
const PHOTOS_PER_PAGE = 20;

/**
 * Fetch a list of photos with pagination
 * @param {number} page - Page number to fetch
 * @param {number} limit - Number of photos per page
 * @returns {Promise<Array>} - Array of photo objects
 */
export const fetchPhotos = async (page = 1, limit = PHOTOS_PER_PAGE) => {
  try {
    const response = await fetch(
      `${BASE_URL}/v2/list?page=${page}&limit=${limit}`
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching photos:", error);
    throw error;
  }
};

/**
 * Fetch a specific photo by ID
 * @param {string} id - Photo ID
 * @returns {Promise<Object>} - Photo object with details
 */
export const fetchPhotoById = async (id) => {
  try {
    const response = await fetch(`${BASE_URL}/id/${id}/info`);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const photo = await response.json();

    if (!photo) {
      throw new Error("Photo not found");
    }

    return photo;
  } catch (error) {
    console.error("Error fetching photo details:", error);
    throw error;
  }
};

/**
 * Get optimized image URL for different sizes
 * @param {string} id - Photo ID
 * @param {number} width - Desired width
 * @param {number} height - Desired height
 * @returns {string} - Image URL
 */
export const getImageUrl = (id, width = 400, height = 300) => {
  return `https://picsum.photos/id/${id}/${width}/${height}`;
};

/**
 * Get full-size image URL
 * @param {string} id - Photo ID
 * @returns {string} - Image URL
 */
export const getFullImageUrl = (id) => {
  return `https://picsum.photos/id/${id}/1200/800`;
};
