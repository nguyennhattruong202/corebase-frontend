import apiClient from "../api/client";
import { API_ENDPOINTS } from "../api/endpoints";

export const getHelloMessage = async () => {
  const response = await apiClient.get(API_ENDPOINTS.HELLO);
  return response.data;
};