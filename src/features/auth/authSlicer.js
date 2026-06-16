import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../Helpers/axiosInstance";
import toast from "react-hot-toast";

const initialState = {
    isLoggedIn: localStorage.getItem('isLoggedIn') === 'true',
    token: localStorage.getItem('token') || '',
    role: localStorage.getItem('role') || '',
    data: JSON.parse(localStorage.getItem('data') || '{}')
}

export const signup = createAsyncThunk(
    'auth/signup',
    async (data) => {
        try {
            const res = axiosInstance.post(`/api/v1/auth/signup`, data)
            toast.promise(res, {
                loading: "wait! Creating your account",
                success: (data) => {
                    return data?.data?.message
                },
                error: "Failed to create account"
            })

            return (await res).data
        } catch (error) {
            toast.error(error?.response?.data?.message)
            console.log('error', error)
            throw error;
        }
    }
)

export const login = createAsyncThunk(
    'auth/login',
    async (data, { rejectWithValue }) => {
        try {
            const res = await axiosInstance.post('/api/v1/auth/login', data);
            const user = res.data?.data?.user;

            if (user?.role !== 'ADMIN') {
                toast.error("Only Admins are allowed to access this panel");
                return rejectWithValue("Access denied: Admin role required");
            }

            toast.success(res.data?.message || "Login successful");
            return res.data;
        } catch (error) {
            toast.error(error?.response?.data?.message || "Failed to login");
            console.log('error', error);
            return rejectWithValue(error?.response?.data?.message);
        }

    }
)

export const logout = createAsyncThunk(
    'auth/logout',
    async () => {
        try {
            const res = axiosInstance.post('/api/v1/auth/logout');
            toast.promise(res, {
                loading: 'wait! logout your account',
                success: (data) => {
                    return data?.data?.message
                },
                error: 'Failed to logout your account'
            })
            return (await res).data
        } catch (error) {
            toast.error(error?.response?.data?.message)
            console.log('error', error)
            throw error;
        }
    }
)

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(login.fulfilled, (state, action) => {
                const { accessToken, user } = action.payload.data;
                //manage local storage
                localStorage.setItem('isLoggedIn', true)
                localStorage.setItem('token', accessToken)
                localStorage.setItem('role', user?.role)
                localStorage.setItem('data', JSON.stringify(user))

                // UPDATE CURRENT/LOCAL STORAGE
                state.data = user;
                state.role = user?.role;
                state.token = accessToken;
                state.isLoggedIn = true
            })
            .addCase(logout.fulfilled, (state) => {
                localStorage.clear()
                state.data = {}
                state.role = ''
                state.isLoggedIn = false
            })
    }
})

export default authSlice.reducer;