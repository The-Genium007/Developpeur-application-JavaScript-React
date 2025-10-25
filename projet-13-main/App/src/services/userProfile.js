import axios from 'axios'
import { store } from '../app/store'
import { setUser } from '../features/auth/authSlice'

export async function saveUserProfile({ firstNameValue, lastNameValue, firstName, lastName, token, user }) {
  const API_URL = import.meta.env.VITE_API_URL
  const DEV_MODE = String(import.meta.env.VITE_DEV_MODE).toLowerCase() === 'true'
  const newFirstName = firstNameValue || firstName
  const newLastName = lastNameValue || lastName
  try {
    if (DEV_MODE) {
      store.dispatch(setUser({ ...user, firstName: newFirstName, lastName: newLastName }))
      return { ok: true, message: 'Profil mis à jour (DEV)' }
    }
    const res = await axios.put(
      `${API_URL}/profile`,
      { firstName: newFirstName, lastName: newLastName },
      { headers: { Authorization: `Bearer ${token}` } }
    )
    const updated = res?.data?.body
    if (updated) {
      store.dispatch(setUser(updated))
    }
    return { ok: true, message: 'Profil mis à jour' }
  } catch (e) {
    return { ok: false, message: e?.response?.data?.message || 'Échec de la mise à jour' }
  }
}
