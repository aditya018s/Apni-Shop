import { put, takeEvery } from "redux-saga/effects";
import {
  CREATE_FEATURES,
  DELETE_FEATURES,
  GET_FEATURES,
  UPDATE_FEATURES,
  CREATE_FEATURES_RED,
  GET_FEATURES_RED,
  UPDATE_FEATURES_RED,
  DELETE_FEATURES_RED,
} from "../Constant";
import {
  createRecord,
  getRecord,
  updateRecord,
  deleteRecord,
} from "./Services/index";

function* createSaga(action) {
  let response = yield createRecord("features", action.payload);
  if (response) {
    response = {
      ...response,
      name: response.title,
      shortDescription: response.description,
      icon: response.pic
    };
  }
  yield put({ type: CREATE_FEATURES_RED, payload: response });
}

function* getSaga() {
  //worker saga
  let response = yield getRecord("features");
  if (Array.isArray(response)) {
    response = response.map(f => ({
      ...f,
      name: f.title,
      shortDescription: f.description,
      icon: f.pic
    }));
  }
  yield put({ type: GET_FEATURES_RED, payload: response });
}

function* updateSaga(action) {
  let response = yield updateRecord("features", action.payload);
  if (response) {
    response = {
      ...response,
      name: response.title,
      shortDescription: response.description,
      icon: response.pic
    };
  }
  yield put({ type: UPDATE_FEATURES_RED, payload: response });
}

function* deleteSaga(action) {
  //worker saga
  yield deleteRecord("features", action.payload);
  yield put({ type: DELETE_FEATURES_RED, payload: action.payload });
}

export default function* FeaturesSaga() {
  yield takeEvery(CREATE_FEATURES, createSaga); //watcher saga
  yield takeEvery(GET_FEATURES, getSaga); //watcher saga
  yield takeEvery(UPDATE_FEATURES, updateSaga); //watcher saga
  yield takeEvery(DELETE_FEATURES, deleteSaga); //watcher saga
}
