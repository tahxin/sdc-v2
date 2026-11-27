export const site = {
  name: "JKKNIU-SDC",
  fullName: "Jatiya Kabi Kazi Nazrul Islam University Skill Development Club",
  shortDescription:
    "The official website of JKKNIU-SDC — empowering students at Jatiya Kabi Kazi Nazrul Islam University through innovation, leadership, and collaboration.",
  established: "March 13, 2018",
  institution: "Jatiya Kabi Kazi Nazrul Islam University (JKKNIU)",
  location:
    "Jatiya Kabi Kazi Nazrul Islam University Campus, Trishal, Mymensingh-2220, Bangladesh",
  email: "jkkniusdc@gmail.com",
  phone: "01792485527",
  officeHours: "Saturday – Thursday, 10:00 AM – 4:00 PM",
  logo: "/images/jkkniu-sdc-logo.png",
};

export const nav = [
  { label: "About", href: "/about" },
  { label: "Committee", href: "/committee" },
  { label: "Events", href: "/events" },
  { label: "Partners", href: "/partners" },
  { label: "Membership", href: "/membership" },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const footerExplore = [
  { label: "About", href: "/about" },
  { label: "Committee", href: "/committee" },
  { label: "Events", href: "/events" },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
];

export const footerConnect = [
  { label: "Join the Club", href: "/membership" },
  { label: "Partner With Us", href: "/partners" },
  { label: "Alumni Network", href: "/alumni" },
  { label: "Contact", href: "/contact" },
];

export const socialLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/sdc.jkkniu/",
  },
];

export const homeStats = [
  { value: "500+", label: "Active members" },
  { value: "100+", label: "Events hosted" },
  { value: "2018", label: "Year Established" },
  { value: "Job Fairs", label: "Career pipelines" },
];

export const homeFeatures = [
  {
    title: "Communication & Public Speaking",
    description:
      "Master the art of articulating ideas and speaking confidently in front of any audience.",
  },
  {
    title: "Leadership & Team Management",
    description:
      "Gain hands-on experience by taking on executive roles and managing dynamic teams.",
  },
  {
    title: "Corporate Networking",
    description:
      "Build meaningful connections with industry leaders, alumni, and top MNCs across Bangladesh.",
  },
  {
    title: "Problem Solving & Decision Making",
    description:
      "Tackle real-world business cases and sharpen your analytical and strategic thinking.",
  },
  {
    title: "Hard Skills Development",
    description:
      "Acquire essential technical skills, from Microsoft Office proficiency to modern design tools.",
  },
  {
    title: "Career Pipelines",
    description:
      "Direct access to exclusive job fairs and recruitment opportunities from our corporate partners.",
  },
];

export type EventItem = {
  id: string;
  title: string;
  category: string;
  date: string;
  location: string;
  attendees: string;
  description: string;
  image?: string;
  status: "upcoming" | "past";
};

