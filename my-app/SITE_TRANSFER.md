# JKKNIU-SDC Website Transfer Document

This document captures the **content, information architecture, page structure, people, data, and functional inventory** of the current JKKNIU-SDC website so it can be transferred into a new website. It intentionally excludes design, UI, UX, and aesthetic recommendations.

---

## 1. Site Identity

| Field | Value |
|---|---|
| Site name | JKKNIU-SDC |
| Full name | Jatiya Kabi Kazi Nazrul Islam University - Skill Development Club |
| Short description | The official website of JKKNIU-SDC — empowering students at Jatiya Kabi Kazi Nazrul Islam University through innovation, leadership, and collaboration. |
| Open Graph title | JKKNIU-SDC \| Student Development Club |
| Open Graph description | Empowering students through innovation, leadership, and community. |
| Keywords | JKKNIU, SDC, student club, university, Bangladesh |
| Established | March 13, 2018 |
| Institution | Jatiya Kabi Kazi Nazrul Islam University (JKKNIU) |
| Location | Jatiya Kabi Kazi Nazrul Islam University Campus, Trishal, Mymensingh-2220, Bangladesh |
| Primary email | jkkniusdc@gmail.com |
| Phone | 01792485527 |
| Office hours | Saturday – Thursday, 10:00 AM – 4:00 PM |
| Logo asset | `/jkkniu-sdc transparent logo.png` |

---

## 2. Navigation & Information Architecture

### 2.1 Primary Navigation (Navbar)

| Label | Route |
|---|---|
| About | `/about` |
| Committee | `/committee` |
| Events | `/events` |
| Partners | `/partners` |
| Membership | `/membership` |
| Gallery | `/gallery` |
| Blog | `/blog` |
| Contact | `/contact` |

### 2.2 Navbar CTAs / Utility Links

| Condition | Label | Route |
|---|---|---|
| Logged out | Sign in | `/login` |
| Logged in | Profile | `/profile` |
| Always | Join Now / Join JKKNIU-SDC | `/membership` |
| Mobile logged out | Sign in to your account | `/login` |
| Mobile logged in | Manage Profile | `/profile` |

### 2.3 Footer Navigation

**Explore**
- About — `/about`
- Committee — `/committee`
- Events — `/events`
- Gallery — `/gallery`
- Blog — `/blog`

**Connect**
- Join the Club — `/membership`
- Partner With Us — `/partners`
- Alumni Network — `/alumni`
- Contact — `/contact`

**Contact**
- Address: Jatiya Kabi Kazi Nazrul Islam University Campus, Trishal, Mymensingh
- Email: jkkniusdc@gmail.com

**Legal / Utility**
- Privacy — `/privacy`
- Terms — `/terms`
- Copyright: `© {current year} JKKNIU-SDC. All rights reserved.`

### 2.4 Social Links

| Platform | URL | Location |
|---|---|---|
| Facebook | https://www.facebook.com/sdc.jkkniu/ | Footer, Contact page |
| LinkedIn | `#` (placeholder) | Footer |
| LinkedIn | https://linkedin.com (generic placeholder) | Contact page |
| Twitter/X | `#` (placeholder) | Footer |
| Twitter/X | https://twitter.com (generic placeholder) | Contact page |

**Note:** Social URLs are inconsistent/placeholders in some locations. Confirm canonical social profiles before transfer.

---

## 3. Route / Page Inventory

### 3.1 Implemented Pages

| Route | File | Purpose / Notes |
|---|---|---|
| `/` | `src/app/page.tsx` | Home/landing page with hero, stats, features, events preview, partner strip, gallery highlights, CTA. |
| `/about` | `src/app/about/page.tsx` | Club history, mission, vision, constitution download, historical leadership, alumni/success story. |
| `/committee` | `src/app/committee/page.tsx` | Current executive committee and previous committee archive. |
| `/events` | `src/app/events/page.tsx` | Event listing with upcoming/past sections, category filter UI, stats, partner CTA. |
| `/partners` | `src/app/partners/page.tsx` | Partner tiers, benefits, partnership enquiry form. |
| `/membership` | `src/app/membership/page.tsx` | Benefits, tiers, application form, FAQ, CTA. |
| `/gallery` | `src/app/gallery/page.tsx` | Gallery items with year filter UI and load-more UI. |
| `/blog` | `src/app/blog/page.tsx` | Featured post, post grid, newsletter signup. |
| `/contact` | `src/app/contact/page.tsx` | Contact form, contact info, social links, location/map placeholder. |
| `/login` | `src/app/login/page.tsx` | User sign-in form; links to forgot password and membership application. |
| `/profile` | `src/app/profile/page.tsx` | Auth-protected profile page; loads user from DB and renders editable profile form. |

