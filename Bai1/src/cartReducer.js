export const ADD_TO_CART    = 'ADD_TO_CART'
export const REMOVE_FROM_CART = 'REMOVE_FROM_CART'
export const INCREMENT      = 'INCREMENT'
export const DECREMENT      = 'DECREMENT'
export const CLEAR_CART     = 'CLEAR_CART'

export const initialState = { items: [] }

export function cartReducer(state, action) {
  switch (action.type) {
    case ADD_TO_CART: {
      const exists = state.items.find(i => i.id === action.payload.id)
      if (exists) {
        return {
          ...state,
          items: state.items.map(i =>
            i.id === action.payload.id ? { ...i, qty: i.qty + 1 } : i
          ),
        }
      }
      return {
        ...state,
        items: [...state.items, { ...action.payload, qty: 1 }],
      }
    }

    case REMOVE_FROM_CART:
      return {
        ...state,
        items: state.items.filter(i => i.id !== action.payload),
      }

    case INCREMENT:
      return {
        ...state,
        items: state.items.map(i =>
          i.id === action.payload ? { ...i, qty: i.qty + 1 } : i
        ),
      }

    case DECREMENT: {
      const item = state.items.find(i => i.id === action.payload)
      if (item?.qty <= 1) {
        return {
          ...state,
          items: state.items.filter(i => i.id !== action.payload),
        }
      }
      return {
        ...state,
        items: state.items.map(i =>
          i.id === action.payload ? { ...i, qty: i.qty - 1 } : i
        ),
      }
    }

    case CLEAR_CART:
      return { ...state, items: [] }

    default:
      return state
  }
}
