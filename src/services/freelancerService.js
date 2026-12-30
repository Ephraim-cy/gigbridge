import { getAll, getOne, put } from './db'
export const getFreelancers = () => getAll('freelancers')
export const getFreelancerById = (id) => getOne('freelancers', id)

export const updateFreelancer = async (id, changes) => put('freelancers', { ...(await getFreelancerById(id)), ...changes, id })