### 3.2 Referenced but Not Implemented in App Router

These routes are linked in the UI/content but no corresponding page file exists in `src/app`:

| Referenced Route | Referenced From | Status / Note |
|---|---|---|
| `/alumni` | Footer "Alumni Network" | Missing page. |
| `/events/archive` | Events page "Browse Full Archive" button | Missing page. |
| `/events/[id]` / `/events/{event.id}` | Event cards "View Details" links | Missing dynamic route. |
| `/blog/[slug]` / `/blog/{slug}` | Blog featured/card "Read Article"/"Read more" links | Missing dynamic route. |
| `/profile/[id]` | Committee member "View Full Profile" links | Missing dynamic route. |
| `/privacy` | Footer | Missing page. |
| `/terms` | Footer | Missing page. |
| `/forgot-password` | Login page | Missing page. |
| `/assets/constitution.pdf` | About page constitution download | Referenced asset; not present in `public/`. |

---

## 4. Page-by-Page Content Inventory

## 4.1 Home (`/`)

### Hero
- Eyebrow: `Jatiya Kabi Kazi Nazrul Islam University-Skill Development Club`
- Headline: `Time to Move`
- Supporting text: `Established on March 13, 2018, at Jatiya Kabi Kazi Nazrul Islam University. Our core focus is transforming students into expert, adept human resources capable of contributing their excellence anywhere in the world.`
- Primary CTA: `Apply for Membership` → `/membership`
- Secondary CTA: `Browse Events` → `/events`

### Stats
| Value | Label |
|---|---|
| 500+ | Active members |
| 100+ | Events hosted |
| 2018 | Year Established |
| Job Fairs | Career pipelines |

### "What We Do" / Features
Section label: `What We Do`  
Heading: `Everything you need to grow.`  
Link: `About JKKNIU-SDC` → `/about`

| Title | Description |
|---|---|
| Communication & Public Speaking | Master the art of articulating ideas and speaking confidently in front of any audience. |
| Leadership & Team Management | Gain hands-on experience by taking on executive roles and managing dynamic teams. |
| Corporate Networking | Build meaningful connections with industry leaders, alumni, and top MNCs across Bangladesh. |
| Problem Solving & Decision Making | Tackle real-world business cases and sharpen your analytical and strategic thinking. |
| Hard Skills Development | Acquire essential technical skills, from Microsoft Office proficiency to modern design tools. |
| Career Pipelines | Direct access to exclusive job fairs and recruitment opportunities from our corporate partners. |

### Events Preview
Section label: `Events`  
Heading: `Experiences that matter.`  
Link: `All events` → `/events`

| Status | Date | Category | Title | Description |
|---|---|---|---|---|
| Past | TBA | Competition | BizCase 2026 | Our flagship business case competition with a massive 1 Lakh BDT prize pool, challenging students to solve real-world corporate problems. Supported by SR Dream IT, US-Bangla, and TBS. |
| Past | July 30, 2023 | Job Fair | JKKNIU Job Fair 2023 | A massive networking and recruitment event bridging talented individuals in the Mymensingh region with leading startups, MNCs, and non-profits, in association with Excellence Bangladesh. |
| Past | Past Event | Competition | BizCase 2020 | A massive success drawing over 370 teams from more than 65 universities across the country to showcase their analytical abilities. |
| Upcoming | July 24, 2025 | Competition | CV Writing Competition 4.0 | Registration is Open Now! Enhance your professional profile and stand out to top recruiters in our premier CV writing challenge. |

### Partner Strip / Corporate Network
Section label: `Corporate Network`  
Heading: `Trusted by Top Organizations.`  
Text: `We have proudly collaborated and signed MoUs with major MNCs and corporate companies to pave the way for youth skill development, research, and innovation.`  
CTA: `Partner with us` → `/partners`

Displayed organizations:
- AKIJ Resource
- Rise Above All
- AKIJ iBOS
- Excellence Bangladesh
- The Business Standard
- US-Bangla Airlines

### Gallery Highlights
Section label: `Moments`  
Heading: `Latest Highlights`

| Image | Alt / Caption |
|---|---|
| `/images/cv-writing.jpg` | CV Writing Competition |
| `/images/alumni-meetup.jpg` | Alumni Meetup |
| `/images/mou-signing.jpg` | MoU Signing |
| `/images/new-year-2026.jpg` | Happy New Year 2026 |
| `/images/recap-2025.jpg` | 2025 Recap |

### Final CTA
Eyebrow: `Join the Club`  
Heading: `Your next opportunity starts here.`  
Primary CTA: `Apply Now` → `/membership`  
Secondary CTA: `Learn more` → `/about`

---

## 4.2 About (`/about`)

