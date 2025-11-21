// src/api/booksApi.js
import axios from "axios";

const API_URL = "http://localhost:5115/api/Products"; // Your .NET endpoint

export const fetchProducts = async () => {
  return await axios.get(API_URL);
};
