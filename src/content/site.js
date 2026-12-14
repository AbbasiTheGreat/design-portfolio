// Global site content. Edit text here — components read from this file.

export const brand = {
  name: 'Design Vision',
  tagline: 'Design That Speaks. Vision that Inspires.',
  closingLine: "We don't just create designs. We create identities that leave a lasting impression.",
};

export const contact = {
  // TODO: confirm — the brief lists "hello@designvission@gmail.com", which is not a valid address.
  email: 'designvission@gmail.com',
  phone: '', // e.g. '+92 300 0000000' — hidden while empty
  location: '', // e.g. 'Islamabad, Pakistan' — hidden while empty
  // Paste a Formspree endpoint (https://formspree.io/f/xxxx) to receive form submissions.
  // While empty, the form opens the visitor's email app with the message pre-filled.
  formEndpoint: '',
  budgets: ['Under $1,000', '$1,000 – $3,000', '$3,000 – $7,500', '$7,500+', 'Not sure yet'],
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

// PLACEHOLDER testimonials — replace with real client feedback (3–5 clients).
// `photo` and `linkedin` are optional.
export const testimonials = [
  {
    quote: 'Placeholder — the client’s feedback about working with Design Vision goes here. Two to three sentences reads best.',
    name: 'Client Name',
    role: 'Designation, Company',
    photo: '',
    linkedin: '',
  },
  {
    quote: 'Placeholder — a second client testimonial. Mention the project, the experience and the result.',
    name: 'Client Name',
    role: 'Designation, Company',
    photo: '',
    linkedin: '',
  },
  {
    quote: 'Placeholder — a third client testimonial. Short, specific quotes feel the most authentic.',
    name: 'Client Name',
    role: 'Designation, Company',
    photo: '',
    linkedin: '',
  },
];