### Header
- Title: `About the Club`
- Intro: `Discover our history, our mission, and the principles that guide our community of student leaders.`

### History
- `Established on March 13, 2018, the Jatiya Kabi Kazi Nazrul Islam University Skill Development Club (JKKNIU-SDC) was founded with a singular vision: to bridge the gap between academic theory and real-world corporate expectations.`
- `What started as a small group of passionate students has grown into a nationwide skill development movement. The club organizes workshops, inter-university competitions, seminars, and national-level events to transform students into expert, adept human resources capable of contributing their excellence anywhere in the world.`

### Mission
`To make students aware of how to become a valuable resource and to provide them with specialized programs for skill development. The ultimate objective is to produce adept and expert human resources.`

### Vision
`To ignite a widespread skill development movement that begins at JKKNIU and expands across the entire country. The organization envisions transforming the younger generation into expert human resources dedicated to contributing to the nation's development.`

### Constitution
- Text: `The University Club operates under a strict constitution that governs our operations, elections, and member responsibilities. We believe in complete transparency and accountability.`
- CTA: `Download Constitution PDF` → `/assets/constitution.pdf` (target blank)
- **Transfer note:** referenced file not found in `public/assets/constitution.pdf`.

### Historical Leadership (Sidebar)
| Name | Role / Context |
|---|---|
| Ibnul Haider Nakib | Founding President |
| Sohel Sadman Islam | President (Job Fair 2023) |
| Md. Abdul Awaul | President (Bizcase 2025) |

### Alumni & Success Stories (Sidebar)
| Name | Note |
|---|---|
| Farjana Akter Rakhi | Successful Corporate Career |

---

## 4.3 Committee (`/committee`)

### Header
- Title: `Executive Committee`
- Intro: `Meet the dedicated student leaders driving the University Club forward.`

### Current Committee
- Session label: `2026–2027 Session`
- Section heading: `Current Committee`

| Name | Role | Email | LinkedIn | Profile Link | Image |
|---|---|---|---|---|---|
| Aktab Uddin Sarwar | President | contact@jkkniu-sdc.edu | # | `/profile/1` | empty |
| Shahjalal Ahmed Nishat | Vice President | contact@jkkniu-sdc.edu | # | `/profile/2` | empty |
| Shahadat Hossain Monna | General Secretary (Strategic) | contact@jkkniu-sdc.edu | # | `/profile/3` | empty |
| Md. Habibur Rahman | General Secretary (Operation) | contact@jkkniu-sdc.edu | # | `/profile/4` | empty |
| Mst. Sifat Khanom | Treasurer | contact@jkkniu-sdc.edu | # | `/profile/5` | empty |
| Asadur Rahman Robiul | Joint Secretary | contact@jkkniu-sdc.edu | # | `/profile/6` | empty |
| Md. Abrar Hasan | Organizing Secretary | contact@jkkniu-sdc.edu | # | `/profile/7` | empty |
| Md. Rabby Hossen | Organizing Secretary | contact@jkkniu-sdc.edu | # | `/profile/8` | empty |

**Transfer notes:**
- All current committee emails are placeholders (`contact@jkkniu-sdc.edu`).
- All LinkedIn links are placeholders (`#`).
- Profile links point to `/profile/{id}` dynamic routes that are not implemented.
- Role naming has minor inconsistency: `General Secretary (Operation)` in current committee vs `General Secretary (Operations)` in previous committee.

### Previous Committees Archive
Section label: `Historical Archive`  
Heading: `Previous Committees`

#### 2025–2026
| Name | Role |
|---|---|
| Md. Mostakim | President |
| Sadia Afrin Salvy | Vice-President |
| Samiul Islam | Vice-President |
| Mahmud Hasan | Vice-President |
| Belal Hasan Shawon | General Secretary (Strategic) |
| Mst. Moriyam Akter Tania | General Secretary (Operations) |
| Faizul Islam Nayem | Treasurer |
| Mahajabin Fariha | Joint Secretary |
| Rabea Akter Umi | Joint Secretary |
| Rijve Ahmed | Organising Secretary |
| Md Habibur Rahman | Organising Secretary |

---

## 4.4 Events (`/events`)

### Header / Hero
- Eyebrow: `What We're Up To`
- Title: `Events & Programs`
- Intro: `From national summits to intensive workshops — JKKNIU-SDC runs year-round programs that challenge, connect, and elevate our community.`

### Stats Displayed
| Value | Label |
|---|---|
| 6 | Upcoming Events (computed from event data) |
| 1,000+ | Total Attendees |
| 30+ | Events Hosted |

### Filter Tabs (UI labels present)
`All`, `Summit`, `Workshop`, `Competition`, `Career`

**Transfer note:** Filter buttons are present but no client-side filtering logic is implemented in the current page.

