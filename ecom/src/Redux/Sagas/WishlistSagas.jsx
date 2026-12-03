import { put, takeEvery } from "redux-saga/effects";
import {
  CREATE_WISHLIST,
  DELETE_WISHLIST,
  GET_WISHLIST,
  UPDATE_WISHLIST,
  CREATE_WISHLIST_RED,
  GET_WISHLIST_RED,
  UPDATE_WISHLIST_RED,
  DELETE_WISHLIST_RED,
} from "../Constant";
import {
  createRecord,
  getRecord,
  updateRecord,
  deleteRecord,
} from "./Services/index";

function normalizeWishlistItem(item, fallback = {}) {
  let p = item.product || fallback;
  return {
    ...item,
    name: p.name || fallback.name,
    brand: p.brand?.name || p.brand || fallback.brand,
    price: p.finalPrice != null ? p.finalPrice : fallback.price,
    stockQuantity: p.stockQuantity != null ? p.stockQuantity : fallback.stockQuantity,
    pic: p.pic?.[0] || (Array.isArray(fallback.pic) ? fallback.pic[0] : fallback.pic),
    color: p.color || fallback.color,
    size: p.size || fallback.size,
    product: p.id || fallback.product,
    user: item.user?.id || item.user || fallback.user
  };
}

function* createSaga(action) {
  let response = yield createRecord("wishlist", action.payload);
  if (response && response.id) {
    response = normalizeWishlistItem(response, action.payload);
    yield put({ type: CREATE_WISHLIST_RED, payload: response });
  }
}

function* getSaga() {
  let userid = localStorage.getItem("userid");
  let token = localStorage.getItem("token");
  if (!userid || !token) {
    yield put({ type: GET_WISHLIST_RED, payload: [] });
    return;
  }
  let response = yield getRecord(`wishlist?userid=${userid}`);
  if (Array.isArray(response)) {
    response = response.map(item => normalizeWishlistItem(item));
  } else {
    response = [];
  }
  yield put({ type: GET_WISHLIST_RED, payload: response });
}

function* updateSaga(action) {
  //worker saga
 let response = yield updateRecord("wishlist", action.payload);
  //   yield updateMultipartRecord("wishlist", action.payload);           // if data has atleast one  file Field

  yield put({ type: UPDATE_WISHLIST_RED, payload: response });
}

//in case of real back end  :
//  let response = yield updateRecord("wishlist", action.payload);
//  let response = yield updateMultipartRecord("wishlist", action.payload);           // if data has atleast one  file Field
//   yield put({type: UPDATE_WISHLIST_RED, payload: action.payload });

function* deleteSaga(action) {
  //worker saga
  yield deleteRecord("wishlist", action.payload);
  yield put({ type: DELETE_WISHLIST_RED, payload: action.payload });
}

export default function* WishlistSaga() {
  yield takeEvery(CREATE_WISHLIST, createSaga); //watcher saga
  yield takeEvery(GET_WISHLIST, getSaga); //watcher saga
  yield takeEvery(UPDATE_WISHLIST, updateSaga); //watcher saga
  yield takeEvery(DELETE_WISHLIST, deleteSaga); //watcher saga
}
