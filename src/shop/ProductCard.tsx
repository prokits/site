import { Arrow } from '@/components/Arrow'
import { vars } from '@/lib/utils'
import { fromPrice, photo, type Product } from './products.ts'

// One product in the shop: the whole card is a link to its own page, where its variants are chosen. The
// picture is the first variant's, cut out, so it stands straight on the tile's grey (src/pages/shop.css),
// then the name, the lowest price and one line. `rise` is the card's place in the entrance.
export function ProductCard({ product, rise }: { product: Product; rise: number }) {
  const { name, line, href, variants } = product
  return (
    <li className="item-cell" data-rise="" style={vars({ '--i': rise })}>
      <a className="item" href={href}>
        <span className="item__photo">
          <img {...photo(variants[0].id)} sizes="(max-width: 639px) 90vw, 44vw" alt={variants[0].alt} />
        </span>
        <div className="item__head">
          <h2 className="item__name">{name}</h2>
          <span className="item__price">{fromPrice(product)}</span>
        </div>
        <span className="item__line">{line}</span>
        <span className="item__more">See Specs <Arrow /></span>
      </a>
    </li>
  )
}
