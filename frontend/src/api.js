import axios from 'axios'

const api = axios.create({ baseURL: 'https://mini-test-backend-ed6w.onrender.com/api' })

api.interceptors.request.use((c) => {
  const t = localStorage.getItem('token')
  if (t) c.headers.Authorization = `Bearer ${t}`
  return c
})

export default api