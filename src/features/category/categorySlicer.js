import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../Helpers/axiosInstance";
import toast from "react-hot-toast";

const initialState = {
    categories: []
}

export const getCategories = createAsyncThunk(
    'category/get',
    async () => {
        try {
            const res = await axiosInstance.get('/api/v1/category');
            return res.data;
        } catch (error) {
            toast.error(error?.response?.data?.message || "Failed to fetch categories");
            throw error;
        }
    }
)

export const createCategory = createAsyncThunk(
    'category/create',
    async (data) => {
        try {
            const res = axiosInstance.post('/api/v1/category', data);
            toast.promise(res, {
                loading: 'Creating category...',
                success: (data) => data?.data?.message,
                error: 'Failed to create category'
            })
            return (await res).data
        } catch (error) {
            toast.error(error?.response?.data?.message);
            throw error;
        }
    }
)

export const updateCategory = createAsyncThunk(
    'category/update',
    async ({ id, data }) => {
        try {
            const res = axiosInstance.patch(`/api/v1/category/${id}`, data);
            toast.promise(res, {
                loading: 'Updating category...',
                success: (data) => data?.data?.message,
                error: 'Failed to update category'
            })
            return (await res).data
        } catch (error) {
            toast.error(error?.response?.data?.message);
            throw error;
        }
    }
)

const categorySlice = createSlice({
    name: 'category',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(getCategories.fulfilled, (state, action) => {
            console.log('category', action.payload)
            state.categories = action?.payload?.data
        })
    }
})

export default categorySlice.reducer;
