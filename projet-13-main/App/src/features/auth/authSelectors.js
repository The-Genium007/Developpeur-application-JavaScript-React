export const selectAuth = (s) => s.auth
export const selectUser = (s) => s.auth.user
export const selectIsAuthenticated = (s) => Boolean(s.auth.accessToken && s.auth.user)
export const selectAuthStatus = (s) => s.auth.status
export const selectAuthError = (s) => s.auth.error