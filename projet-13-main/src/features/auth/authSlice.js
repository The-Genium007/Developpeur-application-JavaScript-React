import { createSlice } from '@reduxjs/toolkit'
import { loginUser } from './authThunks'

const STORAGE_KEY = 'auth'

const readPersistedAuth = () => {
    // On ne lit que le stockage persistant (localStorage) pour le "remember me"
    const l = localStorage.getItem(STORAGE_KEY)
    if (l) return JSON.parse(l)
    return null
}

const writePersistedAuth = ( rememberMe, payload) => {
    // Si rememberMe: on persiste dans localStorage, sinon on ne persiste pas 
    if (rememberMe) {
        const json = JSON.stringify(payload)
        localStorage.setItem(STORAGE_KEY, json)
    } else {
        localStorage.removeItem(STORAGE_KEY)
    }
}

const clearPersistedAuth = () => {
    localStorage.removeItem(STORAGE_KEY)
}


const saved = readPersistedAuth()

const initialState = {
    user: saved?.user || null,
    accessToken: saved?.accessToken || null,
    status: 'idle',
    error: null,
}

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setUser(state, action) {
            state.user = action.payload
            // Si une persistance existe, on la met à jour
            const persisted = readPersistedAuth()
            if (persisted) {
                writePersistedAuth(true, {
                    user: state.user,
                    accessToken: state.accessToken,
                })
            }
        },
        logout(state) {
            state.user = null
            state.accessToken = null
            state.status = 'idle'
            state.error = null
            clearPersistedAuth()
        }
    },
    extraReducers: (builder) => {
        builder
        .addCase(loginUser.pending, (state) => {
            state.status = 'loading'
            state.error = null
        })
        .addCase(loginUser.fulfilled, (state, action) => {
            state.status = 'succeeded'
            state.user = action.payload.user
            state.accessToken = action.payload.accessToken
            const rememberMe = Boolean(action.meta?.arg?.rememberMe)
            writePersistedAuth(rememberMe, {
                user: state.user,
                accessToken: state.accessToken,
            })
        })
        .addCase(loginUser.rejected, (state, action) => {
            state.status = 'failed'
            state.error = action.payload || 'Erreur de connexion'
        })
    }
})

export const { logout, setUser } = authSlice.actions
export default authSlice.reducer