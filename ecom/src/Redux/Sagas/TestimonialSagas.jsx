import { put, takeEvery } from "redux-saga/effects";
import {
  CREATE_TESTIMONIAL,
  DELETE_TESTIMONIAL,
  GET_TESTIMONIAL,
  UPDATE_TESTIMONIAL,
  CREATE_TESTIMONIAL_RED,
  GET_TESTIMONIAL_RED,
  UPDATE_TESTIMONIAL_RED,
  DELETE_TESTIMONIAL_RED,
} from "../Constant";
import {
  createMultipartRecord,
  getRecord,
  updateMultipartRecord,
  deleteRecord,
} from "./Services/index";

function* createSaga(action) {
  //worker saga
  
  let response = yield createMultipartRecord("testimonial", action.payload); // if data has no file Field
  //   let response = yield createMultipartRecord("testimonial", action.payload);           // if data has atleast one  file Field
  yield put({ type: CREATE_TESTIMONIAL_RED, payload: response });
}

function* getSaga() {
  //worker saga
  let response = yield getRecord("testimonial");
  yield put({ type: GET_TESTIMONIAL_RED, payload: response });
}

function* updateSaga(action) {
  //worker saga
  let response =yield updateMultipartRecord("testimonial", action.payload);
  //   yield updateMultipartRecord("testimonial", action.payload);           // if data has atleast one  file Field

  yield put({ type: UPDATE_TESTIMONIAL_RED, payload: response });
}

//in case of real back end  :
//  let response = yield updateRecord("testimonial", action.payload);
//  let response = yield updateMultipartRecord("testimonial", action.payload);           // if data has atleast one  file Field
//   yield put({type: UPDATE_TESTIMONIAL_RED, payload: action.payload });

function* deleteSaga(action) {
  //worker saga
  yield deleteRecord("testimonial", action.payload);
  yield put({ type: DELETE_TESTIMONIAL_RED, payload: action.payload });
}

export default function* TESTIMONIALSaga() {
  yield takeEvery(CREATE_TESTIMONIAL, createSaga); //watcher saga
  yield takeEvery(GET_TESTIMONIAL, getSaga); //watcher saga
  yield takeEvery(UPDATE_TESTIMONIAL, updateSaga); //watcher saga
  yield takeEvery(DELETE_TESTIMONIAL, deleteSaga); //watcher saga
}
