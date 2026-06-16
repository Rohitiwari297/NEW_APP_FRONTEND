import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../Helpers/axiosInstance";
import toast from "react-hot-toast";

const initialState = {
    userData: {},
    users: []
}

export const getProfile = createAsyncThunk(
    'user/getProfile',
    async () => {
        try {
            const res = await axiosInstance.get('/api/v1/users');
            return res.data;
        } catch (error) {
            toast.error(error?.response?.data?.message || "Failed to fetch profile");
            throw error;
        }
    }
)

export const updateProfile = createAsyncThunk(
    'user/updateProfile',
    async (data) => {
        try {
            const res = axiosInstance.patch('/api/v1/users', data);
            toast.promise(res, {
                loading: 'Updating profile...',
                success: (data) => data?.data?.message,
                error: 'Failed to update profile'
            })
            return (await res).data
        } catch (error) {
            toast.error(error?.response?.data?.message);
            throw error;
        }
    }
)

export const getAllUsers = createAsyncThunk(
    'user/getAll',
    async () => {
        try {
            const res = await axiosInstance.get('/api/v1/users/all');
            return res.data;
        } catch (error) {
            toast.error(error?.response?.data?.message || "Failed to fetch users");
            throw error;
        }
    }
)

export const updateUserStatus = createAsyncThunk(
    'user/updateStatus',
    async ({ id, status }) => {
        try {
            const res = axiosInstance.patch(`/api/v1/users/status/${id}`, { status });
            toast.promise(res, {
                loading: 'Updating user status...',
                success: (data) => data?.data?.message,
                error: 'Failed to update user status'
            })
            return (await res).data
        } catch (error) {
            toast.error(error?.response?.data?.message);
            throw error;
        }
    }
)

const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getProfile.fulfilled, (state, action) => {
                state.userData = action?.payload?.data?.[0] || action?.payload?.data
            })
            .addCase(getAllUsers.fulfilled, (state, action) => {
                state.users = action?.payload?.data
            })
    }
})

export default userSlice.reducer;
