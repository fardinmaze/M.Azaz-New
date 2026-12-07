export const book = {
  title: 'Books',
  blurb: 'Explore Liberation War, Bangladesh’s Water Treaty Dispute, Water Agreement with India',
  cta: 'Read from M. Azaz',
}

export const media = {
  title: 'Media Presence',
  blurb: 'A voice for Urban Development, Fair & Sustain City.',
}

export const tagline = 'Co-producing fair & sustainable cities, rivers and deltas.'

export const sections = {
  rivers: 'Rivers & Ecology',
  urban: 'Urban Policy',
  media: 'Media Presence',
  videos: 'Explaining Videos',
}

// topic rows: [index into i18n topics, route] (same targets as the previous site's theme list)
export const topicRoutes = ['/research', '/research', '/books', '/research', '/media', '/research']
export const talksTitle = 'Talks of M. Azaz'
export const footerLinks = [
  { label: 'Privacy Policy', to: '#' },
  { label: 'Contact', to: '#' },
  { label: 'About', to: '/about' },
]

// main menu: same pages as the previous website
export const menuLinks = [['home', '/'], ['about', '/about'], ['research', '/research'], ['books', '/books'], ['media', '/media']]

// Social accordion (opens above the SOCIAL MEDIA bar).
// Profile URLs were not supplied: fill in 'profile' to make each logo a link.
export const socialLinks = [
  { id: 'facebook', label: 'Facebook', icon: '/assets/fb.svg', profile: '' },
  { id: 'youtube', label: 'YouTube', icon: '/assets/youtube.svg', profile: '' },
  { id: 'linkedin', label: 'LinkedIn', icon: '/assets/linkedin.svg', profile: '' },
  { id: 'x', label: 'X (Twitter)', icon: '/assets/x.svg', profile: '' },
]

// Reels shown in the accordion. Add Instagram reel URLs to instagramReels and they replace the
// Facebook reels (the only reel links in the client's content document).
export const instagramReels = [] // e.g. 'https://www.instagram.com/reel/XXXXXXXXXXX/'
export const facebookReels = [
  'https://www.facebook.com/reel/1196553069323915',
  'https://www.facebook.com/reel/2011529926159880',
  'https://www.facebook.com/reel/1042710008112116',
  'https://www.facebook.com/reel/3239460379575419',
]

export const riversTitle = 'Rivers & Ecology'

// Report covers (from the existing site's research publications)
export const yearly = {
  covers: [
    { src: '/assets/report-obobahika.webp', url: 'https://rdrc.info/publication-detail/obobahika-is-the-annual-research-and-advocacy', title: 'অববাহিকা: তিস্তা – একটি নদীর নাম (Obobahika)' },
    { src: '/assets/report-1.webp', url: 'https://fut.rdrc.info/report01', title: 'Stories for a Changing Khulna' },
    { src: '/assets/report-2.webp', url: 'https://rdrc.info/publication-detail/duussit-turaage-jeleder-jiibnyuddh', title: 'দূষিত তুরাগে জেলেদের জীবনযুদ্ধ' },
  ],
}

// Short lines under the cell labels (taken from the existing site's copy)
export const subs = {
  rivers: 'Peer-reviewed papers, field reports and the Obobahika river journal.',
  videos: 'Short videos on rivers, barrages and South Asian water diplomacy.',
}
