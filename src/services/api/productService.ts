import axiosInstance from "../api/axiosInstance";

export const productService = {
  fetchProducts: async () => {
    try {
      const response = await axiosInstance.get("/products");
      return response.data;
    } catch (error: any) {
      console.error("Failed to fetch products", error);
      throw new Error(
        error?.response?.data?.message || "Failed to fetch products"
      );
    }
  },
};
