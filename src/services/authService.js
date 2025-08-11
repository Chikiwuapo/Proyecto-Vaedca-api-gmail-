import axios from 'axios'

const TOKEN_KEY = 'auth_token'
const MOCK_EMAIL = 'admin@vaedca.com'
const MOCK_PASSWORD = 'Vaedca123'

export const setToken = (token) => {
  localStorage.setItem(TOKEN_KEY, token)
}

export const getToken = () => {
  return localStorage.getItem(TOKEN_KEY)
}

export const clearToken = () => {
  localStorage.removeItem(TOKEN_KEY)
}

export const isAuthenticated = () => {
  return Boolean(getToken())
}

// API mock de login que devuelve un JWT falso
export const loginApi = async ({ email, password }) => {
  // Simular latencia de red
  await new Promise((res) => setTimeout(res, 800))

  // Un endpoint real sería algo como: await axios.post('/api/login', { email, password })
  // Aquí imitamos respuesta exitosa solo si coinciden credenciales mock
  if (email === MOCK_EMAIL && password === MOCK_PASSWORD) {
    // JWT simulado (NO usar en producción)
    const fakeJwt =
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.' +
      btoa(JSON.stringify({ sub: email, iat: Date.now() / 1000 })) +
      '.signature'
    return { token: fakeJwt, user: { email } }
  }

  // Simular error de credenciales
  const error = new Error('Credenciales inválidas')
  error.response = { status: 401, data: { message: 'Credenciales inválidas' } }
  throw error
}

export const login = async (credentials) => {
  const { token, user } = await loginApi(credentials)
  setToken(token)
  return { token, user }
}

export const logout = () => {
  clearToken()
}

