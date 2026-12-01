import { put, takeEvery } from "redux-saga/effects";
import {
  CREATE_SUBCATEGORY,
  DELETE_SUBCATEGORY,
  GET_SUBCATEGORY,
  UPDATE_SUBCATEGORY,
  CREATE_SUBCATEGORY_RED,
  GET_SUBCATEGORY_RED,
  UPDATE_SUBCATEGORY_RED,
  DELETE_SUBCATEGORY_RED,
} from "../Constant";
import {
  createMultipartRecord,
  getRecord,
  updateMultipartRecord,
  deleteRecord,
} from "./Services/index";

function* createSaga(action) {
  //worker saga
  
  let response = yield createMultipartRecord("subcategory", action.payload); // if data has no file Field
  //   let response = yield createMultipartRecord("subcategory", action.payload);           // if data has atleast one  file Field
  yield put({ type: CREATE_SUBCATEGORY_RED, payload: response });
}

function* getSaga() {
  //worker saga
  let response = yield getRecord("subcategory");
  yield put({ type: GET_SUBCATEGORY_RED, payload: response });
}

function* updateSaga(action) {
  //worker saga
 let response = yield updateMultipartRecord("subcategory", action.payload);
  //   yield updateMultipartRecord("subcategory", action.payload);           // if data has atleast one  file Field

  yield put({ type: UPDATE_SUBCATEGORY_RED, payload: response });
}

//in case of real back end  :
//  let response = yield updateRecord("subcategory", action.payload);
//  let response = yield updateMultipartRecord("subcategory", action.payload);           // if data has atleast one  file Field
//   yield put({type: UPDATE_SUBCATEGORY_RED, payload: action.payload });

function* deleteSaga(action) {
  //worker saga
  yield deleteRecord("subcategory", action.payload);
  yield put({ type: DELETE_SUBCATEGORY_RED, payload: action.payload });
}

export default function* SubcategorySaga() {
  yield takeEvery(CREATE_SUBCATEGORY, createSaga); //watcher saga
  yield takeEvery(GET_SUBCATEGORY, getSaga); //watcher saga
  yield takeEvery(UPDATE_SUBCATEGORY, updateSaga); //watcher saga
  yield takeEvery(DELETE_SUBCATEGORY, deleteSaga); //watcher saga
}
