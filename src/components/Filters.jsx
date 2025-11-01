import React from 'react'

export default function Filters({ filters, setFilters }){
  // filters: { categories: Set, sizes: Set, materials: Set, prices: Set }
  function toggle(setName, value){
    const next = new Set(filters[setName])
    if(next.has(value)) next.delete(value)
    else next.add(value)
    setFilters({ ...filters, [setName]: next })
  }

  return (
    <aside className="filters">
      <h3>Filters</h3>

      <div className="filter-group">
        <h4>Category</h4>
        <label><input type="checkbox" checked={filters.categories.has('T-Shirt')} onChange={() => toggle('categories','T-Shirt')} /> T-Shirts</label>
        <label><input type="checkbox" checked={filters.categories.has('Dress')} onChange={() => toggle('categories','Dress')} /> Dresses</label>
        <label><input type="checkbox" checked={filters.categories.has('Jeans')} onChange={() => toggle('categories','Jeans')} /> Jeans</label>
      </div>

      <div className="filter-group">
        <h4>Size</h4>
        {['XS','S','M','L','XL'].map(s => (
          <label key={s}><input type="checkbox" checked={filters.sizes.has(s)} onChange={() => toggle('sizes', s)} /> {s}</label>
        ))}
      </div>

      <div className="filter-group">
        <h4>Material</h4>
        <label><input type="checkbox" checked={filters.materials.has('Organic Cotton')} onChange={() => toggle('materials','Organic Cotton')} /> Organic Cotton</label>
        <label><input type="checkbox" checked={filters.materials.has('Hemp')} onChange={() => toggle('materials','Hemp')} /> Hemp</label>
        <label><input type="checkbox" checked={filters.materials.has('Linen')} onChange={() => toggle('materials','Linen')} /> Linen</label>
        <label><input type="checkbox" checked={filters.materials.has('Wool')} onChange={() => toggle('materials','Wool')} /> Wool</label>
        <label><input type="checkbox" checked={filters.materials.has('Bamboo')} onChange={() => toggle('materials','Bamboo')} /> Bamboo</label>
      </div>

      <div className="filter-group">
        <h4>Price</h4>
        <label><input type="checkbox" checked={filters.prices.has('0-50')} onChange={() => toggle('prices','0-50')} /> $0 - $50</label>
        <label><input type="checkbox" checked={filters.prices.has('50-100')} onChange={() => toggle('prices','50-100')} /> $50 - $100</label>
        <label><input type="checkbox" checked={filters.prices.has('100+')} onChange={() => toggle('prices','100+')} /> $100+</label>
      </div>
    </aside>
  )
}
