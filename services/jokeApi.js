import { apiRequest } from "./apiClient";

export const getRandomJoke = () => {
  const endpoint = `random_joke`;
  return apiRequest(endpoint);
}