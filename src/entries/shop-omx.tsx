import '../index.css'
import '../page.css'
import '../pages/shop.css'
import { mount } from '../mount.tsx'
import KitPage from '../pages/KitPage.tsx'
import { OMX_FACTS } from '../shop/omx.ts'
import { OMX } from '../shop/products.ts'

// /shop/omx/ (shop/omx/index.html)
mount(<KitPage product={OMX} facts={OMX_FACTS} />)
