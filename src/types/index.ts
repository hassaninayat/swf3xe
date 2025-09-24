export type Service = {
  id: string
  name: string
  description: string
  icon?: string // lucide icon name, optional
  image?: string // image URL for the service, optional
  link?: string // Optional, route or external url for detail
}

export type Testimonial = {
  id: string
  name: string
  role?: string
  company?: string
  avatarUrl?: string // customer photo, optional
  rating: number // 1-5
  text: string
  date?: string
}

export type FormData = {
  name: string
  email: string
  message: string
}

export type BookingData = {
  name: string
  email: string
  phone?: string
  serviceType?: string
  date: Date | string
  time?: string
  message?: string
}

export type Faq = {
  id: string
  question: string
  answer: string
}

export type TeamMember = {
  id: string
  name: string
  role: string
  image?: string
  bio?: string
  linkedin?: string
  email?: string
}

export type CompanyInfo = {
  name: string
  mission: string
  history: string
  address: string
  phone: string
  email: string
  logoUrl: string
  social?: {
    facebook?: string
    instagram?: string
    linkedin?: string
    twitter?: string
    [key: string]: string | undefined
  }
}

export type Project = {
  id: string
  title: string
  description: string
  images: string[]
  date?: string
  client?: string
  location?: string
  tags?: string[]
  link?: string
}