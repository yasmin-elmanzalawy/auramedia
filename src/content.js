// All the words on the site live here, so they can be edited in one place.

export const contact = {
  email: 'Sales@auramedias.com',
  phoneDisplay: '+20 11 53500056',
  phoneIntl: '201153500056', // used for WhatsApp and tel: links
  whatsappName: 'Fares',
  reply: 'we usually reply the same day',
  location: 'Egypt',
  // Add the full links when ready, e.g. 'https://www.instagram.com/aura...'
  instagram: '',
  facebook: '',
}

export const services = [
  {
    slug: 'social-media-management',
    name: 'social media management',
    short: 'A monthly content calendar, publishing, tracking and an honest review of what worked.',
    body: [
      'We plan and run your Instagram, Facebook and other channels from start to finish: a monthly content calendar, publishing, performance tracking and a review of what worked and what to change.',
      'Good social media management in Egypt means a steady presence that reflects your brand.',
    ],
    tags: ['monthly content calendar', 'publishing', 'performance tracking', 'what worked, what to change'],
    title: 'Social Media Management in Egypt | Aura',
    description: 'Aura plans and runs your Instagram, Facebook and other channels: monthly content calendar, publishing, tracking and honest reviews.',
  },
  {
    slug: 'content-creation',
    name: 'content creation',
    short: 'Posts, reels, graphics and video, from concept and script to shoot, edit and design.',
    body: [
      'Posts, reels, graphics and video made for your brand. We handle concepts, scripts, shooting, video editing and design, all in one consistent style, so your content is easy to recognise and worth sharing.',
    ],
    tags: ['concepts & scripts', 'shooting', 'video editing', 'reels & graphics', 'design'],
    title: 'Content Creation Agency in Egypt | Aura',
    description: 'Posts, reels, graphics and video for your brand: concepts, scripts, shooting, video editing and design in one consistent style.',
  },
  {
    slug: 'community-management',
    name: 'community management',
    short: 'Replies to comments and messages in your voice, so your followers feel heard.',
    body: [
      "We reply to comments and messages in your brand's voice, keep the conversation going and flag anything that needs your attention.",
      'Your followers feel heard, and nothing falls through the cracks.',
    ],
    tags: ['comments', 'messages & DMs', 'your brand voice', 'flags for you'],
    title: 'Community Management in Egypt | Aura',
    description: "Aura replies to comments and messages in your brand's voice, keeps the conversation going and flags what needs your attention.",
  },
]

export const principles = [
  {
    name: 'every client is our first client',
    body: 'You are not one account among fifty. Your brand gets our full attention, and you deal directly with the people doing the work.',
  },
  {
    name: 'full focus on you',
    body: 'We learn your brand, your audience and your goals before we post anything, and we keep checking that the content is doing its job.',
  },
  {
    name: 'on-time delivery',
    body: 'We agree a schedule at the start and keep to it. Content is ready when we said it would be, so your calendar never runs empty.',
  },
]

export const projects = [
  {
    slug: 'good-game-adv',
    client: 'Good Game Adv',
    name: 'good game adv: event videography and video editing',
    what: 'events · videography · video editing',
    body: "We filmed Good Game Adv's events and edited the footage into polished videos that show their booths and event work.",
    // Add the video here when ready, e.g. { src: 'videos/good-game.mp4', poster: 'videos/good-game.jpg' }
    video: null,
  },
]

export const about = {
  intro: [
    'Aura is a digital marketing agency based in Egypt, specialising in social media management, content creation and community management. We started in 2026 with a simple belief: a brand’s page should look and sound like the brand every day, not only during a campaign.',
    'We treat every client as our first. That means full focus on your brand, a small team that knows your business, and work delivered on the day we said it would be. We take on a limited number of brands so each one gets proper attention.',
  ],
  mission: 'To help brands in Egypt show up online with consistent, good-looking content and a real conversation with their audience, so the people who follow them trust them and buy from them.',
  vision: 'To become the social media agency Egyptian brands trust with their entire online presence, known for creative work and honest communication.',
}

// Title (under 60 characters) and description (under 155) for each page.
export const pages = {
  '/': {
    title: 'Aura | Social Media Management Agency in Egypt',
    description: 'Aura is a digital marketing agency in Egypt offering social media management, content creation and community management. Full focus, on-time delivery.',
  },
  '/about': {
    title: 'About Aura | Digital Marketing Agency in Egypt',
    description: 'Aura is a digital marketing agency in Egypt. We take on a limited number of brands so each one gets full focus and on-time delivery.',
  },
  '/services': {
    title: 'Services | Social Media Agency in Egypt | Aura',
    description: 'Social media management, content creation and community management for brands in Egypt, from one small, focused team.',
  },
  '/projects': {
    title: 'Projects | Video Production in Egypt | Aura',
    description: 'Work by Aura, including event videography and video editing for Good Game Adv.',
  },
  '/contact': {
    title: 'Contact Aura | Social Media Agency in Egypt',
    description: 'Tell us about your brand. Email Sales@auramedias.com or WhatsApp +20 11 53500056 and we usually reply the same day.',
  },
}
for (const s of services) pages['/services/' + s.slug] = { title: s.title, description: s.description }

export const notFound = { title: 'Page not found | Aura', description: 'This page does not exist.' }

// Reels on the home page. Files live in public/reels/. shape: 'v' = vertical 9:16, 'h' = landscape 16:9.
// To add one: compress it, put the .mp4 and a .jpg cover in public/reels/, and add a line here.
export const reels = [
  { src: 'reels/masar-1.mp4', poster: 'reels/masar-1.jpg', shape: 'v', cap: 'masar · 01' },
  { src: 'reels/agri-expo.mp4', poster: 'reels/agri-expo.jpg', shape: 'h', cap: 'agri expo recap' },
  { src: 'reels/masar-4.mp4', poster: 'reels/masar-4.jpg', shape: 'v', cap: 'masar · 04' },
  { src: 'reels/masar-2.mp4', poster: 'reels/masar-2.jpg', shape: 'h', cap: 'masar · 02' },
  { src: 'reels/masar-6.mp4', poster: 'reels/masar-6.jpg', shape: 'v', cap: 'masar · 06' },
  { src: 'reels/masar-3.mp4', poster: 'reels/masar-3.jpg', shape: 'h', cap: 'masar · 03' },
  { src: 'reels/masar-5.mp4', poster: 'reels/masar-5.jpg', shape: 'h', cap: 'masar · 05' },
]
