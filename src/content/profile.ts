import avatarImg from '@/assets/avatar.webp'

export type Profile = {
  name: string
  role: string
  focus: string
  headline: { lead: string; accent: string }
  avatar: string
}

export const profile: Profile = {
  name: 'Pieter Swillens',
  role: 'Software Engineer',
  focus: 'Backend',
  headline: { lead: 'Software', accent: 'Dev.' },
  avatar: avatarImg,
}
