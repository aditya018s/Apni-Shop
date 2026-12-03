import { put, takeEvery } from "redux-saga/effects";
import {
  CREATE_CART, DELETE_CART, GET_CART, UPDATE_CART,
  CREATE_CART_RED, GET_CART_RED, UPDATE_CART_RED, DELETE_CART_RED,
} from "../Constant";
import {
  createRecord,
  getRecord,
  updateRecord,
  deleteRecord,
} from "./Services/index";

function* createSaga(action) {
  let response = yield createRecord("cart", action.payload);
  if (response && response.id) {
    response = {
      ...response,
      name: response.product?.name,
      brand: response.product?.brand?.name,
      price: response.product?.finalPrice,
      qty: response.quantity,
      total: response.quantity * (response.product?.finalPrice || 0),
      pic: response.product?.pic?.[0],
      stockQuantity: response.product?.stockQuantity,
      product: response.product?.id,
      user: response.user?.id
    };
    yield put({ type: CREATE_CART_RED, payload: response });
  }
}

function* getSaga() {
  let userid = localStorage.getItem("userid");
  let token = localStorage.getItem("token");
  if (!userid || !token) {
    yield put({ type: GET_CART_RED, payload: [] });
    return;
  }
  let response = yield getRecord(`cart?userid=${userid}`);
  if (Array.isArray(response)) {
    response = response.map(item => ({
      ...item,
      name: item.product?.name,
      brand: item.product?.brand?.name,
      price: item.product?.finalPrice,
      qty: item.quantity,
      total: item.quantity * (item.product?.finalPrice || 0),
      pic: item.product?.pic?.[0],
      stockQuantity: item.product?.stockQuantity,
      product: item.product?.id,
      user: item.user?.id
    }));
  } else {
    response = [];
  }
  yield put({ type: GET_CART_RED, payload: response });
}

function* updateSaga(action) {
  let response = yield updateRecord("cart", action.payload);
  if (response) {
    response = {
      ...response,
      name: response.product?.name,
      brand: response.product?.brand?.name,
      price: response.product?.finalPrice,
      qty: response.quantity,
      total: response.quantity * (response.product?.finalPrice || 0),
      pic: response.product?.pic?.[0],
      stockQuantity: response.product?.stockQuantity,
      product: response.product?.id,
      user: response.user?.id
    };
  }
  yield put({ type: UPDATE_CART_RED, payload: response });
}

function* deleteSaga(action) {
  yield deleteRecord("cart", action.payload);
  yield put({ type: DELETE_CART_RED, payload: action.payload });
}

export default function* CartSaga() {
  yield takeEvery(CREATE_CART, createSaga);
  yield takeEvery(GET_CART, getSaga);
  yield takeEvery(UPDATE_CART, updateSaga);
  yield takeEvery(DELETE_CART, deleteSaga);
}