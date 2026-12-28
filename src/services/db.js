import { freelancers, requests } from '../data/seedData'
let dbPromise
const wrap = (req) => new Promise((ok, fail) => { req.onsuccess = () => ok(req.result); req.onerror = () => fail(req.error) })
function open() {
  if (!dbPromise) {
    const req = indexedDB.open('gigbridge', 3)
    req.onupgradeneeded = () => {
      for (const [name, rows] of Object.entries({ freelancers, requests, notifications: [], users: [] })) {
        const isNew = !req.result.objectStoreNames.contains(name)
        const store = isNew ? req.result.createObjectStore(name, { keyPath: 'id' }) : req.transaction.objectStore(name)
        if (isNew && name === 'users') store.createIndex('email', 'email', { unique: true })
        if (isNew || name === 'freelancers') rows.forEach((row) => store.put(row))
      }
    }
    dbPromise = wrap(req)
  }
  return dbPromise
}
async function store(name, mode = 'readonly') { return (await open()).transaction(name, mode).objectStore(name) }
export const getAll = async (name) => wrap((await store(name)).getAll())
export const getOne = async (name, id) => wrap((await store(name)).get(id))
export const getByIndex = async (name, index, value) => wrap((await store(name)).index(index).get(value))
export const add = async (name, row) => { await wrap((await store(name, 'readwrite')).add(row)); return row }
export const put = async (name, row) => { await wrap((await store(name, 'readwrite')).put(row)); return row }
