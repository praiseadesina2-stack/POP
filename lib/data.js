export const WHATSAPP_LINK = 'https://chat.whatsapp.com/CRLoOQ77QDgJ8Reb2xEqo8?s=cl&p=a&iam=2';
export const DEVOTIONAL_URL = 'https://pop-devotionals.vercel.app/';
export const YOUTUBE_HANDLE = '@ThePlaceofPentecost';
export const YOUTUBE_CHANNEL_URL = 'https://www.youtube.com/@ThePlaceofPentecost';

// Order matters: co-lead on the left, founder in the centre, co-lead on the right.
export const visionaries = [
  {
    id: 'goodluck',
    name: 'Odebunmi Goodluck',
    role: 'Co-Lead',
    icon: 'megaphone',
    bio: 'Passionate about reaching the unreached. Goodluck drives the frontline evangelism efforts that have seen hundreds encounter the gospel.',
    image: '/team/goodluck.jpg',
  },
  {
    id: 'enoch',
    name: 'Enoch Babarinde',
    role: 'Founder',
    icon: 'flame',
    featured: true,
    bio: 'A burning flame for this generation. Enoch carries the vision of a company of young people wholly consecrated to God, His Word, and His mission.',
    image: '/team/enoch.jpg',
  },
  {
    id: 'praise',
    name: 'Praise Adesina',
    role: 'Co-Lead',
    icon: 'book',
    bio: 'Committed to raising a generation that worships in spirit and in truth. Praise anchors the movement\'s culture of prayer and deep biblical study.',
    image: '/team/praise.jpg',
  },
];

export const guestMinisters = [
  {
    id: 'enioluwa',
    name: 'Min. Enioluwa Adesina',
    title: 'Former BBSF President, Bowen University',
    session: 'The Workings of the Holy Spirit — Day 2',
    image: '/ministers/enioluwa-adesina.jpg',
    pos: 'center top',
  },
  {
    id: 'femi',
    name: 'Femi Esuola',
    title: 'Guest Minister',
    session: 'Fervency in Spirit',
    image: '/ministers/femi-esuola.jpg',
    pos: 'center top',
  },
  {
    id: 'isaiah',
    name: 'Isaiah Darasimi',
    title: 'Guest Minister',
    session: 'The Gifts of the Spirit and Its Manifestation',
    image: '/events/gifts-of-the-spirit.jpg',
    pos: 'center 30%',
  },
  {
    id: 'adebola',
    name: 'Adebola Oke',
    title: 'Guest Minister',
    session: 'Discerning the Voice of God in a Noisy World',
    image: '/events/discerning-voice-of-god.jpg',
    pos: 'center 40%',
  },
  {
    id: 'adeogooluwa',
    name: 'Adeogooluwa Adedokun',
    title: 'Guest Minister',
    session: 'The Intimacy Series',
    image: '/ministers/adeogooluwa-adedokun.jpg',
    pos: 'center top',
  },
  {
    id: 'anuoluwa',
    name: 'Anuoluwa Akano',
    title: 'Guest Minister',
    session: 'The Intimacy Series',
    image: '/ministers/anuoluwa-akano.jpg',
    pos: 'center top',
  },
  {
    id: 'tega',
    name: 'Tega Abiri',
    title: 'Guest Minister',
    session: 'The Intimacy Series',
    image: '/ministers/tega-abiri.jpg',
    pos: 'center top',
  },
];

export const impactStats = [
  { number: '800+', label: 'Young Believers', icon: 'users' },
  { number: '30+', label: 'Children Visited in Orphanages', icon: 'heart' },
  { number: 'JMBS', label: 'Evangelism Partner', icon: 'megaphone' },
  { number: '∞', label: 'Souls Reached', icon: 'flame' },
];

// Real photos from our outreaches
export const galleryImages = [
  { src: '/all.jpg', alt: 'Jesus Rally — walking the streets together' },
  { src: '/607273933_17998334042852346_8240175330017151757_n.jpg', alt: 'Placards up — "Jesus Heals"' },
  { src: '/salvation.jpg', alt: 'Street evangelism — praying with an okada rider' },
  { src: '/gifts.jpg', alt: 'Orphanage visitation — Bibles and books for the home' },
  { src: '/praise.jpg', alt: 'Rejoicing after the outreach' },
  { src: '/the team.jpg', alt: 'Goodluck, Praise and Enoch' },
  { src: '/608654992_17998334069852346_867323134023178836_n.jpg', alt: 'One tract, one conversation at a time' },
  { src: '/608730316_17998334033852346_8676876878279396284_n.jpg', alt: 'Walking alongside a stranger with the gospel' },
];

// The one real recording on the channel
export const featuredVideo = {
  id: '7pgBrNcvlgc',
  title: 'Min Olojo Mofiyin — Live at New Wine 2026',
  thumbnail: 'https://i.ytimg.com/vi/7pgBrNcvlgc/hqdefault.jpg',
};

