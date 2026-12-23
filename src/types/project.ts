export interface Project {
  name: string
  sector: string
  description: string
  tech: string[]
  accent: string
  position: string
  size: number
  githubUrl?: string
  websiteUrl?: string
  presentationUrl?: string
  imageUrl?: string
  images?: string[]
}