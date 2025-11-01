import React, { useMemo, useState } from 'react'
import Filters from '../components/Filters'
import ProductGrid from '../components/ProductGrid'
import products from '../data/products'

export default function Shop(){
  const [filters, setFilters] = useState({
    categories: new Set(),
    sizes: new Set(),
    materials: new Set(),
    prices: new Set()
  })

  const filtered = useMemo(() => {
    return products.filter(p => {
      // Category
      if(filters.categories.size > 0 && !filters.categories.has(p.category)) return false

      // Sizes
      if(filters.sizes.size > 0){
        const has = [...filters.sizes].some(s => (p.sizes || []).includes(s))
        if(!has) return false
      }

      // Materials
      if(filters.materials.size > 0 && !filters.materials.has(p.material)) return false

      // Price
      if(filters.prices.size > 0){
        const priceBucket = p.price <= 50 ? '0-50' : (p.price <= 100 ? '50-100' : '100+')
        if(!filters.prices.has(priceBucket)) return false
      }

      return true
    })
  }, [filters])

  return (
    <div className="container shop-layout">
      <aside className="sidebar">
        <Filters filters={filters} setFilters={setFilters} />
      </aside>

      <section className="products-area">
        <h2>Shop</h2>
        <ProductGrid items={filtered} />
      </section>
    </div>
  )
}
