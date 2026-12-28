import { getAll, getOne, put } from './db'
import { addNotification } from './notificationService'
export const getRequests = async () => (await getAll('requests')).sort((a, b) => b.createdAt.localeCompare(a.createdAt))
export const getRequestById = (id) => getOne('requests', id)
export async function addRequest(data) {
  const r = await put('requests', { ...data, id: crypto.randomUUID(), createdAt: new Date().toISOString(), status: 'Pending' })
  await addNotification({ recipientRole: 'freelancer', recipientId: r.freelancerId, title: 'New request', message: r.title, relatedRequestId: r.id })
  return r
}
export async function updateRequestStatus(id, status) {
  const r = await put('requests', { ...(await getRequestById(id)), status })
  await addNotification({ recipientRole: 'client', recipientId: r.clientId, title: `Request ${status.toLowerCase()}`, message: r.title, relatedRequestId: id })
  return r
}
