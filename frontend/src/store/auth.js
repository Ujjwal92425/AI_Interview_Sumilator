import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { jwtDecode } from "jwt-decode";


export const useAuthStore = create(persist((set, get) => ({
  token: null,
  user: null, 
  checkToken: () => {
    const token = get().token
    if (!token) return
    try {
      const decoded = jwtDecode(token)
      if (decoded?.exp && decoded.exp * 1000 < Date.now()) {
        set({ token: null, user: null })
      } else {
        set(state => ({
          user: state.user || { id: decoded?.id }
        }))
      }
    } catch {
      set({ token: null, user: null })
    }
  },
  login: ({ token, email, name }) => {
    let user = null
    try {
      const decoded = jwtDecode(token)
      user = { id: decoded?.id, email, name }
    } catch {
      user = { email, name }
    }
    set({ token, user })
  },
  logout: () => set({ token: null, user: null })
}), { name: 'ai-interview-auth' }))
