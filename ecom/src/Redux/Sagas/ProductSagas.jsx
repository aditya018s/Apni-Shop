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

function inferFromName(name, pairs) {
  const lower = String(name || "").toLowerCase();
  for (const [needle, label] of pairs) {
    if (lower.includes(needle)) return label;
  }
  return "";
}

function normalizeProduct(p) {
  if (!p) return p;
  const maincategory =
    p.subCategory?.mainCategory?.name ||
    inferFromName(p.name, [
      ["female", "Female"],
      ["women", "Female"],
      ["kids", "Kids"],
      ["kid", "Kids"],
      ["male", "Male"],
      ["men", "Male"],
      ["electronic", "Electronics"],
      ["gym", "Gym Equipments"],
      ["furniture", "Furniture"],
    ]);
  const subcategory =
    p.subCategory?.name ||
    inferFromName(p.name, [
      ["jeans", "Jeans"],
      ["tshirt", "Tshirt"],
      ["t-shirt", "Tshirt"],
      ["shirt", "Shirt"],
      ["trouser", "Trousers"],
      ["jacket", "Jacket"],
    ]);
  const brand =
    p.brand?.name ||
    inferFromName(p.name, [
      ["tommy hilfiger", "Tommy Hilfiger"],
      ["adidas", "Adidas"],
      ["mufti", "Mufti"],
      ["cobb", "Cobb"],
      ["nike", "Nike"],
      ["puma", "Puma"],
      ["levis", "Levis"],
    ]);

  return {
    ...p,
    brand,
    subcategory,
    maincategory,
  };
}

function* createSaga(action) {
  let response = yield createMultipartRecord("product", action.payload);
  if (response) {
    response = normalizeProduct(response);
  }
  yield put({ type: CREATE_PRODUCT_RED, payload: response });
}

function* getSaga() {
  let response = yield getRecord("product");
  if (Array.isArray(response)) {
    response = response.map(normalizeProduct);
  }
  yield put({ type: GET_PRODUCT_RED, payload: response });
}

function* updateSaga(action) {
  let response = yield updateMultipartRecord("product", action.payload);
  if (response) {
    response = normalizeProduct(response);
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