### Event Data

#### Upcoming
| ID | Title | Category | Date | Location | Attendees | Description | Image |
|---|---|---|---|---|---|---|---|
| bizcase-2025 | BizCase 2025 | Competition | TBA | JKKNIU | Expected 400+ teams | Step into the boardroom of tomorrow. BizCase 2025 is the ultimate proving ground for aspiring strategists and problem-solvers. Tackle complex, real-world corporate dilemmas, test your analytical prowess under pressure, and pitch your solutions to industry veterans. It’s time to move beyond the textbook—are you ready to crack the case? | none |
| soft-skill-fest | Soft Skill Fest | Workshop | TBA | JKKNIU Campus | 200+ expected | Technical knowledge gets you the interview; soft skills get you the job. Dive into an immersive experience dedicated to the unwritten rules of success. From high-impact communication to emotional intelligence and leadership modules, equip yourself with the essential interpersonal tools that set true leaders apart. | none |
| national-event-rise-above-all | National Event & Rise Above All | Summit | TBA | JKKNIU Campus | 1000+ expected | Ambition has no limits, and neither should your platform. Our National Events are designed to unite the brightest minds from across the country in a celebration of youth leadership and innovation. Compete on a grand scale, connect with visionaries, and rise above the rest to show the nation what true potential looks like. | none |
| futurenation-future-makers | Futurenation & Future Makers | Workshop | TBA | JKKNIU Campus | 300+ expected | The future isn't something you wait for; it's something you build. Join a community of forward-thinkers dedicated to modern career tools and continuous learning. Empower yourself with the real-world exposure needed to navigate the challenges of tomorrow and become a true architect of progress. | none |
| cv-writing-4 | CV Writing Competition 4.0 | Competition | Deadline: July 24, 2025 | Online | Open for all students | Registration is Open Now! Enhance your professional profile and stand out to top recruiters in our premier CV writing challenge. | `/images/cv-writing.jpg` |
| farewell-alumni-meetup | Farewell & Alumni Meet Up | Networking | December 5 | JKKNIU Campus | Members & Alumni | Join us for an evening of nostalgia and networking as we bid farewell to our graduating members and welcome our esteemed alumni back to the campus. | `/images/alumni-meetup.jpg` |

#### Past
| ID | Title | Category | Date | Location | Attendees | Description | Image |
|---|---|---|---|---|---|---|---|
| career-job-fairs | Career & Job Fairs | Career | July 30, 2023 | JKKNIU Campus | 500+ attendees | Bridge the gap between your academic journey and your professional future. Our flagship career initiatives—bringing together top-tier associate corporate partners, exclusive hiring opportunities, and designated speaker panels—are engineered to launch careers. Connect directly with industry leaders and step confidently into the corporate world. | none |
| bizcase-2020 | BizCase 2020 | Competition | 2020 | JKKNIU / Online | 370+ teams | A massive success drawing over 370 teams from more than 65 universities, challenging the next generation of business leaders to solve real-world corporate problems. | none |

### Events CTA
- Eyebrow: `Partner With Us`
- Heading: `Want to host an event?`
- Text: `We partner with organizations, companies, and universities to co-host impactful programs. Reach out and let's build something great together.`
- CTA: `Get in Touch` → `/contact`
- Secondary CTA: `Learn About Us` → `/about`

**Transfer notes:**
- "View Details" on every event card links to `/events/{id}`; dynamic event detail pages are not implemented.
- "Browse Full Archive" links to `/events/archive`; not implemented.
- Event data contains possible inconsistencies to review during transfer: `BizCase 2025` is listed as upcoming, while home page lists `BizCase 2026` as past with 1 Lakh BDT prize pool; `CV Writing Competition 4.0` has deadline July 24, 2025 but is marked upcoming.

---

## 4.5 Partners (`/partners`)

### Hero
- Eyebrow: `Industry Collaboration`
- Title: `Partners & Sponsors`
- Intro: `We collaborate with leading companies and organisations to bring real-world opportunities to our students. Together, we build a stronger tech ecosystem in Bangladesh.`
- CTA: `Become a Partner` → `#become-partner`

### Partner Tiers (Current Placeholder Data in Code)

#### Platinum
- TechVentures BD
- InnovateBD

#### Gold
- StartupHub
- CodeLab
- NexGen

#### Silver
- DigiSoft
- FutureTech
- ByteForge
- CloudPeak

**Transfer note:** These tiered partner names appear to be placeholder/sample data in the partners page, while the home page and event copy reference real organizations (AKIJ Resource, Rise Above All, AKIJ iBOS, Excellence Bangladesh, The Business Standard, US-Bangla Airlines, SR Dream IT, etc.). Reconcile before migration.

