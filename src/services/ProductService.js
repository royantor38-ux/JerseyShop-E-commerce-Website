import axios from "axios";
import { API_URL } from "../api/api";

export const getProducts = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};