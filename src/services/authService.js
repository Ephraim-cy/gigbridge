// Demo accounts, saved in this browser only. Use a real server before launch.
import { add, getByIndex } from './db'

const KEY = 'gigbridge_session'

async function hash(password, salt) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits'])
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt, iterations: 600000, hash: 'SHA-256' }, key, 256)
  return new Uint8Array(bits).join(',')
}
const clean = (email) => email.trim().toLowerCase()
const startSession = ({ id, name, role }) => localStorage.setItem(KEY, JSON.stringify({ id, name, role }))

export function getSession() {
  try { return JSON.parse(localStorage.getItem(KEY)) } catch { return null }
}
export const logout = () => localStorage.removeItem(KEY)

export async function register({ password, email, ...data }) {
  const salt = crypto.getRandomValues(new Uint8Array(16))
  const user = { ...data, id: crypto.randomUUID(), email: clean(email), salt, passwordHash: await hash(password, salt), createdAt: new Date().toISOString() }
  try {
    await add('users', user)
  } catch (error) {
    if (error?.name === 'ConstraintError') throw new Error('That email is already registered. Log in instead.')
    throw error
  }
  startSession(user)
}

export async function login({ email, password, role }) {
  const user = await getByIndex('users', 'email', clean(email))
  if (!user || user.passwordHash !== await hash(password, user.salt)) throw new Error('Wrong email or password.')
  if (user.role !== role) throw new Error(`This is a ${user.role} account. Choose “${user.role === 'client' ? 'Client' : 'Freelancer'}” above.`)
  startSession(user)
}