### "Why Partner With Us?" Benefits
| Title | Description |
|---|---|
| Brand Exposure | Reach 500+ active students and 2,500+ alumni across Bangladesh's growing tech community. |
| Talent Pipeline | Connect directly with top engineering and business students for internships and full-time roles. |
| Community Impact | Contribute to Bangladesh's next generation of innovators and demonstrate your CSR commitment. |

### Partnership Enquiry Form
Section label: `Partnership Enquiry`  
Heading: `Become a Partner`  
Intro: `Fill out the form below and our partnership team will get back to you within 2 business days.`

| Field | Type | Placeholder / Options |
|---|---|---|
| Your Name | text | Full name |
| Company | text | Company name |
| Email Address | email | you@company.com |
| Message | textarea | Tell us about your partnership goals... |
| Submit | button | Submit Enquiry |

**Transfer note:** Form has `method="POST"` but no action/handler; currently not wired to backend.

---

## 4.6 Membership (`/membership`)

### Hero
- Eyebrow: `Membership`
- Title: `Join JKKNIU-SDC`
- Intro: `Become part of a passionate community of developers, designers, and innovators shaping the future of technology at JKKNIU. Your journey starts here.`
- Primary CTA: `Apply Now` → `#apply`
- Secondary CTA: `View Tiers` → `#tiers`

### Why Join / Benefits
| Title | Description |
|---|---|
| Network with 500+ Members | Connect with a thriving community of students, alumni, and tech enthusiasts across disciplines. |
| Access Exclusive Workshops | Attend hands-on workshops, seminars, and boot camps led by industry experts and senior members. |
| Industry Connections | Meet recruiters, attend company visits, and gain real-world exposure that bridges campus and career. |
| Leadership Opportunities | Take on executive roles, lead projects, and build the soft skills that define tomorrow's tech leaders. |

### Membership Tiers

#### General Member
- Label: `General`
- Price: `Free / semester`
- Description: `Open to all enrolled JKKNIU students.`
- Benefits:
  - Access to all club events & seminars
  - Club community Discord & forum access
  - Monthly newsletter & resources
  - Participation in hackathons & contests
  - Official JKKNIU-SDC membership certificate
- CTA: `Apply as General Member` → `#apply`

#### Executive Member
- Label: `Executive`
- Badge: `Most Sought`
- Price: `By Selection`
- Description: `For committed members ready to lead.`
- Benefits:
  - Everything in General Membership
  - Voting rights & committee participation
  - Exclusive leadership training sessions
  - Priority workshop & bootcamp seats
  - Direct mentorship from senior executives
  - Featured profile on the club website
  - Co-lead club projects & initiatives
- CTA: `Apply as Executive Member` → `#apply`

### Application Form
Intro: `Fill in the form below and our team will get back to you within 7 working days.`

| Field | Type | Required | Placeholder / Options |
|---|---:|:---:|---|
| Full Name | text | Yes | e.g. Shahjalal Ahmed Nishat |
| Student ID | text | Yes | e.g. 2021-CSE-001 |
| Department | select | Yes | Computer Science & Engineering; Electrical & Electronic Engineering; Mathematics; Physics; Chemistry; English; Economics; Other |
| Year / Semester | select | Yes | 1st Year 1st Semester through 4th Year 2nd Semester |
| Email Address | email | Yes | you@example.com |
| Phone Number | tel | Yes | +880 1XXX-XXXXXX |
| Why do you want to join JKKNIU-SDC? | textarea | Yes | Tell us about your motivation, skills, and what you hope to contribute… |
| Membership Type | radio | Yes | General Member (default), Executive Member (by selection) |
| Submit | button | — | Submit Application |

**Transfer note:** Form has `action="#" method="POST"` and no backend integration.

### FAQ
| Question | Answer |
|---|---|
| Who can apply for membership? | Any currently enrolled student of Jatiya Kabi Kazi Nazrul Islam University (JKKNIU) is eligible to apply for General Membership, regardless of department or year. |
| Is there a membership fee? | General Membership is completely free. Executive Membership is by selection based on dedication, skill, and contribution to the club — there is no monetary fee for either tier. |
| How are Executive Members selected? | Executive Members are selected by the current committee through a review process that evaluates your application, activity in the club, and demonstrated leadership or technical skills. |
| When does the membership cycle run? | Membership applications are typically open at the start of each academic semester. Once you apply, you will receive a confirmation email with next steps within 7 working days. |

### Bottom CTA
- Heading: `Ready to be part of something great?`
- Text: `Join hundreds of students already building skills, friendships, and careers at JKKNIU-SDC.`
- CTA: `Apply Now — It's Free` → `#apply`

---

## 4.7 Gallery (`/gallery`)

