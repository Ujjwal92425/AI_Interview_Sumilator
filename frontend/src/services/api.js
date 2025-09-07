import axios from 'axios'
import { useAuthStore } from '../store/auth'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000'
})

api.interceptors.request.use((config) => {
  const { token } = useAuthStore.getState()
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export const authApi = {
  async login(email, password) {
    const { data } = await api.post('/api/auth/login', { email, password })
    return data
  },
  async signup(name, email, password) {
    const { data } = await api.post('/api/auth/register', { name, email, password })
    return data
  }
}

export const interviewApi = {
  async generateQuestions(topic, difficulty) {
    const { data } = await api.post('/api/ai/generate-questions', { topic, difficulty })
    return data // { questions }
  },
  async evaluate(payload) {
    // payload = { userId, topic, difficulty, questions, answers, email }
    const { data } = await api.post('/api/ai/evaluate', payload)
    return data // { success: true, interview }
  }
}

export default api
