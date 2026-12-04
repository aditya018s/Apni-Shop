import {
  CREATE_PRODUCT_RED,
  GET_PRODUCT_RED,
  UPDATE_PRODUCT_RED,
  DELETE_PRODUCT_RED,
} from "../Constant";
export default function ProductReducer(state=[], action) {
  switch (action.type) {
    case CREATE_PRODUCT_RED:
      return action.payload && action.payload.id ? [...state, action.payload] : state;

    case GET_PRODUCT_RED:
      return Array.isArray(action.payload) ? action.payload.filter(Boolean) : [];

    case UPDATE_PRODUCT_RED:
      return action.payload && action.payload.id
        ? state.map(x => x.id === action.payload.id ? { ...action.payload } : x)
        : state;

    case DELETE_PRODUCT_RED:
      return action.payload && action.payload.id
        ? state.filter((x) => x.id !== action.payload.id)
        : state;
    default:
      return state;
  }
}
