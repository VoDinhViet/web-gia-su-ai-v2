import axios from 'axios'
import type { AxiosInstance } from 'axios'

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

export default axiosInstance
