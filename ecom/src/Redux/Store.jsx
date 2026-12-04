import { configureStore } from "@reduxjs/toolkit";
import CreateSagaMiddleware from "redux-saga"

import RootReducer from "./Reducers/RootReducer";
import Rootsaga from "./Sagas/RootSaga";
import { loadCachedStoreState } from "./catalogCache";

const Saga = CreateSagaMiddleware()

const Store= configureStore({
    reducer: RootReducer,
    preloadedState: loadCachedStoreState(),
    middleware:()=>[Saga]
})

export default Store
Saga.run(Rootsaga)