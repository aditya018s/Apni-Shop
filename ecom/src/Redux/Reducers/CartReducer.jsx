import {
  CREATE_CART_RED,
  GET_CART_RED,
  UPDATE_CART_RED,
  DELETE_CART_RED,
} from "../Constant";
export default function CartReducer(state=[], action) {
  const safeState = Array.isArray(state) ? state : [];

  switch (action.type) {
    case CREATE_CART_RED:
      if (!action.payload || !action.payload.id) return safeState;
      return safeState.some(x => x.id === action.payload.id)
        ? safeState.map(x => x.id === action.payload.id ? { ...action.payload } : x)
        : [...safeState, action.payload];

    case GET_CART_RED:
      return Array.isArray(action.payload) ? action.payload : [];

    case UPDATE_CART_RED:
      if (!action.payload || !action.payload.id) return safeState;
      return safeState.map(x => x.id === action.payload.id ? {...action.payload} : x)

    case DELETE_CART_RED:
      return safeState.filter((x) => x.id !== action.payload?.id);
    default:
      return safeState;
  }
}
