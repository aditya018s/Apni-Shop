import { put, takeEvery } from "redux-saga/effects";
import {
  CREATE_BRAND,
  DELETE_BRAND,
  GET_BRAND,
  UPDATE_BRAND,
  CREATE_BRAND_RED,
  GET_BRAND_RED,
  UPDATE_BRAND_RED,
  DELETE_BRAND_RED,
} from "../Constant";
import {
  createMultipartRecord,
  getRecord,
  updateMultipartRecord,
  deleteRecord,
} from "./Services/index";

function* createSaga(action) {
  //worker saga
  
  let response = yield createMultipartRecord("brand", action.payload); // if data has no file Field
  //   let response = yield createMultipartRecord("brand", action.payload);           // if data has atleast one  file Field
  yield put({ type: CREATE_BRAND_RED, payload: response });
}

function* getSaga() {
  //worker saga
  let response = yield getRecord("brand");
  yield put({ type: GET_BRAND_RED, payload: response });
}

function* updateSaga(action) {
  //worker saga
  let response =yield updateMultipartRecord("brand", action.payload);
  //   yield updateMultipartRecord("brand", action.payload);           // if data has atleast one  file Field

  yield put({ type: UPDATE_BRAND_RED, payload: response });
}

//in case of real back end  :
//  let response = yield updateRecord("brand", action.payload);
//  let response = yield updateMultipartRecord("brand", action.payload);           // if data has atleast one  file Field
//   yield put({type: UPDATE_BRAND_RED, payload: action.payload });

function* deleteSaga(action) {
  //worker saga
  yield deleteRecord("brand", action.payload);
  yield put({ type: DELETE_BRAND_RED, payload: action.payload });
}

export default function* BrandSaga() {
  yield takeEvery(CREATE_BRAND, createSaga); //watcher saga
  yield takeEvery(GET_BRAND, getSaga); //watcher saga
  yield takeEvery(UPDATE_BRAND, updateSaga); //watcher saga
  yield takeEvery(DELETE_BRAND, deleteSaga); //watcher saga
}