### Header
- Eyebrow: `JKKNIU-SDC`
- Title: `Gallery`
- Intro: `Moments from our events and activities`

### Filter UI
- Buttons present: `All`, `2026`, `2025`, `2024`, `2023`
- **Transfer note:** No filtering logic implemented; buttons are static UI.

### Gallery Items (Current Placeholder Content)
| ID | Label | Year | Layout Note |
|---:|---|---:|---|
| 1 | Tech Summit 2026 | 2026 | normal |
| 2 | Hackathon 2026 | 2026 | normal |
| 3 | Orientation 2026 | 2026 | tall/row-span |
| 4 | Workshop 2025 | 2025 | normal |
| 5 | Hackathon 2025 | 2025 | normal |
| 6 | Annual Fest 2025 | 2025 | tall/row-span |
| 7 | Seminar 2025 | 2025 | normal |
| 8 | Robotics Expo 2024 | 2024 | normal |
| 9 | Code Camp 2024 | 2024 | tall/row-span |
| 10 | CTF Challenge 2024 | 2024 | normal |
| 11 | Inauguration 2023 | 2023 | normal |
| 12 | Founding Day 2023 | 2023 | tall/row-span |

**Transfer note:** Gallery uses gradient placeholders with "SDC" watermark, not real photos (except homepage highlights use real images in `public/images/`).

### Load More
- Button: `Load More` → `/gallery` (self-link, no pagination logic)

---

## 4.8 Blog (`/blog`)

### Header
- Eyebrow: `JKKNIU-SDC`
- Title: `Blog & News`
- Intro: `Stories, event recaps, tutorials, and announcements from the Software Development Club of Jatiya Kabi Kazi Nazrul Islam University.`

### Featured Post
| Field | Value |
|---|---|
| Category | Event Recap |
| Date | July 15, 2026 |
| Title | Recap: Tech Summit 2025 — Our Biggest Event Yet |
| Excerpt | More than 400 students, industry professionals, and faculty gathered for JKKNIU-SDC's annual Tech Summit. From keynote speeches to live hackathon rounds, here's everything that happened over those two unforgettable days. |
| Author | Aktab Uddin Sarwar |
| Author role | President, JKKNIU-SDC |
| Slug / Link | `/blog/recap-tech-summit-2025` |
| CTA | Read Article |

### Post Grid
| Category | Date | Title | Excerpt | Author | Slug / Link |
|---|---|---|---|---|---|
| Career | July 10, 2026 | How to Build Your Career Network as a University Student | Practical tips on LinkedIn, alumni outreach, and making the most of campus events to land your dream internship. | Shahjalal Ahmed Nishat | `/blog/build-career-network-university-student` |
| Competition | June 28, 2026 | Hackathon Season 3: Winners and Highlights | Team Quantum claimed the top prize with an AI-powered crop disease detector. Relive the 36-hour sprint! | SDC Editorial | `/blog/hackathon-season-3-winners` |
| Club News | June 10, 2026 | SDC Welcomes 2026-2027 Strategic Committee | Meet the newly elected committee members who will lead JKKNIU-SDC through an exciting new academic year. | Aktab Uddin Sarwar | `/blog/sdc-welcomes-2026-2027-committee` |
| Workshop | May 22, 2026 | Workshop Recap: Web Development Bootcamp | Over three weekends, 60 participants went from zero to deploying their first full-stack Next.js applications. | SDC Tech Wing | `/blog/web-development-bootcamp-recap` |
| Alumni | May 5, 2026 | Interview with Our Alumni: Life After JKKNIU-SDC | Three SDC alumni share how club projects, soft-skill workshops, and networking shaped their tech careers. | SDC Editorial | `/blog/alumni-interview-life-after-sdc` |

### Newsletter Signup
- Eyebrow: `Newsletter`
- Heading: `Stay Updated`
- Text: `Get the latest SDC news, event announcements, and workshop invites delivered straight to your inbox.`
- Field: email (`your@email.com`)
- Button: `Subscribe`
- Note: `No spam, ever. Unsubscribe anytime.`

**Transfer notes:**
- All blog post links point to `/blog/[slug]` routes that are not implemented.
- Newsletter form has no backend integration.

---

## 4.9 Contact (`/contact`)

### Header
- Eyebrow: `Contact Us`
- Title: `Get in Touch`
- Intro: `Have a question, idea, or just want to say hello? We would love to hear from you. Reach out to the JKKNIU-SDC team and we will get back to you as soon as possible.`

### Contact Form
Heading: `Send Us a Message`

| Field | Type | Placeholder / Options |
|---|---|---|
| Full Name | text | Your full name |
| Email Address | email | you@example.com |
| Subject | select | Select a subject...; General Inquiry; Partnership; Membership; Media / Press; Other |
| Message | textarea | Write your message here... |
| Submit | button | Send Message |

