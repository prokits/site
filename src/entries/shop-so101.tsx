import '../index.css'
import '../page.css'
import '../pages/shop.css'
import { mount } from '../mount.tsx'
import KitPage from '../pages/KitPage.tsx'
import { SO101_FACTS } from '../shop/so101.ts'
import { SO101 } from '../shop/products.ts'

// /shop/so101/ (shop/so101/index.html)
mount(<KitPage product={SO101} facts={SO101_FACTS} />)
