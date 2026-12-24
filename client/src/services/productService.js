import api from "./api";

export const getAllProducts = async () => {
  const response = await api.get("/products");
  return response.data;
};

export const getMyProducts = async () => {
  const response = await api.get("/products/my-products");
  return response.data;
};

export const getProductById = async (id) => {
  const response = await api.get(`/products/${id}`);
  return response.data;
};

export const createProduct = async (productData) => {
  const response = await api.post("/products", productData);
  return response.data;
};

export const updateProduct = async (id, productData) => {
  const response = await api.put(`/products/${id}`, productData);
  return response.data;
};

export const deleteProduct = async (id) => {
  const response = await api.delete(`/products/${id}`);
  return response.data;
};
export const uploadImage = async (file) => {
  const data = new FormData();
  data.append("image", file);

  const response = await api.post("/upload", data);
  return response.data;
};