**Transfer note:** Form uses `noValidate` and has no action/handler.

### Contact Information
- **Location:** Jatiya Kabi Kazi Nazrul Islam University, Trishal, Mymensingh-2220, Bangladesh
- **Email:** jkkniusdc@gmail.com
- **Phone:** 01792485527
- **Office Hours:** Saturday – Thursday, 10:00 AM – 4:00 PM

### Location Section
- Eyebrow: `Our Location`
- Heading: `Find Us`
- Map placeholder text: `JKKNIU Campus, Trishal` / `Mymensingh-2220, Bangladesh`
- **Transfer note:** No embedded map; placeholder block only.

---

## 4.10 Login (`/login`)

### Purpose
Authentication page for existing users.

### Content / Behavior
- Title: `Welcome back`
- Subtitle: `Sign in to your JKKNIU-SDC account`
- Fields:
  - Email address (`you@example.com`, required)
  - Password (`••••••••`, required, show/hide toggle)
- Link: `Forgot password?` → `/forgot-password` (missing page)
- Submit: `Sign in` / pending state `Signing in...`
- Error message displayed inline on failed login
- Secondary prompt: `Don't have an account? Apply for membership` → `/membership`
- Back link: `Back to Home` → `/`

### Auth Behavior (Implementation)
- Uses credentials login via `loginAction`.
- On success, redirects to `/profile`.
- On failure, returns: `Invalid email or password.`

---

## 4.11 Profile (`/profile`)

### Purpose
Authenticated user profile management.

### Access Control
- Requires authenticated session with email.
- Redirects to `/login` if no session or user not found.

### Content
- Title: `Your Profile`
- Subtitle: `Manage your personal information and preferences.`

### Editable Profile Fields
| Field | Type | Editable | Notes |
|---|---|:---:|---|
| Email Address | email | No | Disabled; taken from user record |
| Full Name | text | Yes |  |
| Phone Number | tel | Yes |  |
| Department | text | Yes |  |
| Bio | textarea | Yes | Placeholder: "Tell us a bit about yourself..." |

### Actions
- `Save Changes` — calls `updateProfile`; success message: `Profile updated successfully!`
- `Sign out` — calls sign out and redirects to `/`

---

## 5. People / Entity Inventory

## 5.1 Current Committee (2026–2027)
- Aktab Uddin Sarwar — President
- Shahjalal Ahmed Nishat — Vice President
- Shahadat Hossain Monna — General Secretary (Strategic)
- Md. Habibur Rahman — General Secretary (Operation)
- Mst. Sifat Khanom — Treasurer
- Asadur Rahman Robiul — Joint Secretary
- Md. Abrar Hasan — Organizing Secretary
- Md. Rabby Hossen — Organizing Secretary

## 5.2 Previous Committee (2025–2026)
- Md. Mostakim — President
- Sadia Afrin Salvy — Vice-President
- Samiul Islam — Vice-President
- Mahmud Hasan — Vice-President
- Belal Hasan Shawon — General Secretary (Strategic)
- Mst. Moriyam Akter Tania — General Secretary (Operations)
- Faizul Islam Nayem — Treasurer
- Mahajabin Fariha — Joint Secretary
- Rabea Akter Umi — Joint Secretary
- Rijve Ahmed — Organising Secretary
- Md Habibur Rahman — Organising Secretary

## 5.3 Historical Leadership / Alumni Mentioned
- Ibnul Haider Nakib — Founding President
- Sohel Sadman Islam — President (Job Fair 2023)
- Md. Abdul Awaul — President (Bizcase 2025)
- Farjana Akter Rakhi — Successful Corporate Career (alumni/success story)

## 5.4 Blog Authors / Credits
- Aktab Uddin Sarwar — President, JKKNIU-SDC / author
- Shahjalal Ahmed Nishat — author
- SDC Editorial — author
- SDC Tech Wing — author

## 5.5 Seeded System User (Development/DB Seed)
| Field | Value |
|---|---|
| Email | admin@admin.com |
| Password | `admin` (seeded, bcrypt-hashed in DB) |
| Name | Admin User |
| Role | admin |
| Bio | System Administrator |

**Transfer note:** This is development seed data from `prisma/seed.ts`; handle securely and do not migrate as-is into production.

---

## 6. Data Model / Functional Structures

## 6.1 Prisma User Model (`prisma/schema.prisma`)
| Field | Type | Attributes / Notes |
|---|---|---|
| id | String | `@id @default(cuid())` |
| email | String | `@unique` |
| password | String | hashed password |
| name | String? | optional |
| bio | String? | optional |
| phone | String? | optional |
| department | String? | optional |
| role | String | default `"user"` |
| createdAt | DateTime | `@default(now())` |
| updatedAt | DateTime | `@updatedAt` |

