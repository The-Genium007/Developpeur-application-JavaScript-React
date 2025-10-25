import { createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL
const DEV_MODE = String(import.meta.env.VITE_DEV_MODE).toLowerCase() === 'true'

// Thunk = fonction async gérée par Redux Toolkit (pending / fulfilled / rejected)
export const loginUser = createAsyncThunk(
    'auth/loginUser',
    async ({ email, password, rememberMe }, { rejectWithValue }) => {
        try {
            // MODE MOCK: si activé et credentials exacts -> court-circuit
            if (DEV_MODE && email === 'admin@admin.com' && password === 'admin') {
                const mockToken = 'mock-jwt-token'
                const mockUser = {
                    id: '507f1f77bcf86cd799439011',
                    email: 'admin@admin.com',
                    firstName: 'Admin',
                    lastName: 'User'
                }
                return { user: mockUser, accessToken: mockToken, rememberMe }
            }
            // 1) Login -> récupère le token depuis la réponse enveloppée { status, message, body: { token } }
            const loginRes = await axios.post(`${API_URL}/login`, { email, password })
            const token = loginRes.data?.body?.token
            if (!token) {
                return rejectWithValue('Réponse login invalide')
            }

            // 2) Récupère le profil utilisateur avec le Bearer token
            const profileRes = await axios.post(
                `${API_URL}/profile`,
                {},
                { headers: { Authorization: `Bearer ${token}` } }
            )
            const user = profileRes.data?.body

            return { user, accessToken: token, rememberMe }
        } catch (err) {
            const msg = err.response?.data?.message || 'Identifiants invalides'
            return rejectWithValue(msg)
        }
    }
)