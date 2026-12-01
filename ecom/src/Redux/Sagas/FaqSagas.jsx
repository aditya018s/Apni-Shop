import { put, takeEvery } from "redux-saga/effects";
import {
  CREATE_FAQ,
  DELETE_FAQ,
  GET_FAQ,
  UPDATE_FAQ,
  CREATE_FAQ_RED,
  GET_FAQ_RED,
  UPDATE_FAQ_RED,
  DELETE_FAQ_RED,
} from "../Constant";
import {
  createRecord,
  getRecord,
  updateRecord,
  deleteRecord,
} from "./Services/index";

function* createSaga(action) {
  //worker saga
  
  let response = yield createRecord("faq", action.payload); // if data has no file Field
  //   let response = yield createMultipartRecord("faq", action.payload);           // if data has atleast one  file Field
  yield put({ type: CREATE_FAQ_RED, payload: response });
}

function* getSaga() {
  //worker saga
  let response = yield getRecord("faq");
  yield put({ type: GET_FAQ_RED, payload: response });
}

function* updateSaga(action) {
  //worker saga
  let response = yield updateRecord("faq", action.payload);
  //   yield updateMultipartRecord("faq", action.payload);           // if data has atleast one  file Field

  yield put({ type: UPDATE_FAQ_RED, payload: response });
}

//in case of real back end  :
//  let response = yield updateRecord("faq", action.payload);
//  let response = yield updateMultipartRecord("faq", action.payload);           // if data has atleast one  file Field
//   yield put({type: UPDATE_FAQ_RED, payload: action.payload });

function* deleteSaga(action) {
  //worker saga
  yield deleteRecord("faq", action.payload);
  yield put({ type: DELETE_FAQ_RED, payload: action.payload });
}

export default function* FaqSaga() {
  yield takeEvery(CREATE_FAQ, createSaga); //watcher saga
  yield takeEvery(GET_FAQ, getSaga); //watcher saga
  yield takeEvery(UPDATE_FAQ, updateSaga); //watcher saga
  yield takeEvery(DELETE_FAQ, deleteSaga); //watcher saga
}