export const events: EventItem[] = [
  {
    id: "bizcase-2025",
    title: "BizCase 2025",
    category: "Competition",
    date: "TBA",
    location: "JKKNIU",
    attendees: "Expected 400+ teams",
    description:
      "Step into the boardroom of tomorrow. BizCase 2025 is the ultimate proving ground for aspiring strategists and problem-solvers. Tackle complex, real-world corporate dilemmas, test your analytical prowess under pressure, and pitch your solutions to industry veterans.",
    status: "upcoming",
  },
  {
    id: "soft-skill-fest",
    title: "Soft Skill Fest",
    category: "Workshop",
    date: "TBA",
    location: "JKKNIU Campus",
    attendees: "200+ expected",
    description:
      "Technical knowledge gets you the interview; soft skills get you the job. Dive into an immersive experience dedicated to the unwritten rules of success, from high-impact communication to emotional intelligence and leadership.",
    status: "upcoming",
  },
  {
    id: "national-event-rise-above-all",
    title: "National Event & Rise Above All",
    category: "Summit",
    date: "TBA",
    location: "JKKNIU Campus",
    attendees: "1000+ expected",
    description:
      "Our national events unite the brightest minds from across the country in a celebration of youth leadership and innovation. Compete on a grand scale, connect with visionaries, and rise above the rest.",
    status: "upcoming",
  },
  {
    id: "futurenation-future-makers",
    title: "Futurenation & Future Makers",
    category: "Workshop",
    date: "TBA",
    location: "JKKNIU Campus",
    attendees: "300+ expected",
    description:
      "The future isn't something you wait for; it's something you build. Join a community of forward-thinkers dedicated to modern career tools, continuous learning, and real-world exposure.",
    status: "upcoming",
  },
  {
    id: "cv-writing-4",
    title: "CV Writing Competition 4.0",
    category: "Competition",
    date: "Deadline: July 24, 2025",
    location: "Online",
    attendees: "Open for all students",
    description:
      "Registration was open for our premier CV writing challenge to help students enhance their professional profile and stand out to top recruiters.",
    image: "/images/cv-writing.jpg",
    status: "past",
  },
  {
    id: "farewell-alumni-meetup",
    title: "Farewell & Alumni Meet Up",
    category: "Networking",
    date: "December 5",
    location: "JKKNIU Campus",
    attendees: "Members & Alumni",
    description:
      "An evening of nostalgia and networking as we bid farewell to graduating members and welcome esteemed alumni back to campus.",
    image: "/images/alumni-meetup.jpg",
    status: "past",
  },
  {
    id: "career-job-fairs",
    title: "Career & Job Fairs",
    category: "Career",
    date: "July 30, 2023",
    location: "JKKNIU Campus",
    attendees: "500+ attendees",
    description:
      "A flagship career initiative bringing together top-tier corporate partners, exclusive hiring opportunities, and speaker panels to launch careers.",
    status: "past",
  },
  {
    id: "bizcase-2020",
    title: "BizCase 2020",
    category: "Competition",
    date: "2020",
    location: "JKKNIU / Online",
    attendees: "370+ teams",
    description:
      "A massive success drawing over 370 teams from more than 65 universities, challenging the next generation of business leaders to solve real-world corporate problems.",
    status: "past",
  },
];

export const homeEventPreview = [
  {
    status: "Past",
    date: "TBA",
    category: "Competition",
    title: "BizCase 2026",
    description:
      "Our flagship business case competition with a massive 1 Lakh BDT prize pool, challenging students to solve real-world corporate problems. Supported by SR Dream IT, US-Bangla, and TBS.",
  },
  {
    status: "Past",
    date: "July 30, 2023",
    category: "Job Fair",
    title: "JKKNIU Job Fair 2023",
    description:
      "A massive networking and recruitment event bridging talented individuals in the Mymensingh region with leading startups, MNCs, and non-profits, in association with Excellence Bangladesh.",
  },
  {
    status: "Past",
    date: "Past Event",
    category: "Competition",
    title: "BizCase 2020",
    description:
      "A massive success drawing over 370 teams from more than 65 universities across the country to showcase their analytical abilities.",
  },
  {
    status: "Upcoming",
    date: "Deadline: July 24, 2025",
    category: "Competition",
    title: "CV Writing Competition 4.0",
    description:
      "Enhance your professional profile and stand out to top recruiters in our premier CV writing challenge.",
  },
];

export const partnerOrganizations = [
  "AKIJ Resource",
  "Rise Above All",
  "AKIJ iBOS",
  "Excellence Bangladesh",
  "The Business Standard",
  "US-Bangla Airlines",
];

export const partnerTiers = [
  {
    tier: "Platinum",
    description: "Strategic partners supporting major JKKNIU-SDC initiatives.",
    partners: ["AKIJ Resource", "Rise Above All"],
  },
  {
    tier: "Gold",
    description: "Key collaborators helping scale student opportunities.",
    partners: ["AKIJ iBOS", "Excellence Bangladesh", "The Business Standard"],
  },
  {
    tier: "Silver",
    description: "Community partners contributing to programs and events.",
    partners: ["US-Bangla Airlines", "SR Dream IT"],
  },
];

export const partnerBenefits = [
  {
    title: "Brand Exposure",
    description:
      "Reach active students and alumni across Bangladesh's growing youth and professional community.",
  },
  {
    title: "Talent Pipeline",
    description:
      "Connect directly with motivated students for internships, recruitment, and campus engagement.",
  },
  {
    title: "Community Impact",
    description:
      "Contribute to the next generation of innovators and demonstrate your commitment to youth development.",
  },
];

