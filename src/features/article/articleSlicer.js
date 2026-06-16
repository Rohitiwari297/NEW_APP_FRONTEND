import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../Helpers/axiosInstance";
import toast from "react-hot-toast";

const initialState = {
    articles: [],
    myArticles: [],
    tags: []
}

export const getArticles = createAsyncThunk(
    'article/get',
    async (params = {}) => {
        try {
            const res = await axiosInstance.get('/api/v1/articles', { params });
            return res.data;
        } catch (error) {
            toast.error(error?.response?.data?.message || "Failed to fetch articles");
            throw error;
        }
    }
)

export const getMyArticles = createAsyncThunk(
    'article/getMy',
    async () => {
        try {
            const res = await axiosInstance.get('/api/v1/articles/my-articles');
            return res.data;
        } catch (error) {
            toast.error(error?.response?.data?.message || "Failed to fetch your articles");
            throw error;
        }
    }
)

export const createArticle = createAsyncThunk(
    'article/create',
    async (data) => {
        try {
            const res = axiosInstance.post('/api/v1/articles', data);
            toast.promise(res, {
                loading: 'Creating article...',
                success: (data) => data?.data?.message,
                error: 'Failed to create article'
            })
            return (await res).data
        } catch (error) {
            toast.error(error?.response?.data?.message);
            throw error;
        }
    }
)

export const updateArticle = createAsyncThunk(
    'article/update',
    async ({ id, data }) => {
        try {
            const res = axiosInstance.patch(`/api/v1/articles/${id}`, data);
            toast.promise(res, {
                loading: 'Updating article...',
                success: (data) => data?.data?.message,
                error: 'Failed to update article'
            })
            return (await res).data
        } catch (error) {
            toast.error(error?.response?.data?.message);
            throw error;
        }
    }
)

export const deleteArticle = createAsyncThunk(
    'article/delete',
    async (id) => {
        try {
            const res = axiosInstance.delete(`/api/v1/articles/${id}`);
            toast.promise(res, {
                loading: 'Deleting article...',
                success: (data) => data?.data?.message,
                error: 'Failed to delete article'
            })
            return (await res).data
        } catch (error) {
            toast.error(error?.response?.data?.message);
            throw error;
        }
    }
)

const articleSlice = createSlice({
    name: 'article',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getArticles.fulfilled, (state, action) => {
                console.log('article', action.payload)
                state.articles = action?.payload?.data
            })
            .addCase(getMyArticles.fulfilled, (state, action) => {
                state.myArticles = action?.payload?.data
            })
    }
})

export default articleSlice.reducer;
