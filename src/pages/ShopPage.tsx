import { useEffect } from 'react'
import { loadKit } from '@/kit.ts'
import { vars } from '@/lib/utils'
import { Closing } from '@/sections/Closing.tsx'
import { Nav } from '@/sections/Nav.tsx'
import { ProductCard } from '@/shop/ProductCard.tsx'
import { PRODUCTS } from '@/shop/products.ts'

// The shop: a list to browse, with no cart or checkout. One large card a product, each a link to the
// product's own page, where Assembled or Unassembled is chosen. The kit sizes every main > section to
// whole screens, so the blocks here are plain <div>s with their own padding (src/pages/shop.css), as on
// the articles' index.
export default function ShopPage() {
  useEffect(() => {
    loadKit('shop')
  }, [])

  return (
    <>
      <Nav page="shop" />
      <main id="top" className="shop" data-photos={PRODUCTS.some((p) => p.standIn) ? 'stand-in' : undefined}>
        <div className="wrap shop-top">
          <h1 data-rise="" style={vars({ '--i': 0 })}>Shop</h1>
        </div>
        <div className="wrap shop-products">
          <ul className="items">
            {PRODUCTS.map((p, i) => (
              <ProductCard key={p.id} product={p} rise={1 + i} />
            ))}
          </ul>
          <p className="shop-note">Prices include GST.</p>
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
