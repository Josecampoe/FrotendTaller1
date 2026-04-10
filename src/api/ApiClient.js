import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080'

class ApiClient {
  constructor() {
    this.client = axios.create({
      baseURL: BASE_URL,
      headers: { 'Content-Type': 'application/json' },
    })

    this.client.interceptors.request.use((config) => {
      const token = localStorage.getItem('auth_token')
      if (token) {
        config.headers.Authorization = `Bearer ${token}`
      }
      return config
    })

    this.client.interceptors.response.use(
      (response) => response.data,
      (error) => {
        const message = error.response?.data?.message || 'Error de conexión con el servidor'
        return Promise.reject(new Error(message))
      }
    )
  }

  get(url, params = {}) {
    return this.client.get(url, { params })
  }

  post(url, data) {
    return this.client.post(url, data)
  }

  put(url, data) {
    return this.client.put(url, data)
  }

  delete(url) {
    return this.client.delete(url)
  }
}

export default new ApiClient()
