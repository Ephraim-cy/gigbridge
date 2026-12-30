// Demo accounts, saved in this browser only. Use a real server before launch.
import { add, getByIndex, getOne, put } from './db'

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
  const user = { ...data, id: `u-${crypto.randomUUID()}`, email: clean(email), salt, passwordHash: await hash(password, salt), createdAt: new Date().toISOString() }
  try {
    await add('users', user)
  } catch (error) {
    if (error?.name === 'ConstraintError') throw new Error('That email is already registered. Log in instead.')
    throw error
  }
  await listFreelancer(user)
  startSession(user)
}

export async function login({ email, password, role }) {
  const user = await getByIndex('users', 'email', clean(email))
  if (!user || user.passwordHash !== await hash(password, user.salt)) throw new Error('Wrong email or password.')
  if (user.role !== role) throw new Error(`This is a ${user.role} account. Choose “${user.role === 'client' ? 'Client' : 'Freelancer'}” above.`)
  await listFreelancer(user)
  startSession(user)
}

// Makes a freelancer account visible to clients
async function listFreelancer(u) {
  if (u.role !== 'freelancer' || await getOne('freelancers', u.id)) return
  await put('freelancers', { id: u.id, name: u.name, title: u.profession, category: u.category, startingPrice: u.rate, priceUnit: 'hour', location: '', tags: u.skills, skills: u.skills, bio: '', rating: null, portfolio: u.portfolio ? [u.portfolio] : [], avatar: '' })
}

// Account details for the settings pages (email and password stay unchanged)
export async function getUser(id) {
  const user = await getOne('users', id)
  if (!user) return null
  // eslint-disable-next-line no-unused-vars
  const { passwordHash, salt, ...safe } = user
  return safe
}
export async function updateUser(id, { name, phone }) {
  const user = await put('users', { ...(await getOne('users', id)), name, phone })
  startSession(user)
}
