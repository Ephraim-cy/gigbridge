import { freelancers, requests } from '../data/seedData'
let dbPromise
const wrap = (req) => new Promise((ok, fail) => { req.onsuccess = () => ok(req.result); req.onerror = () => fail(req.error) })
function open() {
  if (!dbPromise) {
    const req = indexedDB.open('gigbridge', 1)
    req.onupgradeneeded = () => {
      for (const [name, rows] of Object.entries({ freelancers, requests, notifications: [] })) {
        const store = req.result.createObjectStore(name, { keyPath: 'id' })
        rows.forEach((row) => store.add(row))
      }
    }
    dbPromise = wrap(req)
  }
  return dbPromise
}
async function store(name, mode = 'readonly') { return (await open()).transaction(name, mode).objectStore(name) }
export const getAll = async (name) => wrap((await store(name)).getAll())
export const getOne = async (name, id) => wrap((await store(name)).get(id))
export const put = async (name, row) => { await wrap((await store(name, 'readwrite')).put(row)); return row }
