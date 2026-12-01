import { put, takeEvery } from "redux-saga/effects";
import {
  CREATE_CONTACT_US,
  DELETE_CONTACT_US,
  GET_CONTACT_US,
  UPDATE_CONTACT_US,
  CREATE_CONTACT_US_RED,
  GET_CONTACT_US_RED,
  UPDATE_CONTACT_US_RED,
  DELETE_CONTACT_US_RED,
} from "../Constant";
import {
  createRecord,
  getRecord,
  updateRecord,
  deleteRecord,
} from "./Services/index";

function* createSaga(action) {
  //worker saga
  
  let response = yield createRecord("contactus", action.payload); 
  yield put({ type: CREATE_CONTACT_US_RED, payload: response });
}

function* getSaga() {
  //worker saga
  let response = yield getRecord("contactus");
  yield put({ type: GET_CONTACT_US_RED, payload: response });
}

function* updateSaga(action) {
  //worker saga
 let response = yield updateRecord("contactus", action.payload);

  yield put({ type: UPDATE_CONTACT_US_RED, payload: response });
}


function* deleteSaga(action) {
  //worker saga
  yield deleteRecord("contactus", action.payload);
  yield put({ type: DELETE_CONTACT_US_RED, payload: action.payload });
}

export default function* ContactUsSaga() {
  yield takeEvery(CREATE_CONTACT_US, createSaga); //watcher saga
  yield takeEvery(GET_CONTACT_US, getSaga); //watcher saga
  yield takeEvery(UPDATE_CONTACT_US, updateSaga); //watcher saga
  yield takeEvery(DELETE_CONTACT_US, deleteSaga); //watcher saga
}
