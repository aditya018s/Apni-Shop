import { all } from "redux-saga/effects";

import MaincategorySaga from "./MaincategorySagas";
import SubcategorySaga from "./SubcategorySagas";
import BrandSaga from "./BrandSagas";
import ProductSaga from "./ProductSagas";
import FeaturesSaga from "./FeaturesSagas";
import FaqSaga from "./FaqSagas";
import SettingSaga from "./SettingSagas";
import CartSaga from "./CartSagas";
import WishlistSaga from "./WishlistSagas";
import CheckoutSaga from "./CheckoutSagas";
import NewsletterSaga from "./NewsletterSagas";
import ContactUsSaga from "./ContactUsSagas";
import UserSaga from "./UserSagas";
import TestimonialSaga from "./TestimonialSagas";

export default function* Rootsaga() {
  yield all([
    MaincategorySaga(),
    SubcategorySaga(),
    BrandSaga(),
    ProductSaga(),
    FeaturesSaga(),
    FaqSaga(),
    SettingSaga(),
    CartSaga(),
    WishlistSaga(),
    CheckoutSaga(),
    NewsletterSaga(),
    ContactUsSaga(),
    UserSaga(),
    TestimonialSaga()
    ]);
}
