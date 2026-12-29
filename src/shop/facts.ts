// What a kit's page prints under the pictures (src/pages/KitPage.tsx). The spaces between a number and its
// unit are no-break spaces, so the two stay on one line.
export type KitFacts = {
  /** the rows where the two arms differ */
  arms: Array<[label: string, leader: string, follower: string]>
  /** the rows that are the same for both */
  both: Array<[label: string, value: string]>
  /** a line each: what it is, then what it is for */
  box: Array<[item: string, note: string]>
  /** what the buyer has to have */
  need: string
}
