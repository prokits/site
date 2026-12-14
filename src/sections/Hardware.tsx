import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import { titleCase } from '@/lib/utils'
import { equipment, productHref, productThumbnails } from './catalogue'

export function Hardware() {
  const [active, setActive] = useState(0)
  return (
    <section className="section ground-inverse" id="hardware" data-nav-tone="dark" aria-labelledby="hardware-h">
      <div className="wrap">
        <div className="home-heading">
          <h2 id="hardware-h">Lab Hardware</h2>
          <a className="link" href="/hardware/">View All Hardware</a>
        </div>
        <div className="catalogue">
          <div className="catalogue__preview" aria-hidden="true">
            {equipment.map(({ id }, i) => (
              <img key={id} src={`/media/hw-${id}.webp`} alt="" width={1600} height={1200} loading="lazy"
                srcSet={`/media/hw-${id}-800.webp 800w, /media/hw-${id}.webp 1600w`}
                sizes="(max-width: 850px) 1px, (min-width: 1530px) 730px, 48vw"
                className={active === i ? 'is-active' : undefined} />
            ))}
          </div>
          <div className="catalogue__links">
            {equipment.map(({ id, title, description }, i) => (
              <a key={id} href={productHref(id)} className="product" data-preview={active === i}
                onFocus={() => setActive(i)} onPointerEnter={() => setActive(i)}>
                <img src={`/media/hw-${id}-360.webp`} srcSet={productThumbnails(id)}
                  sizes="(max-width: 639px) 25vw, (min-width: 1530px) 340px, 23vw"
                  alt="" width={360} height={270} loading="lazy" />
                <div><h3>{titleCase(title)}</h3><p>{description}</p></div>
                <ArrowUpRight aria-hidden="true" strokeWidth={1.65} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
