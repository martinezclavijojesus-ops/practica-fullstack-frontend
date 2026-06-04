import { defineStore } from 'pinia'
import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:8000/api'
})

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    token: localStorage.getItem('token') || null,
    permisos: { crear: false, editar: false, eliminar: false },
  }),

  getters: {
    isAuthenticated: (state) => !!state.token,
  },

  actions: {
    async login(credentials) {
      const res = await api.post('/login', credentials)
      this.token = res.data.token
      this.user = res.data.user
      localStorage.setItem('token', this.token)
      api.defaults.headers.common['Authorization'] = `Bearer ${this.token}`
      await this.fetchUser()
    },

    async register(data) {
      const res = await api.post('/register', data)
      this.token = res.data.token
      this.user = res.data.user
      localStorage.setItem('token', this.token)
      api.defaults.headers.common['Authorization'] = `Bearer ${this.token}`
      await this.fetchUser()
    },

    async logout() {
      await api.post('/logout', {}, {
        headers: { Authorization: `Bearer ${this.token}` }
      })
      this.token = null
      this.user = null
      this.permisos = { crear: false, editar: false, eliminar: false }
      localStorage.removeItem('token')
    },

    async fetchUser() {
      try {
        const res = await api.get('/me', {
          headers: { Authorization: `Bearer ${this.token}` }
        })
        this.user = res.data
        this.permisos = res.data.permisos
      } catch (e) {
        this.token = null
        this.user = null
        this.permisos = { crear: false, editar: false, eliminar: false }
        localStorage.removeItem('token')
      }
    },
  }
})