export const galleryHighlights = [
  { src: "/images/cv-writing.jpg", alt: "CV Writing Competition" },
  { src: "/images/alumni-meetup.jpg", alt: "Alumni Meetup" },
  { src: "/images/mou-signing.jpg", alt: "MoU Signing" },
  { src: "/images/new-year-2026.jpg", alt: "Happy New Year 2026" },
  { src: "/images/recap-2025.jpg", alt: "2025 Recap" },
];

export type GalleryItem = {
  id: number;
  label: string;
  year: string;
  image?: string;
};

export const galleryItems: GalleryItem[] = [
  { id: 1, label: "CV Writing Competition", year: "2025", image: "/images/cv-writing.jpg" },
  { id: 2, label: "Alumni Meetup", year: "2025", image: "/images/alumni-meetup.jpg" },
  { id: 3, label: "MoU Signing", year: "2025", image: "/images/mou-signing.jpg" },
  { id: 4, label: "Happy New Year 2026", year: "2026", image: "/images/new-year-2026.jpg" },
  { id: 5, label: "2025 Recap", year: "2025", image: "/images/recap-2025.jpg" },
  { id: 6, label: "Tech Summit 2026", year: "2026" },
  { id: 7, label: "Hackathon 2026", year: "2026" },
  { id: 8, label: "Orientation 2026", year: "2026" },
  { id: 9, label: "Workshop 2025", year: "2025" },
  { id: 10, label: "Robotics Expo 2024", year: "2024" },
  { id: 11, label: "Code Camp 2024", year: "2024" },
  { id: 12, label: "Inauguration 2023", year: "2023" },
];

export type CommitteeMember = {
  name: string;
  role: string;
};

export const currentCommittee: CommitteeMember[] = [
  { name: "Aktab Uddin Sarwar", role: "President" },
  { name: "Shahjalal Ahmed Nishat", role: "Vice President" },
  { name: "Shahadat Hossain Monna", role: "General Secretary (Strategic)" },
  { name: "Md. Habibur Rahman", role: "General Secretary (Operation)" },
  { name: "Mst. Sifat Khanom", role: "Treasurer" },
  { name: "Asadur Rahman Robiul", role: "Joint Secretary" },
  { name: "Md. Abrar Hasan", role: "Organizing Secretary" },
  { name: "Md. Rabby Hossen", role: "Organizing Secretary" },
];

export const previousCommittee: CommitteeMember[] = [
  { name: "Md. Mostakim", role: "President" },
  { name: "Sadia Afrin Salvy", role: "Vice-President" },
  { name: "Samiul Islam", role: "Vice-President" },
  { name: "Mahmud Hasan", role: "Vice-President" },
  { name: "Belal Hasan Shawon", role: "General Secretary (Strategic)" },
  { name: "Mst. Moriyam Akter Tania", role: "General Secretary (Operations)" },
  { name: "Faizul Islam Nayem", role: "Treasurer" },
  { name: "Mahajabin Fariha", role: "Joint Secretary" },
  { name: "Rabea Akter Umi", role: "Joint Secretary" },
  { name: "Rijve Ahmed", role: "Organising Secretary" },
  { name: "Md Habibur Rahman", role: "Organising Secretary" },
];

export const historicalLeadership = [
  { name: "Ibnul Haider Nakib", note: "Founding President" },
  { name: "Sohel Sadman Islam", note: "President (Job Fair 2023)" },
  { name: "Md. Abdul Awaul", note: "President (Bizcase 2025)" },
];

export const alumniStories = [
  { name: "Farjana Akter Rakhi", note: "Successful Corporate Career" },
];

