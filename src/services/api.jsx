import axios from "axios";


const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});


export const getCategories = async () => {
  try {
    const res = await api.get("categories");
    return res.data.data;
  } catch (err) {
    console.error("Error fetching categories:", err);
    return [];
  }
};

export default api;
