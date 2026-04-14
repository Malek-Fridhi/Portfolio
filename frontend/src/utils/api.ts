import axios from 'axios'

const api = axios.create({ baseURL: '/api' })

// Inject JWT token automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('portfolio_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Auto logout on 401
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('portfolio_token')
      localStorage.removeItem('portfolio_user')
      if (window.location.pathname.startsWith('/admin') && window.location.pathname !== '/admin/login') {
        window.location.href = '/admin/login'
      }
    }
    return Promise.reject(err)
  }
)

// ── Auth ──────────────────────────────────────────────────────────────────────
export const login = (email: string, password: string) =>
  api.post('/auth/login', { email, password }).then(r => r.data)

export const changePassword = (oldPassword: string, newPassword: string) =>
  api.put('/auth/change-password', { oldPassword, newPassword }).then(r => r.data)

// ── Profile ───────────────────────────────────────────────────────────────────
export const getProfile = () => api.get('/profile').then(r => r.data)
export const updateProfile = (data: any) => api.put('/profile', data).then(r => r.data)

// ── Projects ──────────────────────────────────────────────────────────────────
export const getProjects = () => api.get('/projects').then(r => r.data)
export const getFeaturedProjects = () => api.get('/projects/featured').then(r => r.data)
export const getProject = (id: string) => api.get(`/projects/${id}`).then(r => r.data)
export const createProject = (data: any) => api.post('/projects', data).then(r => r.data)
export const updateProject = (id: string, data: any) => api.put(`/projects/${id}`, data).then(r => r.data)
export const deleteProject = (id: string) => api.delete(`/projects/${id}`).then(r => r.data)

// ── Skills ────────────────────────────────────────────────────────────────────
export const getSkills = () => api.get('/skills').then(r => r.data)
export const createSkill = (data: any) => api.post('/skills', data).then(r => r.data)
export const updateSkill = (id: string, data: any) => api.put(`/skills/${id}`, data).then(r => r.data)
export const deleteSkill = (id: string) => api.delete(`/skills/${id}`).then(r => r.data)

// ── Contact ───────────────────────────────────────────────────────────────────
export const sendContact = (data: any) => api.post('/contact', data).then(r => r.data)
export const getMessages = () => api.get('/contact').then(r => r.data)
export const markMessageRead = (id: string) => api.put(`/contact/${id}/read`).then(r => r.data)
export const deleteMessage = (id: string) => api.delete(`/contact/${id}`).then(r => r.data)
export const getUnreadCount = () => api.get('/contact/unread-count').then(r => r.data)

export default api