export type BlogPost = {
  slug: string;
  category: string;
  date: string;
  title: string;
  excerpt: string;
  author: string;
  authorRole?: string;
  featured?: boolean;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "recap-tech-summit-2025",
    category: "Event Recap",
    date: "July 15, 2026",
    title: "Recap: Tech Summit 2025 — Our Biggest Event Yet",
    excerpt:
      "More than 400 students, industry professionals, and faculty gathered for JKKNIU-SDC's annual Tech Summit. From keynote speeches to live hackathon rounds, here's everything that happened.",
    author: "Aktab Uddin Sarwar",
    authorRole: "President, JKKNIU-SDC",
    featured: true,
  },
  {
    slug: "build-career-network-university-student",
    category: "Career",
    date: "July 10, 2026",
    title: "How to Build Your Career Network as a University Student",
    excerpt:
      "Practical tips on LinkedIn, alumni outreach, and making the most of campus events to land your dream internship.",
    author: "Shahjalal Ahmed Nishat",
  },
  {
    slug: "hackathon-season-3-winners",
    category: "Competition",
    date: "June 28, 2026",
    title: "Hackathon Season 3: Winners and Highlights",
    excerpt:
      "Team Quantum claimed the top prize with an AI-powered crop disease detector. Relive the 36-hour sprint!",
    author: "SDC Editorial",
  },
  {
    slug: "sdc-welcomes-2026-2027-committee",
    category: "Club News",
    date: "June 10, 2026",
    title: "SDC Welcomes 2026-2027 Strategic Committee",
    excerpt:
      "Meet the newly elected committee members who will lead JKKNIU-SDC through an exciting new academic year.",
    author: "Aktab Uddin Sarwar",
  },
  {
    slug: "web-development-bootcamp-recap",
    category: "Workshop",
    date: "May 22, 2026",
    title: "Workshop Recap: Web Development Bootcamp",
    excerpt:
      "Over three weekends, 60 participants went from zero to deploying their first full-stack Next.js applications.",
    author: "SDC Tech Wing",
  },
  {
    slug: "alumni-interview-life-after-sdc",
    category: "Alumni",
    date: "May 5, 2026",
    title: "Interview with Our Alumni: Life After JKKNIU-SDC",
    excerpt:
      "Three SDC alumni share how club projects, soft-skill workshops, and networking shaped their tech careers.",
    author: "SDC Editorial",
  },
];

export const membershipBenefits = [
  {
    title: "Network with 500+ Members",
    description:
      "Connect with a thriving community of students, alumni, and tech enthusiasts across disciplines.",
  },
  {
    title: "Access Exclusive Workshops",
    description:
      "Attend hands-on workshops, seminars, and boot camps led by industry experts and senior members.",
  },
  {
    title: "Industry Connections",
    description:
      "Meet recruiters, attend company visits, and gain real-world exposure that bridges campus and career.",
  },
  {
    title: "Leadership Opportunities",
    description:
      "Take on executive roles, lead projects, and build the soft skills that define tomorrow's leaders.",
  },
];

export const membershipTiers = [
  {
    name: "General Member",
    label: "General",
    price: "Free / semester",
    description: "Open to all enrolled JKKNIU students.",
    benefits: [
      "Access to all club events & seminars",
      "Club community access",
      "Monthly newsletter & resources",
      "Participation in hackathons & contests",
      "Official JKKNIU-SDC membership certificate",
    ],
    cta: "Apply as General Member",
  },
  {
    name: "Executive Member",
    label: "Executive",
    price: "By Selection",
    description: "For committed members ready to lead.",
    benefits: [
      "Everything in General Membership",
      "Voting rights & committee participation",
      "Exclusive leadership training sessions",
      "Priority workshop & bootcamp seats",
      "Direct mentorship from senior executives",
      "Featured profile on the club website",
    ],
    cta: "Apply as Executive Member",
    featured: true,
  },
];

export const membershipFaq = [
  {
    question: "Who can apply for membership?",
    answer:
      "Any currently enrolled student of Jatiya Kabi Kazi Nazrul Islam University (JKKNIU) is eligible to apply for General Membership, regardless of department or year.",
  },
  {
    question: "Is there a membership fee?",
    answer:
      "General Membership is completely free. Executive Membership is by selection based on dedication, skill, and contribution to the club — there is no monetary fee for either tier.",
  },
  {
    question: "How are Executive Members selected?",
    answer:
      "Executive Members are selected by the current committee through a review process that evaluates your application, activity in the club, and demonstrated leadership or technical skills.",
  },
  {
    question: "When does the membership cycle run?",
    answer:
      "Membership applications are typically open at the start of each academic semester. Once you apply, you will receive a confirmation with next steps within 7 working days.",
  },
];
