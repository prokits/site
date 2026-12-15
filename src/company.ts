// The company's own facts, in one place: the About, Careers, Privacy Policy and Terms of Service pages
// read them from here, so a change of address or contact is one edit.
//
// PLACEHOLDERS. Every value marked TODO is a stand-in until the company confirms it. The legal entity
// and address appear in the Privacy Policy and the Terms of Service; the addresses on prokits.example
// cannot receive mail. scripts/prerender.mjs warns at build time while any page still prints one
// (it looks for PLACEHOLDER_MARK and "prokits.example").
export const PLACEHOLDER_MARK = '[to be confirmed]'

export const COMPANY = {
  name: 'Prokits',
  // TODO: the registered legal entity that operates Prokits (for example "… Private Limited")
  legalName: `Prokits ${PLACEHOLDER_MARK}`,
  // TODO: the registered office, as on the certificate of incorporation
  address: `Registered office address ${PLACEHOLDER_MARK}`,
  // TODO: the city whose courts hear disputes under the Terms of Service
  courts: `${PLACEHOLDER_MARK}, India`,
}

// Where people write to. Override any of them in the build environment (VITE_CONTACT_GENERAL,
// VITE_CONTACT_PRIVACY, VITE_CONTACT_CAREERS) once the domain's mailboxes exist.
const env = import.meta.env
export const CONTACT = {
  general: env.VITE_CONTACT_GENERAL?.trim() || 'hello@prokits.example',
  privacy: env.VITE_CONTACT_PRIVACY?.trim() || 'privacy@prokits.example',
  careers: env.VITE_CONTACT_CAREERS?.trim() || 'careers@prokits.example',
}

// The person a visitor can complain to about their personal data (the DPDP Act's grievance contact).
// TODO: a named person or a designated role, and a postal address for written complaints.
export const GRIEVANCE = {
  name: `Grievance Officer ${PLACEHOLDER_MARK}`,
  email: CONTACT.privacy,
}

// The date shown as "Last updated" on each legal page (ISO). Change it with every material edit.
export const LEGAL_UPDATED = {
  privacy: '2026-12-15',
  terms: '2026-12-15',
}

// The domain job offers come from, named in the Careers page's warning about fake offers.
// TODO: the real domain once it is live.
export const MAIL_DOMAIN = CONTACT.careers.split('@')[1] ?? 'prokits.example'
