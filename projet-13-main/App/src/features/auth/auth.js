import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    isAuthenticated: false,
    user: null,
    token: null,
}

// Slice d'authentification
export function createAuthSlice() {
    return createSlice({
        name: "auth",
        initialState,
        reducers: {
            loginSuccess(state, action) {
                state.isAuthenticated = true;
                state.user = action.payload?.user ?? null;
                state.token = action.payload?.token ?? null;
            },
            logout(state) {
                state.isAuthenticated = false;
                state.user = null;
                state.token = null;
            },
            setUser(state, action) {
                state.user = action.payload ?? null;
            },
        },
    });
}

// Instancie le slice par défaut pour l'app
const { actions, reducer } = createAuthSlice();

// Exporte les actions utiles et le reducer par défaut (compatibles avec l'import existant dans le store)
export const { loginSuccess, logout, setUser } = actions;
export default reducer;
