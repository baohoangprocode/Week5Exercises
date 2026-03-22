import { createContext, useContext, useReducer, useMemo } from 'react'
import { cartReducer, initialState } from '../cartReducer'

const STORAGE_KEY = 'cart_v1'

const CartContext = createContext(null)

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : initialState
  } catch {
    return initialState
  }
}

function saveCart(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {}
}

function persistedReducer(state, action) {
  const next = cartReducer(state, action)
  saveCart(next)
  return next
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(persistedReducer, null, loadCart)

  const totalItems = useMemo(
    () => state.items.reduce((sum, i) => sum + i.qty, 0),
    [state.items]
  )

  const totalPrice = useMemo(
    () => state.items.reduce((sum, i) => sum + i.price * i.qty, 0),
    [state.items]
  )

  return (
    <CartContext.Provider value={{ items: state.items, totalItems, totalPrice, dispatch }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
