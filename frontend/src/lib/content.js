import { BookOpen, HandHeart, HeartHandshake, Leaf, Lightbulb, Users } from 'lucide-react'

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
]
