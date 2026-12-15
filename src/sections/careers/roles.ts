// The open roles, newest first. While the list is empty the page shows no "Open Roles" section: the
// teams' intro says there are no listed openings and every team takes an open application. Add a role
// and the section appears above the teams, one row a role (Roles.tsx). Remove it once it is filled.
//
// With `import { careersMail } from './mail.ts'` at the top:
//   { title: 'Robotics Application Engineer', team: 'Robotics and Embedded Engineering',
//     location: '<city>', kind: 'Full time', href: careersMail('Robotics Application Engineer') },
export type Role = { title: string; team: string; location: string; kind: string; href: string }

export const ROLES: Role[] = []
