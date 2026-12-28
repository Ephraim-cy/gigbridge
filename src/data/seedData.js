const person = (id, name, title, category, price) => ({ id, name, title, category, startingPrice: price, location: 'Addis Ababa', bio: '', skills: [], tags: [], rating: 5, portfolio: [], avatar: '' })
export const freelancers = [
  person('f1', 'Sara Mekonnen', 'Graphic Designer', 'Graphic design', 2500),
  person('f2', 'Dawit K.', 'Photographer', 'Photography', 2000),
  person('f3', 'Kebede L.', 'Web Developer', 'Web development', 3000),
]
export const requests = [{ id: 'r1', clientId: 'c1', clientName: 'Ephrem Tesfaye', freelancerId: 'f1', freelancerName: 'Sara Mekonnen', service: 'Graphic design', title: 'Brand identity design', details: 'Create a brand identity for a new business, including logo and brand guide.', budget: 5000, deadline: '2026-12-20', createdAt: '2026-12-01T09:00:00Z', status: 'Pending' }]
