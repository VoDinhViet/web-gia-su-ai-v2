import axios from 'axios'
import type { AxiosError, AxiosInstance, AxiosResponse } from 'axios'

function getDefaultApiBaseUrl() {
  const fromEnv = import.meta.env.VITE_API_BASE_URL
  return fromEnv ? String(fromEnv).replace(/\/+$/, '') : ''
}

export const axiosInstance: AxiosInstance = axios.create({
  baseURL: getDefaultApiBaseUrl(),
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add some handy response interceptors (optional, but standard for axios)
axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => {
    return response.data // By default, unwrap the response data
  },
  (error: AxiosError) => {
    return Promise.reject(error)
  },
)

export default axiosInstance
