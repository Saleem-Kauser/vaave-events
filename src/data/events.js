export const CATEGORIES = [
  'All',
  'Technology Workshops',
  'Business Events',
  'Corporate Seminars',
  'Webinars',
  'Training Programs',
  'Networking Events',
];

export const EVENTS = [
  {
    id: 'ai-engineering-workshop-2026',
    title: 'Applied AI & Full-Stack Engineering Workshop',
    category: 'Technology Workshops',
    date: '2026-12-28',
    time: '09:30 AM – 04:30 PM',
    location: 'Chennai',
    venue: 'IIT Madras Research Park, Auditorium B',
    venueAddress: 'Kanagam Road, Taramani, Chennai, Tamil Nadu 600113',
    price: 1499,
    totalSeats: 120,
    availableSeats: 34,
    featured: true,
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80',
    description:
      'A hands-on full-day workshop covering modern web architecture, integrating LLM APIs safely, and deploying production-ready applications.',
    speakers: [
      { name: 'Arjun Subramanian', role: 'Principal Architect, CloudScale' },
      { name: 'Priya Menon', role: 'Staff Engineer, FinStack' },
    ],
    schedule: [
      { time: '09:30 AM', topic: 'Check-in & Morning Coffee' },
      { time: '10:00 AM', topic: 'Modern Frontend & API Patterns' },
      { time: '01:00 PM', topic: 'Networking Lunch' },
      { time: '02:00 PM', topic: 'Live Build: AI-Assisted Workflows' },
      { time: '04:00 PM', topic: 'Q&A & Certificate Distribution' },
    ],
    mapEmbedUrl:
      'https://www.google.com/maps?q=IIT+Madras+Research+Park+Chennai&output=embed',
    organizer: {
      name: 'IIT Madras Research Park',
      whatsappNumber: '919000000001',
      displayPhone: '+91 90000 00001',
      email: 'events@iitm-rp-demo.com',
    },
  },
  {
    id: 'chennai-founders-summit-2026',
    title: 'South India Business & Founders Summit',
    category: 'Business Events',
    date: '2027-01-08',
    time: '10:00 AM – 05:00 PM',
    location: 'Chennai',
    venue: 'ITC Grand Chola, Rajendra Hall',
    venueAddress: 'No. 63, Mount Road, Guindy, Chennai, Tamil Nadu 600032',
    price: 2999,
    totalSeats: 200,
    availableSeats: 58,
    featured: true,
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80',
    description:
      'Connect with SaaS founders, enterprise leaders, and investors for keynotes on scaling B2B products and sustainable growth.',
    speakers: [
      { name: 'Karthik Rajendran', role: 'Managing Partner, Marina Ventures' },
      { name: 'Divya Krishnan', role: 'Co-Founder, PayPulse' },
    ],
    schedule: [
      { time: '10:00 AM', topic: 'Opening Keynote: B2B Growth in 2027' },
      { time: '12:00 PM', topic: 'Founder Panel: Hiring Early Teams' },
      { time: '02:30 PM', topic: 'Breakout Roundtables' },
      { time: '04:30 PM', topic: 'Closing Remarks & Mixer' },
    ],
    mapEmbedUrl:
      'https://www.google.com/maps?q=ITC+Grand+Chola+Chennai&output=embed',
    organizer: {
      name: 'Marina Founders Collective',
      whatsappNumber: '919000000006',
      displayPhone: '+91 90000 00006',
      email: 'summit@marinafounders-demo.com',
    },
  },
  {
    id: 'enterprise-cybersecurity-seminar',
    title: 'Enterprise Cloud & Cybersecurity Seminar',
    category: 'Corporate Seminars',
    date: '2027-01-14',
    time: '02:00 PM – 06:00 PM',
    location: 'Bengaluru',
    venue: 'World Trade Center, Conference Suite 4',
    venueAddress: 'Dr Rajkumar Road, Malleshwaram, Bengaluru, Karnataka 560055',
    price: 999,
    totalSeats: 150,
    availableSeats: 42,
    featured: true,
    image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&q=80',
    description:
      'Practical frameworks for securing cloud infrastructure, zero-trust architecture, and regulatory compliance for growing organizations.',
    speakers: [
      { name: 'Rohan Deshmukh', role: 'CISO, ShieldCore Systems' },
    ],
    schedule: [
      { time: '02:00 PM', topic: 'Threat Landscape Briefing' },
      { time: '03:30 PM', topic: 'Zero-Trust Access Design' },
      { time: '05:00 PM', topic: 'Incident Response Walkthrough' },
    ],
    mapEmbedUrl:
      'https://www.google.com/maps?q=World+Trade+Center+Bengaluru&output=embed',
    organizer: {
      name: 'World Trade Center Bengaluru',
      whatsappNumber: '919000000002',
      displayPhone: '+91 90000 00002',
      email: 'events@wtc-blr-demo.com',
    },
  },
  {
    id: 'product-strategy-webinar',
    title: 'Data-Driven Product Strategy Webinar',
    category: 'Webinars',
    date: '2026-12-23',
    time: '06:30 PM – 08:00 PM',
    location: 'Online',
    venue: 'Live Virtual Session (Zoom link emailed on booking)',
    venueAddress: 'Online Event',
    price: 0,
    totalSeats: 500,
    availableSeats: 185,
    featured: false,
    image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=800&q=80',
    description:
      'Learn how product teams turn user analytics into roadmap priorities without drowning in vanity metrics. Free to attend.',
    speakers: [
      { name: 'Sneha Nair', role: 'VP of Product, MetricFlow' },
    ],
    schedule: [
      { time: '06:30 PM', topic: 'Choosing the Right North Star Metric' },
      { time: '07:15 PM', topic: 'Live Case Study Review' },
      { time: '07:45 PM', topic: 'Audience Q&A' },
    ],
    mapEmbedUrl:
      'https://www.google.com/maps?q=Chennai+Tamil+Nadu&output=embed',
    organizer: {
      name: 'ProductPulse Collective',
      whatsappNumber: '919000000004',
      displayPhone: '+91 90000 00004',
      email: 'webinars@productpulse-demo.com',
    },
  },
  {
    id: 'agile-leadership-training',
    title: 'Agile Project Management & Leadership Training',
    category: 'Training Programs',
    date: '2027-01-20',
    time: '09:00 AM – 05:00 PM',
    location: 'Hyderabad',
    venue: 'T-Hub Phase 2, Innovation Hall',
    venueAddress: 'Raidurgam, Madhapur, Hyderabad, Telangana 500081',
    price: 1999,
    totalSeats: 60,
    availableSeats: 19,
    featured: false,
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80',
    description:
      'An intensive certification-ready training program for engineering leads, scrum masters, and aspiring managers.',
    speakers: [
      { name: 'Vikram Rao', role: 'Agile Coach, DeliveryWorks' },
    ],
    schedule: [
      { time: '09:00 AM', topic: 'Sprint Planning & Estimation' },
      { time: '11:30 AM', topic: 'Stakeholder Communication Lab' },
      { time: '02:00 PM', topic: 'Retrospectives That Drive Action' },
    ],
    mapEmbedUrl:
      'https://www.google.com/maps?q=T-Hub+Hyderabad&output=embed',
    organizer: {
      name: 'T-Hub Hyderabad',
      whatsappNumber: '919000000003',
      displayPhone: '+91 90000 00003',
      email: 'programs@thub-demo.com',
    },
  },
  {
    id: 'tech-leaders-networking-night',
    title: 'Chennai Tech & Design Networking Evening',
    category: 'Networking Events',
    date: '2027-01-04',
    time: '05:30 PM – 08:30 PM',
    location: 'Chennai',
    venue: 'The Park, Rooftop Lounge',
    venueAddress: '601 Anna Salai, Near US Embassy, Chennai, Tamil Nadu 600006',
    price: 499,
    totalSeats: 80,
    availableSeats: 27,
    featured: false,
    image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=800&q=80',
    description:
      'Meet developers, UI/UX designers, recruiters, and founders over evening refreshments and lightning talks.',
    speakers: [
      { name: 'Meenakshi Iyer', role: 'Design Lead, CraftGrid' },
    ],
    schedule: [
      { time: '05:30 PM', topic: 'Open Networking & Refreshments' },
      { time: '06:30 PM', topic: 'Lightning Talks (5 mins each)' },
      { time: '07:30 PM', topic: 'Mixer & Wrap-up' },
    ],
    mapEmbedUrl:
      'https://www.google.com/maps?q=The+Park+Hotel+Anna+Salai+Chennai&output=embed',
    organizer: {
      name: 'Chennai Tech Forum',
      whatsappNumber: '919000000005',
      displayPhone: '+91 90000 00005',
      email: 'connect@chennaitech-demo.com',
    },
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Ananya Venkatesh',
    role: 'Frontend Engineer, Zoho',
    quote:
      'The Applied AI workshop was one of the most practical sessions I attended this year. Booking took under a minute and the venue directions were spot on.',
  },
  {
    id: 2,
    name: 'Siddharth Balaji',
    role: 'Operations Manager, Freshworks',
    quote:
      'Our team booked five seats for the Agile Leadership program and got instant confirmation via WhatsApp. Clean experience from start to finish.',
  },
  {
    id: 3,
    name: 'Neha Sharma',
    role: 'Product Manager, Razorpay',
    quote:
      'Great mix of speakers and genuine networking opportunities. The filtering made it effortless to find events happening in our city.',
  },
];