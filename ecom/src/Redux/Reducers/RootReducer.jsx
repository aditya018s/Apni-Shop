import { combineReducers } from "@reduxjs/toolkit";
import MaincategoryReducer from "./MaincategoryReducer";
import SubcategoryReducer from "./SubcategoryReducer";
import BrandReducer from "./BrandReducer";
import ProductReducer from "./ProductReducer";
import FeaturesReducer from "./FeaturesReducer";
import FaqReducer from "./FaqReducer";
import SettingReducer from "./SettingReducer";
import CartReducer from "./CartReducer";
import WishlistReducer from "./WishlistReducer";
import CheckoutReducer from "./CheckoutReducer";
import UserReducer from "./UserReducer";
import ContactUsReducer from "./ContactUsReducer";
import TestimonialReducer from "./TestimonialReducer";
import NewsletterReducer from "./NewsletterReducer";

// eslint-disable-next-line react-refresh/only-export-components
export default combineReducers({
  MaincategoryStateData: MaincategoryReducer,
  SubcategoryStateData: SubcategoryReducer,
  BrandStateData: BrandReducer,
  ProductStateData: ProductReducer,
  FaqStateData: FaqReducer,
  FeaturesStateData: FeaturesReducer,
  SettingStateData: SettingReducer,
  CartStateData: CartReducer,
  CheckoutStateData: CheckoutReducer,
  WishlistStateData: WishlistReducer,
  UserStateData: UserReducer,
  TestimonialStateData: TestimonialReducer,
  ContactUsStateData: ContactUsReducer,
  NewsletterStateData: NewsletterReducer,
})
