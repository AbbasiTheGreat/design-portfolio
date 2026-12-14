// Global site content. Edit text here — components read from this file.

export const brand = {
  name: 'Design Vision',
  tagline: 'Design That Speaks. Vision that Inspires.',
  closingLine: "We don't just create designs. We create identities that leave a lasting impression.",
};

export const contact = {
  email: 'hello@designvission.com',
  phone: '', // e.g. '+92 300 0000000' — hidden while empty
  location: '', // e.g. 'Islamabad, Pakistan' — hidden while empty
  // Paste a Formspree endpoint (https://formspree.io/f/xxxx) to receive form submissions.
  // While empty, the form opens the visitor's email app with the message pre-filled.
  formEndpoint: '',
};

// Only entries with a URL are shown.
export const socials = [
  { name: 'Instagram', url: '' },
  { name: 'LinkedIn', url: '' },
  { name: 'Behance', url: '' },
];

export const nav = [
  { label: 'Home', to: '/' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'About Us', to: '/#about' },
  { label: 'Services', to: '/#services' },
  { label: 'Our Team', to: '/team' },
  { label: 'Testimonials', to: '/#testimonials' },
];

// DUMMY hero slides — swap `image` for the final banner artwork.
export const heroSlides = [
  {
    eyebrow: 'Creative Design Studio',
    title: ['Design', 'That Speaks'],
    subtitle: 'Vision that Inspires',
    image: '/images/dummy/hero-1.svg',
  },
  {
    eyebrow: 'Branding & Identity',
    title: ['Ideas Into', 'Identities'],
    subtitle: 'Crafted with purpose',
    image: '/images/dummy/hero-2.svg',
  },
  {
    eyebrow: 'Publications & Print',
    title: ['Stories', 'Worth Telling'],
    subtitle: 'Designed to be remembered',
    image: '/images/dummy/hero-3.svg',
  },
];

// Counters shown just below the hero banner (they count up from 0 on scroll).
export const stats = [
  { value: 50, suffix: '+', label: 'Books' },
  { value: 30, suffix: '+', label: 'Published Research Volumes' },
  { value: 3, suffix: '+', label: 'Events' },
  { value: 6, suffix: '+', label: 'Conferences' },
  { value: 15, suffix: '+', label: 'City Maps' },
  { value: 100, suffix: '+', label: 'Illustrations' },
];

// DUMMY featured work — replace image/title/category with real projects.
export const featured = [
  { title: 'Project Name', category: 'Book Design', image: '/images/dummy/featured-1.svg', to: '/portfolio?c=book-design' },
  { title: 'Project Name', category: 'Brand Design', image: '/images/dummy/featured-2.svg', to: '/portfolio?c=brand-design' },
  { title: 'Project Name', category: 'Publication', image: '/images/dummy/featured-3.svg', to: '/portfolio?c=unicef' },
  { title: 'Project Name', category: 'Digital Art', image: '/images/dummy/featured-4.svg', to: '/portfolio?c=digital-art' },
];

export const about = {
  eyebrow: 'About Us',
  title: 'A Creative Studio With a Vision',
  paragraphs: [
    "Design Vision is a creative design agency built around bold ideas, thoughtful creativity, and meaningful visual communication. We believe great design is more than just aesthetics; it's about telling stories, building identities, and creating lasting impressions.",
    'From branding and graphic design to digital creatives and visual storytelling, we transform ideas into impactful designs that connect brands with their audiences. Every project is an opportunity to explore new perspectives, think creatively, and deliver work that stands out.',
    'At Design Vision, we bring creativity and strategy together to turn visions into visuals.',
  ],
  pillars: [
    { title: 'Bold Ideas', text: 'Concepts with a clear point of view.' },
    { title: 'Thoughtful Craft', text: 'Every detail considered, nothing left to chance.' },
    { title: 'Lasting Impact', text: 'Identities people see, feel and remember.' },
  ],
};

