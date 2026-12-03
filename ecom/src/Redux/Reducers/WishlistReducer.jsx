import {
  CREATE_WISHLIST_RED,
  GET_WISHLIST_RED,
  UPDATE_WISHLIST_RED,
  DELETE_WISHLIST_RED,
} from "../Constant";
export default function WishlistReducer(state=[], action) {
  const safeState = Array.isArray(state) ? state : [];

  switch (action.type) {
    case CREATE_WISHLIST_RED:
      if (!action.payload || !action.payload.id) return safeState;
      return [...safeState, action.payload];

    case GET_WISHLIST_RED:
      return Array.isArray(action.payload) ? action.payload : [];

    case UPDATE_WISHLIST_RED:
      if (!action.payload || !action.payload.id) return safeState;
      return safeState.map(x => x.id === action.payload.id ? {...action.payload} : x)

    case DELETE_WISHLIST_RED:
      return safeState.filter((x) => x.id !== action.payload?.id);
    default:
      return safeState;
  }
}
