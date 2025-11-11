import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
import { axiosInstance } from "../../lib/axios"

interface SignupData {
    username: string
    email: string
    password: string
}

interface SignupResponse {
    message: string
    user: {
        id: string
        username: string
        email: string
    }
}


const authSlice = createSlice({
    name: 'auth',
    initialState: {
        user: {},
        isLoading: false
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(signup.pending, (state) => { state.isLoading = true })
            .addCase(signup.fulfilled, (state, action) => { state.isLoading = false; state.user = action.payload})
            .addCase(signup.rejected, (state) => { state.isLoading = false })
            .addCase(verifyEmail.pending, (state) => {state.isLoading = true})
            .addCase(verifyEmail.fulfilled, (state, action) => {state.isLoading = false; state.user = action.payload})
            .addCase(verifyEmail.rejected, (state) => {state.isLoading = false})
            .addCase(checkAuth.pending, (state) => {state.isLoading = true})
            .addCase(checkAuth.fulfilled, (state, action) => {state.isLoading = false; state.user = action.payload})
            .addCase(checkAuth.rejected, (state) => {state.isLoading = false})
    }
})

export const checkAuth = createAsyncThunk(
    'auth/check-auth',
    async (_, thuncAPI) => {
        try {
            const response = await axiosInstance.get('auth/check-auth')
            return response.data
        } catch (error) {
            console.log('Error in checkAuth in authSlice', error)
            return thuncAPI.rejectWithValue('Error in checkAuth in authSlice')
        }
    }
)

export const signup = createAsyncThunk<SignupResponse, SignupData>(
    'auth/singup',
    async (data: { username: string; email: string; password: string }, thunkAPI) => {
        try {
            const response = await axiosInstance.post('auth/signup', data)
            return response.data.user
        } catch (error) {
            console.log('Error in signup authSlice', error)
            return thunkAPI.rejectWithValue('Error in signup authSlice')
        }
    }
)

export const verifyEmail = createAsyncThunk(
    'auth/verifyEmail',
    async (code: string, thunkAPI) => {
        try {
            const response = await axiosInstance.post('/auth/verify-email', {code})
            return response.data
        } catch (error) {
            console.log('Error in verifyEmail authSilce', error)
            return thunkAPI.rejectWithValue('Error in verifyEmail authSilce')
        }
    }
)
export default authSlice.reducer