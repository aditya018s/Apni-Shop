import { put, takeEvery } from "redux-saga/effects";
import {
  CREATE_PRODUCT, DELETE_PRODUCT, GET_PRODUCT, UPDATE_PRODUCT,
  CREATE_PRODUCT_RED, GET_PRODUCT_RED, UPDATE_PRODUCT_RED, DELETE_PRODUCT_RED,
} from "../Constant";
import {
  createMultipartRecord,
  getRecord,
  updateMultipartRecord,
  deleteRecord,
} from "./Services/index";

function* createSaga(action) {
  let response = yield createMultipartRecord("product", action.payload);
  if (response) {
    response = {
      ...response,
      brand: response.brand?.name || "",
      subcategory: response.subCategory?.name || "",
      maincategory: response.subCategory?.mainCategory?.name || ""
    };
  }
  yield put({ type: CREATE_PRODUCT_RED, payload: response });
}

function* getSaga() {
  let response = yield getRecord("product");
  if (Array.isArray(response)) {
    response = response.map(p => ({
      ...p,
      brand: p.brand?.name || "",
      subcategory: p.subCategory?.name || "",
      maincategory: p.subCategory?.mainCategory?.name || ""
    }));
  }
  yield put({ type: GET_PRODUCT_RED, payload: response });
}

function* updateSaga(action) {
  let response = yield updateMultipartRecord("product", action.payload);
  if (response) {
    response = {
      ...response,
      brand: response.brand?.name || "",
      subcategory: response.subCategory?.name || "",
      maincategory: response.subCategory?.mainCategory?.name || ""
    };
  }
  yield put({ type: UPDATE_PRODUCT_RED, payload: response });
}

function* deleteSaga(action) {
  yield deleteRecord("product", action.payload);
  yield put({ type: DELETE_PRODUCT_RED, payload: action.payload });
}

export default function* ProductSaga() {
  yield takeEvery(CREATE_PRODUCT, createSaga);
  yield takeEvery(GET_PRODUCT, getSaga);
  yield takeEvery(UPDATE_PRODUCT, updateSaga);
  yield takeEvery(DELETE_PRODUCT, deleteSaga);
}