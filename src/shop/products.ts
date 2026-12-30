// The shop's catalogue. /shop/ (src/pages/ShopPage.tsx) lists each product once, with its first variant's
// picture. Its own page (/shop/so101/, /shop/omx/, src/pages/KitPage.tsx) offers the variants, and the demo
// form (src/sections/Demo.tsx) looks a variant up by its id. What is in the box and the specifications are
// in src/shop/so101.ts and src/shop/omx.ts.

export type Variant = {
  /** used in the picture's file name (public/media/shop/<id>.webp) and in ?item=. It can't end in a
      hyphen and a number: scripts/optimise-media.sh reads that as a smaller copy */
  id: string
  name: string
  /** one line: what makes this variant different */
  line: string
  /** in rupees, GST included. Leave it out and the pages say "Ask for Price" */
  price?: number
  /** what the picture shows, for people who can't see it */
  alt: string
}

export type Product = {
  id: string
  name: string
  line: string
  href: string
  variants: Variant[]
  /** set while the pictures don't show the kit Prokits ships: how the kit differs from them, printed under
      them. The build prints a reminder while any product has it (scripts/prerender.mjs). Delete it once the
      pictures are Prokits' own. CREDITS.md records where the present ones came from. */
  standIn?: string
}

export const SO101: Product = {
  id: 'so101',
  name: 'SO101 Arm Kit',
  line: 'A pair of open-source robot arms. Move the leader by hand and the follower copies it.',
  href: '/shop/so101/',
  variants: [
    {
      id: 'so101-assembled',
      name: 'Assembled',
      line: 'Both arms built and wired, ready to calibrate.',
      price: 52000,
      alt: 'The two SO101 robot arms in black: the follower, with its gripper open, and the leader, with a handle and a trigger in place of the gripper.',
    },
    {
      id: 'so101-unassembled',
      name: 'Unassembled',
      line: 'The same two arms in parts, for you to build.',
      price: 48000,
      alt: 'The parts of one SO101 robot arm laid out in rows: six servo motors, ten black printed parts, a USB cable and six metal servo horns.',
    },
  ],
  standIn:
    'Photos show a typical SO101, so the colours in your kit may differ. The Unassembled photo shows the parts for one arm. The kit has the parts for both.',
}

export const OMX: Product = {
  id: 'omx',
  name: 'OMX Arm Kit',
  line: 'The leader and follower pair from ROBOTIS, with motors calibrated at the factory.',
  href: '/shop/omx/',
  variants: [
    {
      id: 'omx-assembled',
      name: 'Assembled',
      line: 'Both arms built and wired, ready to connect.',
      alt: 'The two OMX robot arms in dark grey, each on its own base plate: the taller follower, with a two-finger gripper and a camera above it, and the leader, with finger rings in place of the gripper.',
    },
    {
      id: 'omx-unassembled',
      name: 'Unassembled',
      line: 'The same two arms in parts, for you to build.',
      alt: 'The parts of the OMX leader arm laid out in rows: six motors, two lattice links, two mounting plates, the base plate with its controller board, the two handle parts, a bracket, and a few horns and screws.',
    },
  ],
  standIn:
    'The Assembled picture shows a camera on the gripper, which is not included. The Unassembled picture shows the parts for the leader. The kit has the parts for both arms.',
}

export const PRODUCTS: Product[] = [SO101, OMX]

/** the first line of an enquiry about a variant, or undefined for an id that isn't in the catalogue */
export function enquiryFor(id: string | null): string | undefined {
  for (const { name, variants } of PRODUCTS) {
    const variant = variants.find((v) => v.id === id)
    if (variant) return `${variant.price === undefined ? 'I’d like a price for' : 'I’d like to order'}: ${name}, ${variant.name}`
  }
}

const rupees = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })
export const priceLabel = (price?: number) => (price === undefined ? 'Ask for Price' : rupees.format(price))

/** "From ₹48,000", the lowest of the variants' prices: the shop's cards and the share images */
export function fromPrice({ variants }: Pick<Product, 'variants'>): string {
  const prices = variants.flatMap((v) => v.price ?? [])
  return prices.length ? `From ${priceLabel(Math.min(...prices))}` : priceLabel()
}

export const photo = (id: string) => ({
  src: `/media/shop/${id}.webp`,
  srcSet: `/media/shop/${id}-480.webp 480w, /media/shop/${id}.webp 1200w`,
  width: 1200,
  height: 900,
})
