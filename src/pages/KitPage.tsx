import { useEffect } from 'react'
import { Arrow } from '@/components/Arrow'
import { Button } from '@/components/ui/button'
import { loadKit } from '@/kit.ts'
import { vars } from '@/lib/utils'
import { Closing } from '@/sections/Closing.tsx'
import { Nav } from '@/sections/Nav.tsx'
import type { KitFacts } from '@/shop/facts.ts'
import { photo, priceLabel, type Product } from '@/shop/products.ts'

// A kit's own page, /shop/so101/ and /shop/omx/: the picture with the two variants beside it, then the
// specifications and what is in the box.
//
// The variants are radio buttons in a plain GET form that opens the demo form on Home with the chosen one
// in its message (/?interest=hardware&item=<id>#demo, read by src/sections/Demo.tsx). The stylesheet shows
// the chosen one's picture (.kit:has(:checked), src/pages/shop.css), so all of it works before the
// scripts load, or without them.
export default function KitPage({ product, facts }: { product: Product; facts: KitFacts }) {
  const { name, line, variants, standIn } = product
  const priced = variants.every((v) => v.price !== undefined)

  useEffect(() => {
    loadKit('shop')
  }, [])

  return (
    <>
      <Nav page="shop" />
      <main id="top" className="shop" data-photos={standIn && 'stand-in'}>
        <div className="wrap kit">
          <nav className="crumbs t-small" aria-label="Breadcrumb" data-rise="" style={vars({ '--i': 0 })}>
            <a className="crumbs__home" href="/shop/">
              <svg viewBox="0 0 12 12" aria-hidden="true">
                <path d="M7.5 2.5 4 6l3.5 3.5" />
              </svg>
              Shop
            </a>
          </nav>

          <div className="kit__stage" data-rise="" style={vars({ '--i': 1 })}>
            {variants.map((v, i) => (
              <img
                key={v.id}
                {...photo(v.id)}
                sizes="(max-width: 959px) 92vw, 56vw"
                alt={v.alt}
                fetchPriority={i === 0 ? 'high' : 'low'}
              />
            ))}
          </div>

          <div className="kit__panel" data-rise="" style={vars({ '--i': 2 })}>
            <h1>{name}</h1>
            <p className="kit__line">{line}</p>
            <form action="/#demo" method="get">
              <input type="hidden" name="interest" value="hardware" />
              <fieldset className="kit__options">
                <legend className="sr-only">Assembled or unassembled</legend>
                {variants.map((v, i) => (
                  <label className="opt" key={v.id}>
                    <input type="radio" name="item" value={v.id} defaultChecked={i === 0} />
                    <span className="opt__name">{v.name}</span>
                    <span className="opt__price">{priceLabel(v.price)}</span>
                    <span className="opt__line">{v.line}</span>
                  </label>
                ))}
              </fieldset>
              <Button type="submit" className="kit__ask">Enquire<Arrow /></Button>
            </form>
            <p className="kit__note">
              {priced
                ? 'Prices include GST. There is no online checkout yet. Send an enquiry and we’ll arrange your order with you.'
                : 'There is no online checkout yet. Send an enquiry and we’ll reply with the price.'}
            </p>
          </div>
        </div>

        <div className="wrap spec">
          <h2 id="specs">Specifications</h2>
          <table className="spec__table" aria-labelledby="specs">
            <thead>
              <tr>
                <td />
                <th scope="col">Leader</th>
                <th scope="col">Follower</th>
              </tr>
            </thead>
            <tbody>
              {facts.arms.map(([label, leader, follower]) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  <td>{leader}</td>
                  <td>{follower}</td>
                </tr>
              ))}
            </tbody>
            <tbody>
              <tr className="spec__group">
                <td />
                <th scope="rowgroup" colSpan={2}>Both arms</th>
              </tr>
              {facts.both.map(([label, value]) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  <td colSpan={2}>{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="wrap spec">
          <h2 id="box">What’s in the Box</h2>
          <div>
            <ul className="box" aria-labelledby="box">
              {facts.box.map(([item, note]) => (
                <li key={item}>
                  <span>{item}</span>
                  <span>{note}</span>
                </li>
              ))}
            </ul>
            <p className="shop-note">{facts.need}</p>
            {standIn && <p className="shop-note">{standIn}</p>}
          </div>
        </div>
      </main>
      <Closing
        page="shop"
        h2="Equipping a Whole Lab?"
        line="Prokits supplies arms, benches and kits for full classes, and trains the faculty who teach with them."
      />
    </>
  )
}
