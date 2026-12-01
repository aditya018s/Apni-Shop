import { put, takeEvery } from "redux-saga/effects";
import {
  CREATE_SETTING,
  DELETE_SETTING,
  GET_SETTING,
  UPDATE_SETTING,
  CREATE_SETTING_RED,
  GET_SETTING_RED,
  UPDATE_SETTING_RED,
  DELETE_SETTING_RED,
} from "../Constant";
import {
  createRecord,
  getRecord,
  updateRecord,
  deleteRecord,
} from "./Services/index";

function* createSaga(action) {
  //worker saga
  
  let response = yield createRecord("setting", action.payload); // if data has no file Field
  //   let response = yield createMultipartRecord("setting", action.payload);           // if data has atleast one  file Field
  yield put({ type: CREATE_SETTING_RED, payload: response });
}

function* getSaga() {
  //worker saga
  let response = yield getRecord("setting");
  yield put({ type: GET_SETTING_RED, payload: response });
}

function* updateSaga(action) {
  //worker saga
  let response =yield updateRecord("setting", action.payload);
  //   yield updateMultipartRecord("setting", action.payload);           // if data has atleast one  file Field

  yield put({ type: UPDATE_SETTING_RED, payload: response  });
}

//in case of real back end  :
//  let response = yield updateRecord("setting", action.payload);
//  let response = yield updateMultipartRecord("setting", action.payload);           // if data has atleast one  file Field
//   yield put({type: UPDATE_SETTING_RED, payload: action.payload });

function* deleteSaga(action) {
  //worker saga
  yield deleteRecord("setting", action.payload);
  yield put({ type: DELETE_SETTING_RED, payload: action.payload });
}

export default function* SettingSaga() {
  yield takeEvery(CREATE_SETTING, createSaga); //watcher saga
  yield takeEvery(GET_SETTING, getSaga); //watcher saga
  yield takeEvery(UPDATE_SETTING, updateSaga); //watcher saga
  yield takeEvery(DELETE_SETTING, deleteSaga); //watcher saga
}
