// The kit's scripts are plain files in public/assets, copied byte for byte from the skill. They are
// never imported into the bundle: once React has committed the page, this appends their tags in the
// order starter.html and the references give, as plain URLs, so each queries the finished DOM once.
// system.js itself imports ui/ui.js (the fragments); moments.js mounts once however often it is
// imported (system.js imports it too), so listing it here is the references' order, not a second load.
const KIT = [
  '/assets/system.js',
  '/assets/motion/motion.js',
  '/assets/layout/layout.js',
  '/assets/diagrams/mount.js',
  '/assets/moments/moments.js',
  '/assets/scenes/scenes.js',
]

let loaded = false

export function loadKit() {
  if (loaded || typeof document === 'undefined') return
  loaded = true
  for (const src of KIT) {
    const s = document.createElement('script')
    s.type = 'module'
    s.src = src
    document.head.appendChild(s)
  }
}
