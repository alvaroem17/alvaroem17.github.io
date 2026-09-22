export interface SocialLink {
  name: string
  url: string
}

const defined: SocialLink[] = [
  { name: 'Instagram', url: import.meta.env.PUBLIC_SOCIAL_INSTAGRAM },
  { name: 'Facebook', url: import.meta.env.PUBLIC_SOCIAL_FACEBOOK },
  { name: 'LinkedIn', url: import.meta.env.PUBLIC_SOCIAL_LINKEDIN },
  { name: 'Twitter', url: import.meta.env.PUBLIC_SOCIAL_TWITTER },
  { name: 'GitHub', url: import.meta.env.PUBLIC_SOCIAL_GITHUB },
]

export const socialLinks: SocialLink[] = defined.filter(
  (social) => Boolean(social.url),
)