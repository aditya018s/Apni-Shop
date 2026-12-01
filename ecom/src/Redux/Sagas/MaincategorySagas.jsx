import { put, takeEvery } from "redux-saga/effects";
import {
  CREATE_MAINCATEGORY,
  DELETE_MAINCATEGORY,
  GET_MAINCATEGORY,
  UPDATE_MAINCATEGORY,
  CREATE_MAINCATEGORY_RED,
  GET_MAINCATEGORY_RED,
  UPDATE_MAINCATEGORY_RED,
  DELETE_MAINCATEGORY_RED,
} from "../Constant";
import {
  createMultipartRecord,
  getRecord,
  updateMultipartRecord,
  deleteRecord,
} from "./Services/index";

function* createSaga(action) {
  //worker saga
  
  let response = yield createMultipartRecord("maincategory", action.payload); // if data has no file Field
  //   let response = yield createMultipartRecord("maincategory", action.payload);           // if data has atleast one  file Field
  yield put({ type: CREATE_MAINCATEGORY_RED, payload: response });
}

function* getSaga() {
  //worker saga
  let response = yield getRecord("maincategory");
  yield put({ type: GET_MAINCATEGORY_RED, payload: response });
}

function* updateSaga(action) {
  //worker saga
 let response = yield updateMultipartRecord("maincategory", action.payload);
  //   yield updateMultipartRecord("maincategory", action.payload);           // if data has atleast one  file Field

  yield put({ type: UPDATE_MAINCATEGORY_RED, payload: response});
}

//in case of real back end  :
//  let response = yield updateRecord("maincategory", action.payload);
//  let response = yield updateMultipartRecord("maincategory", action.payload);           // if data has atleast one  file Field
//   yield put({type: UPDATE_MAINCATEGORY_RED, payload: action.payload });

function* deleteSaga(action) {
  //worker saga
  yield deleteRecord("maincategory", action.payload);
  yield put({ type: DELETE_MAINCATEGORY_RED, payload: action.payload });
}

export default function* MaincategorySaga() {
  yield takeEvery(CREATE_MAINCATEGORY, createSaga); //watcher saga
  yield takeEvery(GET_MAINCATEGORY, getSaga); //watcher saga
  yield takeEvery(UPDATE_MAINCATEGORY, updateSaga); //watcher saga
  yield takeEvery(DELETE_MAINCATEGORY, deleteSaga); //watcher saga
}
