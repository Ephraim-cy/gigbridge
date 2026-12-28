import { getAll, getOne } from './db'
export const getFreelancers = () => getAll('freelancers')
export const getFreelancerById = (id) => getOne('freelancers', id)
