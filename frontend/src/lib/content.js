import {
  BookOpen, HandHeart, HeartHandshake, Leaf, Lightbulb, Users, HandCoins, Megaphone, Package, Handshake,
  Wrench, GraduationCap, CalendarDays, Scale, Building2,
} from 'lucide-react'

/*
 * Copy below is taken word for word from the original maendeleomapyainitiative.org site
 * (homepage, archived March 2025). Its subpages could not be recovered.
 */
export const ABOUT = {
  registration:
    'Maendeleo Mapya Grassroot Initiative is a Non-Governmental, non-profit, non-denominational and non-political organization established in 2015 in Kenya under Section 10 of the Non-Governmental Act of 1990.',
  work:
    'Maendeleo Mapya Grassroot Initiative works in collaboration with underprivileged in slums, rural and marginalized communities as a development, advocacy and empowerment organization in an effort to empower them to identify cause problem, leverage opportunities and find solutions to alleviate poverty and dependence.',
  programmes:
    'Maendeleo Mapya Grassroot Initiative is dedicated to empowering communities in Kenya through a range of impactful activities. Prioritizing Girl Child and Women empowerment, Promoting Education for ALL, Youths Empowerment, Climate Change and Volunteerism. Through these diverse efforts, we strive to create lasting positive change, promoting inclusivity, education, environmental consciousness, and community-driven development.',
  team:
    'Our team stands as the cornerstone of our organization, embodying a diverse blend of talents, skills, and perspectives that drive our collective success. Committed to a shared vision and mission, our team members bring a wealth of experience and expertise, creating a dynamic synergy that propels us forward.',
  impact:
    'Our impact is not merely measured in numbers but in the transformative change we bring to individuals and communities. Through our initiatives, we have witnessed lives reshaped, communities strengthened, and futures reimagined. Education programs have opened doors to knowledge, empowering individuals to break the cycle of poverty. Health initiatives have enhanced well-being, ensuring access to essential care and promoting healthier lifestyles.',
}

/** Counties where the organisation operates. */
export const AREAS_OF_OPERATION = ['Machakos', 'Kitui', 'Makueni', 'Nairobi', 'Kajiado', 'Taita Taveta']

/** Past community events, from the original site's posters. */
export const EVENTS = [
  {
    title: 'Shona Community Girl Child Empowerment Event',
    date: 'Sunday 8th October',
    venue: 'Kilimani Ward, Nairobi County',
    time: '2:00 PM',
    image: '/community/event-shona-girl-child.webp',
  },
  {
    title: 'Girl Child Empowerment Event',
    date: 'Monday 9th October',
    venue: 'Miwingoni Primary, Mumbuni Ward, Machakos County',
    time: '2:00 PM',
    image: '/community/event-miwingoni-girl-child.webp',
  },
]

export const DONATION_AMOUNTS = Array.from({ length: 20 }, (_, i) => (i + 1) * 50)

/** "Support" options from the original site's support form. */
export const WAYS_TO_HELP = [
  { id: 'donations', icon: HandCoins, title: 'Donations', lead: 'I will donate the sum amount of', options: DONATION_AMOUNTS.map((n) => `$ ${n}`) },
  { id: 'volunteer', icon: HandHeart, title: 'Volunteer your Time' },
  { id: 'awareness', icon: Megaphone, title: 'Spread Awareness', lead: 'I will assist in spreading awareness',
    options: ['Print Posters and handbills/Flyers', 'Share and Promote online on social Media', 'Other Media and Means of promotion'] },
  { id: 'in-kind', icon: Package, title: 'In-Kind Donations', lead: 'Happy to give in-kind donation of',
    options: ['Food', 'Water', 'Cloth', 'Shoes', 'Water Tanks', 'Domestic Animals', 'Others'] },
  { id: 'partnerships', icon: Handshake, title: 'Partnerships and Collaborations' },
  { id: 'skills', icon: Wrench, title: 'Skill-based Support', lead: 'I am Talented in',
    options: ['Mentorship skills', 'Drama and acting skills', 'Training skills', 'Sporting skills', 'Public speaking skills', 'Entrepreneurial skills'] },
  { id: 'sponsorship', icon: GraduationCap, title: 'Sponsorship', lead: 'I will be glad to sponsor',
    options: ['Primary School Fees', 'Junior Secondary School Fees', 'Secondary Schools Fees', 'College and University Fees', 'Schools Books', 'School Uniforms'] },
  { id: 'events', icon: CalendarDays, title: 'Attend and Promote Events', lead: 'I will attend and promote the events',
    options: ['Print Banners', 'Print Posters and handbills/Flyers', 'T-shirt printing', 'Share and Promote online on social Media', 'Radio Adverts', 'TV Adverts', 'Other Media and Means of promotion'] },
  { id: 'advocacy', icon: Scale, title: 'Advocacy' },
  { id: 'csr', icon: Building2, title: 'Encourage Corporate Social Responsibility (CSR)' },
]

export const CONTACT_METHODS = ['Email', 'Phone call', 'Telegram', "What's App", 'SMS Text']

/** Community programme areas. Shared by the navbar, home page and programmes page. */
export const PROGRAMMES = [
  {
    id: 'girl-child-and-women',
    icon: HeartHandshake,
    title: 'Girl Child and Women Empowerment',
    text: 'Supporting girls and women with opportunities to learn, build confidence and take part in community life.',
    image: '/community/school-visit.webp',
  },
  {
    id: 'education-for-all',
    icon: BookOpen,
    title: 'Promoting Education for All',
    text: 'Encouraging access to learning and helping young people stay engaged in education.',
    image: '/community/classroom-session.webp',
  },
  {
    id: 'talent-development',
    icon: Lightbulb,
    title: 'Talent Development',
    text: 'Creating space for people to discover their strengths and grow their skills and talents.',
    image: '/community/youth-sports.webp',
  },
  {
    id: 'climate-change',
    icon: Leaf,
    title: 'Climate Change',
    text: 'Building awareness and encouraging practical care for the environment in local communities.',
    image: '/community/community-gathering.webp',
  },
  {
    id: 'youth-empowerment',
    icon: Users,
    title: 'Youth Empowerment',
    text: 'Helping young people develop skills, confidence and a voice in shaping their futures.',
    image: '/community/student-outreach.webp',
  },
  {
    id: 'volunteerism',
    icon: HandHeart,
    title: 'Volunteerism',
    text: 'Bringing people together to share their time, experience and skills in support of community initiatives.',
    image: '/community/community-meal.webp',
  },
]

export const COMMUNITY_PHOTOS = [
  { src: '/community/community-meal.webp', alt: 'Children sharing a meal with a community volunteer', caption: 'Sharing a meal together' },
  { src: '/community/student-outreach.webp', alt: 'Students celebrating together at an outdoor community event', caption: 'Celebrating young learners' },
  { src: '/community/classroom-session.webp', alt: 'Young people gathered for a classroom learning session', caption: 'Learning together' },
  { src: '/community/community-gathering.webp', alt: 'Community members gathered outdoors', caption: 'Community in conversation' },
  { src: '/community/youth-sports.webp', alt: 'Young footballers standing together in their team uniforms', caption: 'Growing through sport' },
  { src: '/community/school-visit.webp', alt: 'Children and a volunteer during a school visit', caption: 'Supporting students' },
  { src: '/community/sanitary-pad-drive.webp', alt: 'A volunteer handing sanitary products to a young woman', caption: 'Ending period poverty' },
]
