import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.QCLI_BASE_URL_API,
  withCredentials: true
})

export default api
