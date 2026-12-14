import { ArrowUpRight } from 'lucide-react'
import { titleCase } from '@/lib/utils'
import { equipment, productHref } from './catalogue'

export function Hardware() {
  return (
    <section className="section" id="hardware" aria-labelledby="hardware-h">
      <div className="wrap">
        <div className="home-heading">
          <h2 id="hardware-h">Lab Hardware</h2>
          <a className="link" href="/hardware/">View All Hardware</a>
        </div>
        <div className="catalogue">
          {equipment.map(({ id, title, description }, i) => (
            <a key={id} href={productHref(id)} className={i ? 'product' : 'product product--lead'}>
              <div className="product__photo">
                <img src={`/media/hw-${id}.webp`} alt="" width={1600} height={1200} loading="lazy"
                  srcSet={`/media/hw-${id}-360.webp 360w, /media/hw-${id}-800.webp 800w, /media/hw-${id}.webp 1600w`}
                  sizes={i ? '(max-width: 639px) 28vw, 180px' : '(max-width: 850px) 100vw, 50vw'} />
              </div>
              <div className="product__title">
                <h3>{titleCase(title)}</h3>
                <p>{description}</p>
              </div>
              <ArrowUpRight aria-hidden="true" strokeWidth={1.65} />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
