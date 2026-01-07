import { createAsyncThunk } from '@reduxjs/toolkit';
import { productService } from '../../services/api/productService';

export const fetchProductsThunk = createAsyncThunk(
  'products/fetchProducts',
  async (_, { rejectWithValue }) => {
    try {
      const products = await productService.fetchProducts();
      return products;
    } catch (error: any) {
      return rejectWithValue(error?.message || 'Failed to fetch products');
    }
  }
);
