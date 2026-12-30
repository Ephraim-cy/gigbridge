import { getAll, getOne, put } from './db'
export const getNotifications = async (role, userId) => (await getAll('notifications')).filter((n) => n.recipientRole === role && n.recipientId === userId)
export const addNotification = (n) => put('notifications', { ...n, id: crypto.randomUUID(), createdAt: new Date().toISOString(), read: false })
export const markNotificationRead = async (id) => put('notifications', { ...(await getOne('notifications', id)), read: true })
