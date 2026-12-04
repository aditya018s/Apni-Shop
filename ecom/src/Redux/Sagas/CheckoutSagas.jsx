import { put, takeEvery } from "redux-saga/effects";
import {
  CREATE_CHECKOUT,
  DELETE_CHECKOUT,
  GET_CHECKOUT,
  UPDATE_CHECKOUT,
  CREATE_CHECKOUT_RED,
  GET_CHECKOUT_RED,
  UPDATE_CHECKOUT_RED,
  DELETE_CHECKOUT_RED,
} from "../Constant";
import {
  createRecord,
  getRecord,
  updateRecord,
  deleteRecord,
} from "./Services/index";

function* createSaga(action) {
  //worker saga
  
  let response = yield createRecord("checkout", action.payload); // if data has no file Field
  //   let response = yield createMultipartRecord("checkout", action.payload);           // if data has atleast one  file Field
  yield put({ type: CREATE_CHECKOUT_RED, payload: response });
}

function* getSaga() {
  let userid = localStorage.getItem("userid");
  let token = localStorage.getItem("token");
  if (!userid || !token) {
    yield put({ type: GET_CHECKOUT_RED, payload: [] });
    return;
  }
  let role = localStorage.getItem("role");
  let response;
  if (role === "admin" || role === "superadmin") {
      response = yield getRecord("checkout");
  } else {
      response = yield getRecord(`checkout?userid=${userid}`);
  }
  yield put({ type: GET_CHECKOUT_RED, payload: response });
}



function* updateSaga(action) {
  //worker saga
 let response = yield updateRecord("checkout", action.payload);
  //   yield updateMultipartRecord("checkout", action.payload);           // if data has atleast one  file Field

  yield put({ type: UPDATE_CHECKOUT_RED, payload: response });
}

//in case of real back end  :
//  let response = yield updateRecord("checkout", action.payload);
//  let response = yield updateMultipartRecord("checkout", action.payload);           // if data has atleast one  file Field
//   yield put({type: UPDATE_CHECKOUT_RED, payload: action.payload });

function* deleteSaga(action) {
  //worker saga
  yield deleteRecord("checkout", action.payload);
  yield put({ type: DELETE_CHECKOUT_RED, payload: action.payload });
}

export default function* CheckoutSaga() {
  yield takeEvery(CREATE_CHECKOUT, createSaga); //watcher saga
  yield takeEvery(GET_CHECKOUT, getSaga); //watcher saga
  yield takeEvery(UPDATE_CHECKOUT, updateSaga); //watcher saga
  yield takeEvery(DELETE_CHECKOUT, deleteSaga); //watcher saga
}
