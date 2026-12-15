import { CONTACT } from '@/company.ts'

// An email to the careers address with its subject filled in (the team, or "Open application").
export function careersMail(subject = 'Open application'): string {
  return `mailto:${CONTACT.careers}?subject=${encodeURIComponent(subject)}`
}