**DB config:** SQLite (`file:./dev.db`), Prisma client generator `prisma-client-js`.

## 6.2 Auth / Profile Actions
- Login: credential-based; validates email + password against `User`; redirects to `/profile` on success.
- Profile update: authenticated users can update `name`, `bio`, `phone`, `department`.
- Sign out: signs out and redirects to `/`.

## 6.3 Forms Present (Content/Structure)

| Page | Form | Backend Wired | Notes |
|---|---|:---:|---|
| Partners | Partnership enquiry | No | Collects name, company, email, message. |
| Membership | Membership application | No | Collects student/application data and membership type. |
| Blog | Newsletter signup | No | Collects email only. |
| Contact | Contact message | No | Collects name, email, subject, message. |
| Login | Sign in | Yes | Credentials auth via server action. |
| Profile | Profile edit | Yes | Updates user profile fields. |

---

## 7. Assets / Media Inventory

## 7.1 Public Images / Files Present
| Path | Used / Notes |
|---|---|
| `/jkkniu-sdc transparent logo.png` | Navbar, hero, branding. |
| `/images/cv-writing.jpg` | Home highlights, events. |
| `/images/alumni-meetup.jpg` | Home highlights, events. |
| `/images/mou-signing.jpg` | Home highlights. |
| `/images/new-year-2026.jpg` | Home highlights. |
| `/images/recap-2025.jpg` | Home highlights. |
| `/file.svg`, `/globe.svg`, `/next.svg`, `/vercel.svg`, `/window.svg` | Default template assets; no obvious content use. |

## 7.2 Referenced but Missing Assets
| Path | Referenced From |
|---|---|
| `/assets/constitution.pdf` | About page "Download Constitution PDF" |

---

## 8. Content Inconsistencies / Transfer Checks

These are factual inconsistencies observed in the current source; verify before transferring.

1. **BizCase naming/date mismatch:** Home events list includes `BizCase 2026` (Past, TBA) with 1 Lakh BDT prize pool and sponsors SR Dream IT, US-Bangla, TBS; Events page includes `BizCase 2025` (Upcoming, TBA) with different copy.
2. **CV Writing 4.0 timing:** Listed as `Upcoming` with `Deadline: July 24, 2025` on events page and also appears in home events.
3. **Partner data mismatch:** Partners page tier cards use placeholder company names; home/about/events reference real organizations/collaborations (AKIJ Resource, Rise Above All, AKIJ iBOS, Excellence Bangladesh, The Business Standard, US-Bangla Airlines, SR Dream IT).
4. **Social link placeholders:** Footer uses `#` for LinkedIn/Twitter; Contact uses generic `linkedin.com` / `twitter.com` URLs.
5. **Committee contact placeholders:** Current committee emails are `contact@jkkniu-sdc.edu`; LinkedIn links `#`.
6. **Missing linked pages/assets:** `/alumni`, `/events/archive`, `/privacy`, `/terms`, `/forgot-password`, dynamic detail routes, and `/assets/constitution.pdf`.
7. **Stats differ by page/context:** Home shows `500+ Active members`, `100+ Events hosted`; Events shows `1,000+ Total Attendees`, `30+ Events Hosted`; Partners benefit copy mentions `500+ active students and 2,500+ alumni`.
8. **Footer/About copy year:** "since 2018" appears in footer description; About gives exact date March 13, 2018.
9. **Naming variation:** "JKKNIU-SDC" vs "JKKNIU Skill Development Club" vs "Software Development Club" appears in different places (e.g., blog intro/login subtitle say Software Development Club; rest of site says Skill Development Club). Confirm official name.

---

## 9. Suggested Transfer Package (for the New Site)

When moving to the new website, ensure the following are transferred:

- **Brand/content identity:** official name, founding date, mission, vision, contact details, office hours.
- **Navigation map:** primary nav, footer nav, utility/legal links, CTAs.
- **All page content:** home sections, about history/mission/vision, committee rosters, event listings, partner info, membership tiers/FAQ/forms, gallery items, blog posts, contact info.
- **People data:** current committee, previous committee, historical leadership, alumni mentions, blog authors.
- **Structured data/forms:** membership application fields, partnership enquiry fields, contact form fields, newsletter field, profile fields.
- **Assets:** logo, gallery/highlight images, constitution PDF, any real partner logos/photos.
- **Route decisions:** implement or redirect missing linked routes (`/alumni`, `/privacy`, `/terms`, `/forgot-password`, detail pages, archive).
- **Data cleanup:** resolve placeholder contacts/links, inconsistent stats, naming inconsistencies, and event/partner data conflicts before publishing.
