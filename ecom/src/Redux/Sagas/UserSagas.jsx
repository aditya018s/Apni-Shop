import { put, takeEvery } from "redux-saga/effects";
import {
  CREATE_USER,
  DELETE_USER,
  GET_USER,
  UPDATE_USER,
  CREATE_USER_RED,
  GET_USER_RED,
  UPDATE_USER_RED,
  DELETE_USER_RED,
} from "../Constant";
import {
  createMultipartRecord,
  getRecord,
  updateMultipartRecord,
  deleteRecord,
} from "./Services/index";

function* createSaga(action) {
  //worker saga
  
  let response = yield createMultipartRecord("user", action.payload); // if data has no file Field
  //   let response = yield createMultipartRecord("user", action.payload);           // if data has atleast one  file Field
  yield put({ type: CREATE_USER_RED, payload: response });
}

function* getSaga() {
  //worker saga
  let response = yield getRecord("user");
  yield put({ type: GET_USER_RED, payload: response });
}

function* updateSaga(action) {
  //worker saga
  let response = yield updateMultipartRecord("user", action.payload);
  //   yield updateMultipartRecord("user", action.payload);           // if data has atleast one  file Field

  yield put({ type: UPDATE_USER_RED, payload: response});
}

//in case of real back end  :
//  let response = yield updateRecord("user", action.payload);
//  let response = yield updateMultipartRecord("user", action.payload);           // if data has atleast one  file Field
//   yield put({type: UPDATE_USER_RED, payload: action.payload });

function* deleteSaga(action) {
  //worker saga
  yield deleteRecord("user", action.payload);
  yield put({ type: DELETE_USER_RED, payload: action.payload });
}

export default function* UserSaga() {
  yield takeEvery(CREATE_USER, createSaga); //watcher saga
  yield takeEvery(GET_USER, getSaga); //watcher saga
  yield takeEvery(UPDATE_USER, updateSaga); //watcher saga
  yield takeEvery(DELETE_USER, deleteSaga); //watcher saga
}
