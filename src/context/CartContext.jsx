import React, { createContext, useContext, useEffect, useState } from 'react'

const CartContext = createContext(null)

export function CartProvider({ children }){
  const [items, setItems] = useState(() => {
    try{
      const raw = localStorage.getItem('ecothread_cart')
      return raw ? JSON.parse(raw) : []
    }catch(e){
      return []
    }
  })

  useEffect(() => {
    try{
      localStorage.setItem('ecothread_cart', JSON.stringify(items))
    }catch(e){}
  }, [items])

  function addToCart(product, size = null, quantity = 1){
    setItems(prev => {
      const idx = prev.findIndex(i => i.id === product.id && i.size === size)
      if(idx >= 0){
        const copy = [...prev]
        copy[idx].quantity += quantity
        return copy
      }
      return [...prev, { id: product.id, product, size, quantity }]
    })
  }

  function removeItem(id, size = null){
    setItems(prev => prev.filter(i => !(i.id === id && i.size === size)))
  }

  function updateQuantity(id, size, quantity){
    setItems(prev => prev.map(i => i.id === id && i.size === size ? { ...i, quantity } : i))
  }

  function clearCart(){
    setItems([])
  }

  const totalItems = items.reduce((s, it) => s + (it.quantity || 0), 0)

  return (
    <CartContext.Provider value={{ items, addToCart, removeItem, updateQuantity, clearCart, totalItems }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart(){
  const ctx = useContext(CartContext)
  if(!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}

export default CartContext
