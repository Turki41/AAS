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
            .addCase(signup.fulfilled, (state, action) => { state.isLoading = false; state.user = action.payload })
            .addCase(signup.rejected, (state) => { state.isLoading = false })
    }
})


export const signup = createAsyncThunk<SignupResponse, SignupData>(
    'auth/singup',
    async (data: { username: string; email: string; password: string }, thunkAPI) => {
        try {
            const response = await axiosInstance.post('auth/signup', data)
            return response.data
        } catch (error) {
            console.log('Error in signup authSlice', error)
            return thunkAPI.rejectWithValue('Error in signup authSlice')
        }
    }
)
export default authSlice.reducer