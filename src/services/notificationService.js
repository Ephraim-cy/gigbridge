import { getAll, getOne, put } from './db'
export const getNotifications = async (role) => (await getAll('notifications')).filter((n) => n.recipientRole === role)
export const addNotification = (n) => put('notifications', { ...n, id: crypto.randomUUID(), createdAt: new Date().toISOString(), read: false })
export const markNotificationRead = async (id) => put('notifications', { ...(await getOne('notifications', id)), read: true })