// Teaching meetings — each card uses its own flyer
export const teachings = [
  {
    title: 'The Workings of the Holy Spirit',
    subtitle: 'Day 1',
    minister: 'Min. Praise Adesina',
    date: '2nd January · 8PM',
    venue: 'Google Meet',
    image: '/events/workings-holy-spirit-day1.jpg',
  },
  {
    title: 'The Workings of the Holy Spirit',
    subtitle: 'Day 2',
    minister: 'Min. Enioluwa Adesina',
    date: '3rd January · 8PM',
    venue: 'Google Meet',
    image: '/events/workings-holy-spirit-day2.jpg',
  },
  {
    title: 'The Gifts of the Spirit',
    subtitle: 'and Its Manifestation',
    minister: 'Isaiah Darasimi',
    date: 'April 2 · 8PM',
    venue: 'Google Meet',
    image: '/events/gifts-of-the-spirit.jpg',
  },
  {
    title: 'Discerning',
    subtitle: 'The Voice of God in a Noisy World',
    minister: 'Adebola Oke',
    date: 'April 1 · 8PM',
    venue: 'Google Meet',
    image: '/events/discerning-voice-of-god.jpg',
  },
  {
    title: 'Fervency in Spirit',
    subtitle: 'A Special Teaching Meeting',
    minister: 'Femi Esuola',
    date: 'Sat, Sept 5 · 8:00–9:30PM',
    venue: 'Google Meet',
    image: '/events/fervency-in-spirit.jpg',
  },
  {
    title: 'Soteriology',
    subtitle: 'Salvation · Redemption · Deliverance',
    minister: 'Enoch Adeoluwa Babarinde',
    date: '6th October · 8PM',
    venue: 'Google Meet',
    image: '/events/soteriology.jpg',
  },
  {
    title: 'Building a Faith Life',
    subtitle: 'A Special Teaching Meeting',
    minister: 'Enoch Babarinde',
    date: 'October 24 · 8PM',
    venue: 'Google Meet',
    image: '/events/building-a-faith-life.jpg',
  },
];

// Footprints — events we have actually held
export const timelineItems = [
  {
    label: 'Jesus Rally',
    caption: 'Placards up, hearts ablaze — a company of young believers marching through the streets of Ogbomoso.',
    image: '/all.jpg',
    tag: 'Rally',
    icon: 'megaphone',
  },
  {
    label: 'Orphanage Visitation',
    caption: 'Bibles, books, provisions and the love of Christ delivered to the children and caregivers of the home.',
    image: '/gifts.jpg',
    tag: 'Outreach',
    icon: 'heart',
  },
  {
    label: 'Street Evangelism',
    caption: 'In front of LAUTECH Teaching Hospital — praying with okada riders, traders and passers-by.',
    image: '/salvation.jpg',
    tag: 'Sat, 14 March',
    icon: 'footprints',
  },
  {
    label: 'Novelty Match',
    caption: 'Football with The Gathering in honour of our second anniversary, at Smith International Baptist Academy Field.',
    image: '/events/novelty-match.jpg',
    tag: 'Thu, 25 June',
    icon: 'trophy',
  },
  {
    label: 'New Wine! Worship Meeting',
    caption: 'A gathering of worship at The Assembly, beside Bon Nest Hotel, opposite Perozona, LAUTECH Area.',
    image: '/worship meeting.jpg',
    tag: 'Fri, 26 June 2026',
    icon: 'flame',
  },
  {
    label: 'The Intimacy Series',
    caption: 'Understanding intimacy from different Bible characters — with Praise Adeshina, Adeogooluwa Adedokun, Anuoluwa Akano and Tega Abiri.',
    image: '/intimacy teaching.jpg',
    tag: 'Saturdays · Aug',
    icon: 'book',
  },
  {
    label: 'Two Years & Six Months',
    caption: 'Thirty months of prayer, the Word and the streets — and the fire is only getting brighter.',
    image: '/events/anniversary-2y6m.jpg',
    tag: 'Anniversary',
    icon: 'flame',
  },
  {
    label: 'Vision 2027',
    caption: 'Raising support for evangelism placards, gospel tracts, medical items and clothes for orphanage homes.',
    image: '/events/call-for-donations.jpg',
    tag: 'What\'s next',
    icon: 'sparkles',
  },
];

// Upcoming / Coming Soon events
export const comingSoonEvents = [
  {
    id: 'orphanage-rally-2',
    badge: 'Coming Soon',
    title: 'Orphanage Visitation & Jesus Rally 2.0',
    subtitle: 'Taking love, provisions, Bibles and the gospel back to the orphanage and the streets.',
    details: 'Items needed: clothes, Bibles, stationeries, provisions, toiletries, food supplies and basic medications.',
    image: '/events/orphanage-jesus-rally.jpg',
    featured: true,
  },
  {
    id: 'vision-2027',
    badge: 'Coming Soon',
    title: 'Vision 2027 — Outreach Partnership',
    subtitle: 'Mobilising tracts, placards, medical supplies and relief items for upcoming outreaches.',
    details: 'Partner with The Place of Pentecost as we prepare for our next wave of street evangelism and orphanage visits.',
    image: '/events/call-for-donations.jpg',
    featured: false,
  },
];
