// Edit this file to change the cards on the landing page.
// photo: import a picture and set it here. Without one, the card shows initials.
const tarigPhoto = new URL('../portfolio/assets/tarig-profile.jpg', import.meta.url).href
const TARIG_HIRE = '/login?mode=up&role=client&next=%2Fclient%2Fhome%3Ffreelancer%3Dtarig-abdullah%26booking%3D1'
const JOIN = '/login?mode=up'

export const CREATIVES = [
  { first: 'Sara', last: 'Mekonnen', category: 'Brand design', role: 'Graphic Designer', intro: 'Sample project: coffee brand identity.', details: ['From 2,500 ETB'], photo: null, hire: JOIN },
  { first: 'Tarig', last: 'Abdullah', category: 'Photography & film', role: 'Photographer & Video Editor', intro: 'Every moment has a story worth remembering. Tarig captures meaningful moments and shapes them into lasting visual experiences through photography and video editing. From special occasions to creative assignments, his focus is on bringing each story to life through the lens.', details: ['01 year experience', 'Available for different assignments'], photo: tarigPhoto, caption: 'The person behind the lens', gallery: true, hire: TARIG_HIRE },
  { first: 'Hailu', last: 'Bekele', category: 'Video editing', role: 'Video Editor', intro: 'Sample project: product launch video.', details: ['From 4,000 ETB'], photo: null, hire: JOIN },
  { first: 'Mimi', last: 'Alemu', category: 'Web design', role: 'Web Designer', intro: 'Sample project: boutique online shop.', details: ['From 8,000 ETB'], photo: null, hire: JOIN },
  { first: 'Rahel', last: 'Tesfaye', category: 'Social media', role: 'Social Media Manager', intro: 'Sample project: social media package.', details: ['From 3,000 ETB'], photo: null, hire: JOIN },
]
