const person = (id, name, title, category, startingPrice, location, tags) => ({ id, name, title, category, startingPrice, location, tags, skills: tags, bio: '', rating: 5, portfolio: [], avatar: '' })
export const freelancers = [
  person('f1', 'Sara Mekonnen', 'Graphic designer', 'Graphic design', 2500, 'Addis Ababa', ['Branding', 'Illustration', 'UI design']),
  person('f2', 'Dawit Kebede', 'Photographer', 'Photography', 3500, 'Bahir Dar', ['Events', 'Portraits', 'Product']),
  person('f3', 'Mimi Alemu', 'Web designer', 'Web development', 8000, 'Addis Ababa', ['Websites', 'Figma', 'HTML & CSS']),
  person('f4', 'Hailu Bekele', 'Video editor', 'Video editing', 4000, 'Hawassa', ['Reels', 'Ads', 'Documentary']),
  person('f5', 'Selam Tadesse', 'Graphic designer', 'Graphic design', 2500, 'Addis Ababa', ['Logos', 'Print', 'Packaging']),
  person('f6', 'Rahel Tesfaye', 'Social media', 'Social media', 3000, 'Addis Ababa', ['Content', 'Campaigns', 'Amharic copy']),
  person('f7', 'Tarig Abdullah', 'Photographer & Video Editor', 'Photography', 1500, 'Addis Ababa', ['Event photography', 'Portrait photography', 'Video editing']),
]
export const requests = [{ id: 'r1', clientId: 'c1', clientName: 'Ephrem Tesfaye', freelancerId: 'f1', freelancerName: 'Sara Mekonnen', service: 'Graphic design', title: 'Brand identity design', details: 'Create a brand identity for a new business, including logo and brand guide.', budget: 5000, deadline: '2026-12-20', createdAt: '2026-12-01T09:00:00Z', status: 'Pending' }]
