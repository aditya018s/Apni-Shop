import {
  CREATE_FEATURES_RED,
  GET_FEATURES_RED,
  UPDATE_FEATURES_RED,
  DELETE_FEATURES_RED,
} from "../Constant";
export default function FeaturesReducer(state=[], action) {
  
  switch (action.type) {
    case CREATE_FEATURES_RED:
      return [...state, action.payload];

    case GET_FEATURES_RED:
      return action.payload;

    case UPDATE_FEATURES_RED:
     return state.map(x => x.id === action.payload.id ? {...action.payload} : x)
     
    case DELETE_FEATURES_RED:
      return state.filter((x) => x.id !== action.payload.id);
    default:
      return state;
  }
}