export const services = [
  { title: 'Branding & Identity', text: 'Logos, visual systems and brand guidelines that give your business a distinct voice.' },
  { title: 'Book & Publication Design', text: 'Reports, books, manuals and magazines laid out with editorial precision.' },
  { title: 'Illustration & Digital Art', text: 'Expressive, original artwork that brings concepts and stories to life.' },
  { title: 'Social Media Creatives', text: 'Scroll-stopping campaigns and content designed for every platform.' },
  { title: 'Motion Graphics', text: 'Animated stories and explainers that move audiences — literally.' },
  { title: 'Development Sector Communication', text: 'Clear, culturally aware material for UN agencies and NGOs, in English and Urdu.' },
];

// `bio` (from "Meet Our Creative Team.docx") is shown only on the Our Team
// page — the landing page shows photo + role only.
export const team = [
  {
    name: 'Manahil Raza',
    role: 'CEO & Designer',
    photo: '/team/manahil-raza.webp',
    bio: 'I don’t just design visuals; I shape how ideas are seen, felt, and remembered. Building Design Vission around bold thinking, thoughtful creativity, and design with a point of view.',
  },
  {
    name: 'Muzammil Abbasi',
    role: 'Head Designer',
    photo: '/team/muzammil-abbasi.webp',
    bio: 'I turn creative ideas into impactful designs that communicate with purpose. From visual direction to the smallest details, I strive to create work that is distinctive, meaningful, and memorable.',
  },
  {
    name: 'Maryam Murtaza',
    role: 'Illustrator',
    photo: '/team/maryam-murtaza.webp',
    bio: 'I love transforming ideas into expressive illustrations through creativity, colour, and artistic detail. My focus is on creating unique visuals that communicate ideas, add depth, and bring concepts to life.',
  },
  {
    name: 'Komal',
    role: 'Junior Designer',
    photo: '/team/komal.webp',
    bio: 'I approach every project with curiosity and an open mind. I enjoy exploring creative possibilities, learning new techniques, and transforming simple ideas into engaging visual experiences.',
  },
  {
    name: 'Shumaila Ahmad',
    role: 'Marketing Manager',
    photo: '/team/shumaila-ahmad.webp',
    bio: 'I believe every great brand has a story worth sharing. I focus on shaping that story through strategic thinking, meaningful communication, and creative marketing that builds lasting connections.',
  },
];

export const teamTagline = 'Different minds, unique perspectives, one creative vision.';

// Client testimonials. Photos come from `npm run testimonials` (shown in black
// & white). `role` and `link` are optional — hidden while empty. `link` can be a
// LinkedIn or Instagram profile; the matching icon is chosen automatically.
export const testimonials = [
  {
    quote:
      'We really enjoyed working with Design Vision on our campaign. The team took the time to understand what we wanted, came up with some great creative ideas, and worked closely with us on the revisions. They were cooperative, responsive, and genuinely cared about getting things right. We’re really happy with how everything turned out!',
    name: 'Umair Wazir',
    role: 'CEO & Founder, Hills Dot',
    photo: '/testimonials/umair-wazir.webp',
    link: 'https://www.linkedin.com/in/umairwazir/',
  },
  {
    quote:
      'Manahil designed excellent graphics for my business. Her work is creative, clean, and very professional. She understood my brand perfectly and delivered everything on time. Highly recommended.',
    name: 'Faisal Mehmood Khan',
    role: 'Owner, Oleka',
    photo: '/testimonials/faisal.webp',
    link: 'https://www.instagram.com/olekallc/',
  },
  {
    quote:
      'I hired them back in 2022 to design a handbook, and it turned out to be a really good experience. They were easy to work with, open to feedback and understood what I was looking for. I particularly liked how they brought their own creative input while respecting my requirements. I was happy with how the handbook turned out. Definitely worth recommending!',
    name: 'Siddiqui Mehdi',
    role: 'Founder, Advisor Marketing',
    photo: '/testimonials/siddiqui-mehdi.webp',
    link: 'https://www.linkedin.com/in/irtazamehdi/',
  },
];
